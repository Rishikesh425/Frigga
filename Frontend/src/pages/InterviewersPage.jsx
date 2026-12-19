import { useState } from 'react'
import DashboardLayout from '../components/DashboardLayout'
import FormErrorPopup from '../components/FormErrorPopup'
import InterviewerTable from '../components/InterviewerTable'
import { useDashboardData } from '../hooks/useDashboardData'
import { createInterviewer, deleteInterviewer } from '../services/api'

function InterviewersPage() {
	const { applicants, interviewers, rounds, roles, error, lastSynced, refresh } = useDashboardData()
	const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false)
	const [isSubmitting, setIsSubmitting] = useState(false)
	const [deletingInterviewerId, setDeletingInterviewerId] = useState('')
	const [formError, setFormError] = useState('')
	const [formMessage, setFormMessage] = useState('')
	const [filterDate, setFilterDate] = useState('')
	const [formValues, setFormValues] = useState({
		name: '',
		email: '',
		role: '',
		status: 'Available',
	})

	const openCreateDialog = () => {
		setFormError('')
		setFormMessage('')
		setFormValues((prev) => ({
			...prev,
			role: prev.role || roles?.[0]?.name || '',
			status: 'Available',
		}))
		setIsCreateDialogOpen(true)
	}

	const closeCreateDialog = () => {
		if (isSubmitting) return

		setIsCreateDialogOpen(false)
		setFormError('')
		setFormMessage('')
	}

	const handleFieldChange = (field) => (event) => {
		setFormValues((currentValues) => ({
			...currentValues,
			[field]: event.target.value,
		}))
	}

	const resetForm = () => {
		setFormValues({
			name: '',
			email: '',
			role: roles?.[0]?.name || '',
			status: 'Available',
		})
	}

	const handleCreateInterviewer = async (event) => {
		event.preventDefault()
		setFormError('')
		setFormMessage('')
		setIsSubmitting(true)

		try {
			await createInterviewer({
				...formValues,
				status: 'Available',
			})
			resetForm()
			setIsCreateDialogOpen(false)
			setFormMessage('Interviewer created successfully.')
			await refresh()
		} catch (requestError) {
			setFormError(requestError?.response?.data?.message || requestError.message || 'Unable to create interviewer.')
		} finally {
			setIsSubmitting(false)
		}
	}

	const handleDeleteInterviewer = async (interviewer) => {
		const confirmed = window.confirm(`Delete ${interviewer.name || 'this interviewer'}? This cannot be undone.`)
		if (!confirmed) return

		setFormError('')
		setFormMessage('')
		setDeletingInterviewerId(interviewer._id)

		try {
			await deleteInterviewer(interviewer._id)
			setFormMessage('Interviewer deleted successfully.')
			await refresh()
		} catch (requestError) {
			setFormError(requestError?.response?.data?.message || requestError.message || 'Unable to delete interviewer.')
		} finally {
			setDeletingInterviewerId('')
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
					<h2>Interviewers</h2>
					<p>Create new interviewers from this view.</p>
				</div>
				<button type="button" className="hero-button applicants-create-button" onClick={openCreateDialog}>
					Create Interviewer
				</button>
			</section>

			{formMessage ? <p className="results-message results-message--success">{formMessage}</p> : null}
			{formError && !isCreateDialogOpen ? <p className="results-message results-message--error">{formError}</p> : null}

			<div className="applicants-filter-bar" style={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'center', marginBottom: '16px' }}>
				<label style={{ display: 'flex', gap: '8px', alignItems: 'center', fontSize: '14px', fontWeight: 'bold' }}>
					<span>Check Availability: </span>
					<input
						type="date"
						value={filterDate}
						onChange={(e) => setFilterDate(e.target.value)}
						style={{ padding: '6px 12px', borderRadius: '6px', border: '1px solid #ccc', backgroundColor: '#ffffff', color: '#1f2937', colorScheme: 'light' }}
					/>
				</label>
			</div>

			<InterviewerTable
				interviewers={interviewers}
				filterDate={filterDate}
				rounds={rounds}
				onDeleteInterviewer={handleDeleteInterviewer}
				deletingInterviewerId={deletingInterviewerId}
			/>

			{isCreateDialogOpen ? (
				<div className="modal-backdrop" role="presentation" onClick={closeCreateDialog}>
					<FormErrorPopup message={formError} onClose={() => setFormError('')} />
					<div
						className="modal-card"
						role="dialog"
						aria-modal="true"
						aria-labelledby="create-interviewer-title"
						onClick={(event) => event.stopPropagation()}
					>
						<div className="modal-header">
							<div>
								<p className="modal-kicker">Interviewers</p>
								<h3 id="create-interviewer-title">Create Interviewer</h3>
							</div>
							<button type="button" className="modal-close-button" onClick={closeCreateDialog}>
								Close
							</button>
						</div>

						<form className="applicant-form" onSubmit={handleCreateInterviewer}>
							<label>
								<span className="required-label">Name</span>
								<input type="text" value={formValues.name} onChange={handleFieldChange('name')} required />
							</label>
							<label>
								<span className="required-label">Email</span>
								<input type="email" value={formValues.email} onChange={handleFieldChange('email')} required />
							</label>
							<label>
								<span className="required-label">Role</span>
								{roles && roles.length > 0 ? (
									<select value={formValues.role} onChange={handleFieldChange('role')} required>
										{roles.map((roleObj) => (
											<option key={roleObj._id || roleObj.name} value={roleObj.name}>
												{roleObj.name}
											</option>
										))}
									</select>
								) : (
									<input type="text" value={formValues.role} onChange={handleFieldChange('role')} required />
								)}
							</label>

							<div className="applicant-form-actions">
								<button type="button" className="table-action-button" onClick={closeCreateDialog} disabled={isSubmitting}>
									Cancel
								</button>
								<button type="submit" className="hero-button" disabled={isSubmitting}>
									{isSubmitting ? 'Creating...' : 'Save Interviewer'}
								</button>
							</div>
						</form>
					</div>
				</div>
			) : null}
		</DashboardLayout>
	)
}

export default InterviewersPage
