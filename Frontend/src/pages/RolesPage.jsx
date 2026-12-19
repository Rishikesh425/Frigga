import { useState } from 'react'
import DashboardLayout from '../components/DashboardLayout'
import FormErrorPopup from '../components/FormErrorPopup'
import RoleTable from '../components/RoleTable'
import { useDashboardData } from '../hooks/useDashboardData'
import { createRole, deleteRole, updateRole } from '../services/api'

const buildDefaultRoundPlan = (count, interviewTypes = [], existingPlan = []) => {
	const safeCount = Math.min(10, Math.max(1, Number(count) || 1))
	const typeNames = interviewTypes.map((type) => type.name).filter(Boolean)

	return Array.from({ length: safeCount }, (_, index) => {
		const roundNumber = index + 1
		const previous = existingPlan[index]
		if (previous) {
			return { ...previous, roundNumber }
		}

		const suggestedName = typeNames[index] || typeNames[typeNames.length - 1] || ''
		return {
			roundNumber,
			selectedType: suggestedName || '__custom__',
			customName: suggestedName ? '' : `Round ${roundNumber}`,
		}
	})
}

function RolesPage() {
	const { applicants, interviewers, rounds, roles, interviewTypes, error, lastSynced, refresh } = useDashboardData()
	const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false)
	const [isSubmitting, setIsSubmitting] = useState(false)
	const [formError, setFormError] = useState('')
	const [formMessage, setFormMessage] = useState('')
	const [updatingRoleId, setUpdatingRoleId] = useState('')
	const [deletingRoleId, setDeletingRoleId] = useState('')
	const [formValues, setFormValues] = useState({
		name: '',
		type: '',
		hasOpening: 'true',
		totalRounds: '3',
		roundPlan: buildDefaultRoundPlan(3),
	})

	const openCreateDialog = () => {
		setFormError('')
		setFormMessage('')
		setFormValues({
			name: '',
			type: '',
			hasOpening: 'true',
			totalRounds: '3',
			roundPlan: buildDefaultRoundPlan(3, interviewTypes),
		})
		setIsCreateDialogOpen(true)
	}

	const closeCreateDialog = () => {
		if (isSubmitting) return

		setIsCreateDialogOpen(false)
		setFormError('')
		setFormMessage('')
	}

	const handleFieldChange = (field) => (event) => {
		const value = event.target.value
		if (field === 'totalRounds') {
			setFormValues((currentValues) => ({
				...currentValues,
				totalRounds: value,
				roundPlan: buildDefaultRoundPlan(value, interviewTypes, currentValues.roundPlan),
			}))
			return
		}

		setFormValues((currentValues) => ({
			...currentValues,
			[field]: value,
		}))
	}

	const handleRoundPlanChange = (index, field, value) => {
		setFormValues((currentValues) => ({
			...currentValues,
			roundPlan: currentValues.roundPlan.map((item, itemIndex) =>
				itemIndex === index ? { ...item, [field]: value } : item,
			),
		}))
	}

	const resetForm = () => {
		setFormValues({
			name: '',
			type: '',
			hasOpening: 'true',
			totalRounds: '3',
			roundPlan: buildDefaultRoundPlan(3, interviewTypes),
		})
	}

	const handleCreateRole = async (event) => {
		event.preventDefault()
		setFormError('')
		setFormMessage('')

		const normalizedPlan = formValues.roundPlan.map((entry, index) => {
			const resolvedName =
				entry.selectedType === '__custom__'
					? String(entry.customName || '').trim()
					: String(entry.selectedType || '').trim()

			return {
				roundNumber: index + 1,
				roundName: resolvedName,
			}
		})

		if (normalizedPlan.some((entry) => !entry.roundName)) {
			setFormError('Please select or enter a name for every round.')
			return
		}

		setIsSubmitting(true)

		try {
			await createRole({
				name: formValues.name,
				type: formValues.type,
				hasOpening: formValues.hasOpening === 'true',
				totalRounds: normalizedPlan.length,
				roundPlan: normalizedPlan,
			})
			resetForm()
			setIsCreateDialogOpen(false)
			setFormMessage('Role created successfully.')
			await refresh()
		} catch (requestError) {
			setFormError(requestError?.response?.data?.message || requestError.message || 'Unable to create role.')
		} finally {
			setIsSubmitting(false)
		}
	}

	const handleUpdateTotalRounds = async (role, totalRounds) => {
		setFormError('')
		setFormMessage('')
		setUpdatingRoleId(role._id)

		try {
			const existingPlan = Array.isArray(role.roundPlan) ? role.roundPlan : []
			const typeNames = interviewTypes.map((type) => type.name).filter(Boolean)
			const updatedPlan = Array.from({ length: totalRounds }, (_, index) => {
				const existing = existingPlan.find((item) => item.roundNumber === index + 1)
				if (existing) {
					return { roundNumber: index + 1, roundName: existing.roundName }
				}
				return {
					roundNumber: index + 1,
					roundName: typeNames[index] || typeNames[typeNames.length - 1] || `Round ${index + 1}`,
				}
			})

			await updateRole(role._id, { totalRounds, roundPlan: updatedPlan })
			setFormMessage(`Updated ${role.name} to ${totalRounds} round(s).`)
			await refresh()
		} catch (requestError) {
			setFormError(requestError?.response?.data?.message || requestError.message || 'Unable to update role rounds.')
		} finally {
			setUpdatingRoleId('')
		}
	}

	const handleToggleOpening = async (role, hasOpening) => {
		setFormError('')
		setFormMessage('')
		setUpdatingRoleId(role._id)

		try {
			await updateRole(role._id, { hasOpening })
			setFormMessage('Role opening updated successfully.')
			await refresh()
		} catch (requestError) {
			setFormError(requestError?.response?.data?.message || requestError.message || 'Unable to update role.')
		} finally {
			setUpdatingRoleId('')
		}
	}

	const handleDeleteRole = async (role) => {
		const confirmed = window.confirm(`Delete ${role.name || 'this role'}? This cannot be undone.`)

		if (!confirmed) return

		setFormError('')
		setFormMessage('')
		setDeletingRoleId(role._id)

		try {
			await deleteRole(role._id)
			setFormMessage('Role deleted successfully.')
			await refresh()
		} catch (requestError) {
			setFormError(requestError?.response?.data?.message || requestError.message || 'Unable to delete role.')
		} finally {
			setDeletingRoleId('')
		}
	}

	return (
		<DashboardLayout
			applicants={applicants}
			applicantsCount={applicants.length}
			interviewersCount={interviewers.length}
			roundsCount={rounds.length}
			lastSynced={lastSynced}
			error={error}
		>
			<section className="applicants-toolbar">
				<div>
					<h2>Roles</h2>
					<p>Create roles, configure custom interview rounds per role, and manage openings.</p>
				</div>
				<button type="button" className="hero-button applicants-create-button" onClick={openCreateDialog}>
					Create Role
				</button>
			</section>

			{formMessage ? <p className="results-message results-message--success">{formMessage}</p> : null}
			{formError && !isCreateDialogOpen ? <p className="results-message results-message--error">{formError}</p> : null}

			<RoleTable
				roles={roles}
				onToggleOpening={handleToggleOpening}
				onUpdateTotalRounds={handleUpdateTotalRounds}
				onDeleteRole={handleDeleteRole}
				updatingRoleId={updatingRoleId}
				deletingRoleId={deletingRoleId}
			/>

			{isCreateDialogOpen ? (
				<div className="modal-backdrop" role="presentation" onClick={closeCreateDialog}>
					<FormErrorPopup message={formError} onClose={() => setFormError('')} />
					<div
						className="modal-card"
						style={{ maxHeight: '90vh', overflowY: 'auto' }}
						role="dialog"
						aria-modal="true"
						aria-labelledby="create-role-title"
						onClick={(event) => event.stopPropagation()}
					>
						<div className="modal-header">
							<div>
								<p className="modal-kicker">Roles</p>
								<h3 id="create-role-title">Create Role</h3>
							</div>
							<button type="button" className="modal-close-button" onClick={closeCreateDialog}>
								Close
							</button>
						</div>

						<form className="applicant-form" onSubmit={handleCreateRole}>
							<label>
								<span className="required-label">Name</span>
								<input type="text" value={formValues.name} onChange={handleFieldChange('name')} required />
							</label>
							<label>
								<span className="required-label">Type</span>
								<input type="text" value={formValues.type} onChange={handleFieldChange('type')} required />
							</label>
							<label>
								<span className="required-label">Opening</span>
								<select value={formValues.hasOpening} onChange={handleFieldChange('hasOpening')} required>
									<option value="true">Yes - Opening available</option>
									<option value="false">No - No opening</option>
								</select>
							</label>
							<label>
								<span className="required-label">Number of Rounds</span>
								<input
									type="number"
									min="1"
									max="10"
									value={formValues.totalRounds}
									onChange={handleFieldChange('totalRounds')}
									required
								/>
							</label>

							{formValues.roundPlan.map((roundEntry, index) => (
								<div key={roundEntry.roundNumber} style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
									<label>
										<span className="required-label">
											Round {roundEntry.roundNumber}
											{index === formValues.roundPlan.length - 1 ? ' (Final Round)' : ''}
										</span>
										<select
											value={roundEntry.selectedType}
											onChange={(event) => handleRoundPlanChange(index, 'selectedType', event.target.value)}
											required
										>
											{interviewTypes.map((interviewType) => (
												<option key={interviewType._id} value={interviewType.name}>
													{interviewType.name}
												</option>
											))}
											<option value="__custom__">Custom round name...</option>
										</select>
									</label>
									{roundEntry.selectedType === '__custom__' ? (
										<input
											type="text"
											value={roundEntry.customName}
											onChange={(event) => handleRoundPlanChange(index, 'customName', event.target.value)}
											placeholder={`Enter name for Round ${roundEntry.roundNumber}`}
											required
										/>
									) : null}
								</div>
							))}

							<div className="applicant-form-actions">
								<button type="button" className="table-action-button" onClick={closeCreateDialog} disabled={isSubmitting}>
									Cancel
								</button>
								<button type="submit" className="hero-button" disabled={isSubmitting}>
									{isSubmitting ? 'Creating...' : 'Save Role'}
								</button>
							</div>
						</form>
					</div>
				</div>
			) : null}
		</DashboardLayout>
	)
}

export default RolesPage
