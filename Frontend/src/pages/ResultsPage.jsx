import DashboardLayout from '../components/DashboardLayout'
import ResultsTable from '../components/ResultsTable'
import { useDashboardData } from '../hooks/useDashboardData'

function ResultsPage() {
	const { applicants, interviewers, rounds, roles, error, lastSynced, refresh } = useDashboardData()

	return (
		<DashboardLayout
			applicants={applicants}
			applicantsCount={applicants.length}
			interviewersCount={interviewers.length}
			roundsCount={rounds.length}
			lastSynced={lastSynced}
			error={error}
		>
			<ResultsTable rounds={rounds} roles={roles} refresh={refresh} />
		</DashboardLayout>
	)
}

export default ResultsPage
