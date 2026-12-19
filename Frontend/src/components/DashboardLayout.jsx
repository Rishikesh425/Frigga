import { Link, NavLink, useLocation } from 'react-router-dom'
import DashboardCard from './DashboardCard'

const navLinks = [
    { to: '/', label: 'Home' },
    { to: '/results', label: 'Results' },
    { to: '/applicants', label: 'Applicants' },
    { to: '/roles', label: 'Roles' },
    { to: '/interviewers', label: 'Interviewers' },
    { to: '/interview-types', label: 'Interview Types' },
    { to: '/interview-rounds', label: 'Interview Rounds' },
]

const getApplicantStatusCounts = (applicants) => {
    return applicants.reduce(
        (counts, applicant) => {
            const status = String(applicant.effectiveStatus || applicant.status || '').toLowerCase()

            if (status === 'inprogress' || status === 'in-progress') counts.inProgress += 1
            if (status === 'offered') counts.offered += 1
            if (status === 'rejected') counts.rejected += 1

            return counts
        },
        { inProgress: 0, offered: 0, rejected: 0 },
    )
}

function DashboardLayout({
    applicants = [],
    applicantsCount,
    interviewersCount,
    roundsCount,
    inProgressCount,
    offeredCount,
    rejectedCount,
    lastSynced,
    error,
    children,
}) {
    const statusCounts = getApplicantStatusCounts(applicants)
    const location = useLocation()
    const isHomePage = location.pathname === '/'

    const activeInProgress = inProgressCount ?? statusCounts.inProgress
    const activeOffered = offeredCount ?? statusCounts.offered
    const activeRejected = rejectedCount ?? statusCounts.rejected
    const totalCount = activeInProgress + activeOffered + activeRejected

    // SVG Donut calculations
    const radius = 50
    const strokeWidth = 12
    const circumference = 2 * Math.PI * radius

    const segments = [
        { label: 'In Progress', count: activeInProgress, color: '#273ea5' },
        { label: 'Offered', count: activeOffered, color: '#34D399' },
        { label: 'Rejected', count: activeRejected, color: '#F87171' },
    ]

    let accumulatedPercentage = 0

    return (
        <main className="dashboard-shell container-fluid py-4">
            <section className="topbar d-flex justify-content-between align-items-center mb-4" aria-label="Primary navigation">
                <div className="brand-block d-flex align-items-center">
                    <div className="brand-mark me-2" aria-hidden="true">
                        <span />
                        <span />
                        <span />
                        <span />
                    </div>
                    <div>
                        <p className="brand-kicker m-0 fw-bold">Interview Manager</p>
                    </div>
                </div>

                <nav className="topnav d-flex gap-3">
                    {navLinks.map((link) => (
                        <NavLink
                            key={link.to}
                            to={link.to}
                            end={link.to === '/'}
                            className={({ isActive }) =>
                                isActive ? 'topnav-link active nav-link text-success fw-bold' : 'topnav-link nav-link text-secondary'
                            }
                        >
                            {link.label}
                        </NavLink>
                    ))}
                </nav>
            </section>

            {isHomePage ? (
                <>
                    <section className="notice-bar alert alert-info mb-4" aria-label="Status announcement">
                        <p className="m-0">
                            Use the navigation menu above or below links to review all the applicants,
                            interviewers, and interview rounds.
                        </p>
                    </section>

                    {/* Hero section built with Bootstrap Grid system */}
                    <section className="hero-panel row align-items-center g-4 mb-5 p-4 rounded bg-dark text-white">
                        <div className="hero-copy col-md-6">
                            <h1 className="display-5 fw-bold">Manage Interviews</h1>
                            <p className="hero-description text-white-50">
                                Submit applications, prequalify candidates, and manage interview rounds
                                with a clean workflow built for future expansion.
                            </p>
                            <Link to="/results" className="hero-button btn btn-success">
                                Results
                            </Link>
                        </div>
                        
                        {/* Right side container featuring our responsive SVG chart */}
                        <div className="hero-visual col-md-6 d-flex flex-column align-items-center text-center p-3" aria-label="Pipeline snapshot" style={{ minHeight: '260px' }}>
                            <div className="hero-visual-header w-100 d-flex justify-content-between border-bottom border-secondary pb-2 mb-3">
                                <span className="text-white-50">Pipeline Snapshot</span>
								<span className="text-white-50">{totalCount} Total</span>
                            </div>

                            {/* Reactive SVG Donut Chart */}
                            <div className="chart-wrapper w-100 d-flex flex-column align-items-center" style={{ gap: '15px' }}>
                                {totalCount > 0 ? (
                                    <>
                                        <div style={{ position: 'relative', width: '130px', height: '130px' }}>
                                            <svg width="100%" height="100%" viewBox="0 0 120 120" style={{ transform: 'rotate(-90deg)' }}>
                                                {/* Background Track Circle */}
                                                <circle cx="60" cy="60" r={radius} fill="transparent" stroke="rgba(255,255,255,0.1)" strokeWidth={strokeWidth} />
                                                
                                                {/* Dynamic Segments */}
                                                {segments.map((segment, index) => {
                                                    if (segment.count === 0) return null
                                                    const percentage = segment.count / totalCount
                                                    const strokeDashoffset = circumference - (percentage * circumference)
                                                    const strokeDasharray = `${circumference} ${circumference}`
                                                    const rotationOffset = (accumulatedPercentage * 360)
                                                    
                                                    accumulatedPercentage += percentage

                                                    return (
                                                        <circle
                                                            key={index}
                                                            cx="60"
                                                            cy="60"
                                                            r={radius}
                                                            fill="transparent"
                                                            stroke={segment.color}
                                                            strokeWidth={strokeWidth}
                                                            strokeDasharray={strokeDasharray}
                                                            strokeDashoffset={strokeDashoffset}
                                                            strokeLinecap="round"
                                                            style={{
                                                                transformOrigin: '50% 50%',
                                                                transform: `rotate(${rotationOffset}deg)`,
                                                                transition: 'stroke-dashoffset 0.5s ease'
                                                            }}
                                                        />
                                                    )
                                                })}
                                            </svg>
                                            {/* Center Statistics */}
                                            <div style={{
                                                position: 'absolute',
                                                top: '50%',
                                                left: '50%',
                                                transform: 'translate(-50%, -50%)',
                                                textAlign: 'center',
                                                color: '#fff'
                                            }}>
                                                <span style={{ fontSize: '20px', fontWeight: 'bold' }}>{totalCount}</span>
                                                <p className="m-0 text-uppercase text-white-50" style={{ fontSize: '9px', letterSpacing: '0.5px' }}>Total</p>
                                            </div>
                                        </div>

                                        {/* Color Legend using Bootstrap alignment */}
                                        <div className="d-flex flex-wrap gap-3 justify-content-center mt-2">
                                            {segments.map((segment, index) => (
                                                <div key={index} className="d-flex align-items-center gap-1">
                                                    <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: segment.color, display: 'inline-block' }} />
                                                    <span className="text-white-50" style={{ fontSize: '12px' }}>
                                                        {segment.label} ({segment.count})
                                                    </span>
                                                </div>
                                            ))}
                                        </div>
                                    </>
                                ) : (
                                    <div className="text-muted my-auto fs-6">
                                        No active pipeline data
                                    </div>
                                )}
                            </div>
                        </div>
                    </section>

                    {/* Grid-based metrics section */}
                    <section className="dashboard-metrics row row-cols-1 row-cols-sm-2 row-cols-md-3 g-3 mb-5" aria-label="Dashboard summary">
                        <div className="col"><DashboardCard label="Applicants" value={applicantsCount} /></div>
                        <div className="col"><DashboardCard label="Interviewers" value={interviewersCount} /></div>
                        <div className="col"><DashboardCard label="Rounds" value={roundsCount} /></div>
                        <div className="col"><DashboardCard label="In Progress" value={activeInProgress} /></div>
                        <div className="col"><DashboardCard label="Offered" value={activeOffered} /></div>
                        <div className="col"><DashboardCard label="Rejected" value={activeRejected} /></div>
                    </section>
                </>
            ) : null}

            <p className="sync-note text-muted small mt-4">Last synced: {lastSynced || 'just now'}</p>

            {error ? <p className="dashboard-error alert alert-danger mt-3">{error}</p> : null}

            <section className="dashboard-panel mt-4">{children}</section>
        </main>
    )
}

export default DashboardLayout