import { getRoleTotalRounds } from '../utils/applicantStatus'

const getRoundStatusClass = (status) => {
	const normalizedStatus = String(status || '').toLowerCase()

	if (normalizedStatus === 'scheduled') return 'status-badge status-badge--warning'
	if (normalizedStatus === 'hold') return 'status-badge status-badge--info'
	if (normalizedStatus === 'completed' || normalizedStatus === 'passed' || normalizedStatus === 'offered') {
		return 'status-badge status-badge--success'
	}
	if (normalizedStatus === 'rejected') return 'status-badge status-badge--danger'
	return 'status-badge status-badge--neutral'
}

const formatRoundStatus = (status, roundNumber, finalRoundNumber = 3) => {
	const normalizedStatus = String(status || '').toLowerCase()

	if (normalizedStatus === 'scheduled') return 'Scheduled'
	if (normalizedStatus === 'hold') return 'Hold'
	if (normalizedStatus === 'completed') return roundNumber >= finalRoundNumber ? 'Offered' : 'Completed'
	if (normalizedStatus === 'passed') return 'Move to Next Round'
	if (normalizedStatus === 'offered') return 'Offered'
	if (normalizedStatus === 'rejected') return 'Rejected'
	return 'Unknown'
}

const formatDateTime = (value) => {
	if (!value) return 'N/A'
	const parsedDate = new Date(value)
	return Number.isNaN(parsedDate.getTime()) ? 'N/A' : parsedDate.toLocaleString()
}

function InterviewRoundTable({ rounds, roles = [] }) {
	return (
		<section>
			<h2>Interview Rounds</h2>
			<table>
				<thead>
					<tr>
						<th>Applicant</th>
						<th>Interviewer</th>
						<th>Round</th>
						<th>Round Name</th>
						<th>Scheduled At</th>
						<th>Status</th>
						<th style={{ minWidth: '220px' }}>Feedback</th>
					</tr>
				</thead>
				<tbody>
					{rounds.map((round) => {
						const finalRoundNumber = getRoleTotalRounds(round.applicant?.role, roles)
						return (
							<tr key={round._id}>
								<td>{round.applicant?.name || round.applicant?.fullName || 'N/A'}</td>
								<td>{round.interviewer?.name || 'N/A'}</td>
								<td>{round.roundNumber != null ? `${round.roundNumber} / ${finalRoundNumber}` : 'N/A'}</td>
								<td>{round.roundName || 'N/A'}</td>
								<td>{formatDateTime(round.scheduledAt)}</td>
								<td>
									<span className={getRoundStatusClass(round.status)}>
										{formatRoundStatus(round.status, round.roundNumber, finalRoundNumber)}
									</span>
								</td>
								<td style={{ minWidth: '220px' }}>{round.feedback || '—'}</td>
							</tr>
						)
					})}
				</tbody>
			</table>
		</section>
	)
}

export default InterviewRoundTable
