const roundCountOptions = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]

const formatRoundPlan = (role) => {
	if (!Array.isArray(role.roundPlan) || role.roundPlan.length === 0) {
		return 'Default'
	}

	return [...role.roundPlan]
		.sort((a, b) => a.roundNumber - b.roundNumber)
		.map((item) => `${item.roundNumber}. ${item.roundName}`)
		.join(' → ')
}

function RoleTable({ roles, onToggleOpening, onUpdateTotalRounds, onDeleteRole, updatingRoleId, deletingRoleId }) {
	return (
		<section>
			<h2>Roles</h2>
			<table>
				<thead>
					<tr>
						<th>Name</th>
						<th>Type</th>
						<th>Total Rounds</th>
						<th>Round Plan</th>
						<th>Opening</th>
						<th className="applicant-actions-cell">Actions</th>
					</tr>
				</thead>
				<tbody>
					{roles.map((role) => (
						<tr key={role._id}>
							<td>{role.name || 'N/A'}</td>
							<td>{role.type || 'N/A'}</td>
							<td>
								<select
									className="results-status-select"
									value={role.totalRounds || 3}
									onChange={(event) => onUpdateTotalRounds?.(role, Number(event.target.value))}
									disabled={updatingRoleId === role._id}
								>
									{roundCountOptions.map((count) => (
										<option key={count} value={count}>
											{count} {count === 1 ? 'Round' : 'Rounds'}
										</option>
									))}
								</select>
							</td>
							<td style={{ minWidth: '240px' }}>{formatRoundPlan(role)}</td>
							<td>
								<select
									className="results-status-select"
									value={role.hasOpening ? 'true' : 'false'}
									onChange={(event) => onToggleOpening(role, event.target.value === 'true')}
									disabled={updatingRoleId === role._id}
								>
									<option value="true">Yes</option>
									<option value="false">No</option>
								</select>
							</td>
							<td className="applicant-actions-cell">
								<button
									type="button"
									className="table-action-button table-action-button--danger"
									onClick={() => onDeleteRole(role)}
									disabled={deletingRoleId === role._id}
								>
									{deletingRoleId === role._id ? 'Deleting...' : 'Delete'}
								</button>
							</td>
						</tr>
					))}
				</tbody>
			</table>
		</section>
	)
}

export default RoleTable
