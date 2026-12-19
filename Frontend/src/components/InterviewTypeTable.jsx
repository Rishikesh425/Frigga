function InterviewTypeTable({ interviewTypes , onDeleteInterviewType, deletingInterviewTypeId }) {
	return (
		<section>
			<h2>Interview Types</h2>
			<table>
				<thead>
					<tr>
						<th>Name</th>
						<th>Type</th>
						<th>Duration</th>
						<th className="interview-type-actions-cell">Actions</th>
					</tr>
				</thead>
				<tbody>
					{interviewTypes.map((interviewType) => (
						<tr key={interviewType._id}>
							<td>{interviewType.name || 'N/A'}</td>
							<td>{interviewType.type || 'N/A'}</td>
							<td>{interviewType.duration ? `${interviewType.duration} minutes` : 'N/A'}</td>
							<td className="applicant-actions-cell">
								<button
									type="button"
									className="table-action-button table-action-button--danger"
									onClick={()=> onDeleteInterviewType(interviewType)}
									disabled={deletingInterviewTypeId===interviewType._id}
									>
									{deletingInterviewTypeId===interviewType._id ? 'Deleting...': 'Delete'}
									</button>
							</td>
						</tr>
					))}
				</tbody>
			</table>
		</section>
	)
}

export default InterviewTypeTable
