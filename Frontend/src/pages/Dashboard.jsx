import { NavLink } from 'react-router-dom'
import DashboardLayout from '../components/DashboardLayout'
import { useDashboardData } from '../hooks/useDashboardData'

const quickLinks = [
	{ to: '/applicants', title: 'Applicants', description: 'Open the Applicant table' },
	{ to: '/interviewers', title: 'Interviewers', description: 'Open the Interviewer table' },
	{ to: '/interview-rounds', title: 'Interview Rounds', description: 'Open the Rounds table' },
	{ to: '/results', title: 'Results', description: 'Open the Results table' },
	{ to: '/roles', title: 'Roles', description: 'Open the Roles table' },
	{ to: '/interview-types', title: 'Interview Types', description: 'Open the Interview Types table' }
]

function Dashboard() {
	const { applicants, interviewers, rounds, error, lastSynced } = useDashboardData()

	return (
		<DashboardLayout
			applicants={applicants}
			applicantsCount={applicants.length}
			interviewersCount={interviewers.length}
			roundsCount={rounds.length}
			lastSynced={lastSynced}
			error={error}
		>
			<section className="dashboard-quick-links" aria-label="Open table pages">
				{quickLinks.map((link) => (
					<NavLink key={link.to} to={link.to} className="dashboard-quick-link">
						<span>{link.title}</span>
						<strong>{link.description}</strong>
					</NavLink>
				))}
			</section>
		</DashboardLayout>
	)
}

export default Dashboard
