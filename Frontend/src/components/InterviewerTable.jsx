const getBadgeClass = (status) => {
	const normalizedStatus = String(status || '').toLowerCase()

	if (normalizedStatus === 'assigned') return 'status-badge status-badge--success'
	return 'status-badge status-badge--info'
}

const formatStatus = (status) => {
	const normalizedStatus = String(status || '').toLowerCase()

	if (normalizedStatus === 'assigned') return 'Assigned'
	return 'Available'
}

const formatSchedule = (value) => {
	if (!value) return ''
	const parsedDate = new Date(value)
	return Number.isNaN(parsedDate.getTime()) ? '' : parsedDate.toLocaleString()
}

function InterviewerTable({
	interviewers,
	filterDate,
	rounds = [],
	onDeleteInterviewer,
	deletingInterviewerId = '',
}) {
	const getActiveScheduledRound = (interviewer) => {
		const currentInterviewerId = String(interviewer._id)

		return rounds.find((round) => {
			if (String(round.status || '').toLowerCase() !== 'scheduled') return false

			const roundInterviewerId = String(round.interviewer?._id || round.interviewer)
			if (roundInterviewerId !== currentInterviewerId) return false

			if (!filterDate) return true

			if (!round.scheduledAt) return false
			const parsedDate = new Date(round.scheduledAt)
			if (Number.isNaN(parsedDate.getTime())) return false

			const pad = (n) => String(n).padStart(2, '0')
			const roundDateLocal = `${parsedDate.getFullYear()}-${pad(parsedDate.getMonth() + 1)}-${pad(parsedDate.getDate())}`
			return roundDateLocal === filterDate
		})
	}

	return (
		<section>
			<h2>Interviewers</h2>
			<table>
				<thead>
					<tr>
						<th>Name</th>
						<th>Email</th>
						<th>Role</th>
						<th>Status</th>
						<th>Current Assignment</th>
						{onDeleteInterviewer ? <th className="applicant-actions-cell">Actions</th> : null}
					</tr>
				</thead>
				<tbody>
					{interviewers.map((interviewer) => {
						const activeRound = getActiveScheduledRound(interviewer)
						const effectiveStatus = activeRound ? 'Assigned' : 'Available'
						const assignmentLabel = activeRound
							? `${activeRound.applicant?.name || 'Applicant'} (Round ${activeRound.roundNumber})${activeRound.scheduledAt ? ` — ${formatSchedule(activeRound.scheduledAt)}` : ''}`
							: 'None'

						return (
							<tr key={interviewer._id}>
								<td>{interviewer.name || 'N/A'}</td>
								<td>{interviewer.email || 'N/A'}</td>
								<td>{interviewer.role || 'N/A'}</td>
								<td>
									<span className={getBadgeClass(effectiveStatus)}>{formatStatus(effectiveStatus)}</span>
								</td>
								<td>{assignmentLabel}</td>
								{onDeleteInterviewer ? (
									<td className="applicant-actions-cell">
										<button
											type="button"
											className="table-action-button table-action-button--danger"
											onClick={() => onDeleteInterviewer(interviewer)}
											disabled={deletingInterviewerId === interviewer._id}
										>
											{deletingInterviewerId === interviewer._id ? 'Deleting...' : 'Delete'}
										</button>
									</td>
								) : null}
							</tr>
						)
					})}
				</tbody>
			</table>
		</section>
	)
}

export default InterviewerTable
