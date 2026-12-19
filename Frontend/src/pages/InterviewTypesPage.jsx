import { useState } from 'react'
import DashboardLayout from '../components/DashboardLayout'
import FormErrorPopup from '../components/FormErrorPopup'
import InterviewTypeTable from '../components/InterviewTypeTable'
import { useDashboardData } from '../hooks/useDashboardData'
import { createInterviewType, deleteInterviewType } from '../services/api'

function InterviewTypesPage() {
	const { applicants, interviewers, rounds, interviewTypes, error, lastSynced, refresh } = useDashboardData()
	const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false)
	const [deletingInterviewTypeId, setDeletingInterviewTypeId] = useState('')
	const [isSubmitting, setIsSubmitting] = useState(false)
	const [formError, setFormError] = useState('')
	const [formMessage, setFormMessage] = useState('')
	const [formValues, setFormValues] = useState({
		name: '',
		type: '',
		duration: '',
	})

	const openCreateDialog = () => {
		setFormError('')
		setFormMessage('')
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
			type: '',
			duration: '',
		})
	}

	const handleCreateInterviewType = async (event) => {
		event.preventDefault()
		setFormError('')
		setFormMessage('')
		setIsSubmitting(true)

		try {
			await createInterviewType({
				...formValues,
				duration: Number(formValues.duration),
			})
			resetForm()
			setIsCreateDialogOpen(false)
			setFormMessage('Interview type created successfully.')
			await refresh()
		} catch (requestError) {
			setFormError(requestError?.response?.data?.message || requestError.message || 'Unable to create interview type.')
		} finally {
			setIsSubmitting(false)
		}
	}

	const handleDeleteInterviewType = async (interviewType) => {
		const confirmed = window.confirm(`Delete ${interviewType.name || 'this interview type'}? This cannot be undone.`)

		if (!confirmed) return

		setFormError('')
		setFormMessage('')
		setDeletingInterviewTypeId(interviewType._id)

		try {
			await deleteInterviewType(interviewType._id)
			setFormMessage('Interview type deleted successfully.')
			await refresh()
		} catch (requestError) {
			setFormError(requestError?.response?.data?.message || requestError.message || 'Unable to delete interview type.')
		} finally {
			setDeletingInterviewTypeId('')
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
					<h2>Interview Types</h2>
					<p>Create and review the interview types used as round names.</p>
				</div>
				<button type="button" className="hero-button applicants-create-button" onClick={openCreateDialog}>
					Create Interview Type
				</button>
			</section>

			{formMessage ? <p className="results-message results-message--success">{formMessage}</p> : null}
			{formError && !isCreateDialogOpen ? <p className="results-message results-message--error">{formError}</p> : null}

			<InterviewTypeTable
				interviewTypes={interviewTypes}
				onDeleteInterviewType={handleDeleteInterviewType}
				deletingInterviewTypeId={deletingInterviewTypeId}
			/>
			{isCreateDialogOpen ? (
				<div className="modal-backdrop" role="presentation" onClick={closeCreateDialog}>
					<FormErrorPopup message={formError} onClose={() => setFormError('')} />
					<div
						className="modal-card"
						role="dialog"
						aria-modal="true"
						aria-labelledby="create-interview-type-title"
						onClick={(event) => event.stopPropagation()}
					>
						<div className="modal-header">
							<div>
								<p className="modal-kicker">Interview Types</p>
								<h3 id="create-interview-type-title">Create Interview Type</h3>
							</div>
							<button type="button" className="modal-close-button" onClick={closeCreateDialog}>
								Close
							</button>
						</div>

						<form className="applicant-form" onSubmit={handleCreateInterviewType}>
							<label>
								<span className="required-label">Name</span>
								<input type="text" value={formValues.name} onChange={handleFieldChange('name')} required />
							</label>
							<label>
								<span className="required-label">Type</span>
								<input type="text" value={formValues.type} onChange={handleFieldChange('type')} required />
							</label>
							<label>
								<span className="required-label">Duration</span>
								<input type="number" min="1" value={formValues.duration} onChange={handleFieldChange('duration')} placeholder="e.g. 60 minutes" required />
							</label>

							<div className="applicant-form-actions">
								<button type="button" className="table-action-button" onClick={closeCreateDialog} disabled={isSubmitting}>
									Cancel
								</button>
								<button type="submit" className="hero-button" disabled={isSubmitting}>
									{isSubmitting ? 'Creating...' : 'Save Interview Type'}
								</button>
							</div>
						</form>
					</div>
				</div>
			) : null}
		</DashboardLayout>
	)
}

export default InterviewTypesPage
