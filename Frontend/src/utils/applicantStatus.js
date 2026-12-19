export const getRoleTotalRounds = (roleName, roles = []) => {
	if (!roleName || !Array.isArray(roles)) return 3
	const normalized = String(roleName).trim().toLowerCase()
	const matchedRole = roles.find((role) => String(role?.name || '').trim().toLowerCase() === normalized)
	return matchedRole?.totalRounds || 3
}

export const getEffectiveApplicantStatus = (applicant) => {
	const normalizedStatus = String(applicant.status || '').toLowerCase()
	const latestRoundStatus = String(applicant.latestRoundStatus || '').toLowerCase()
	const finalRound = applicant.roleTotalRounds || 3

	if (normalizedStatus === 'hold') {
		return 'hold'
	}

	if (latestRoundStatus === 'scheduled') {
		const scheduledTime = applicant.latestRoundScheduledAt
			? new Date(applicant.latestRoundScheduledAt)
			: (applicant.latestRoundAt ? new Date(applicant.latestRoundAt) : null)
		if (scheduledTime && scheduledTime > new Date()) {
			return 'to be scheduled'
		}
		return 'inprogress'
	}

	if (latestRoundStatus === 'passed') {
		return 'to be scheduled'
	}

	if (latestRoundStatus === 'offered' || latestRoundStatus === 'completed') {
		return applicant.currentRound >= finalRound ? 'offered' : 'to be scheduled'
	}

	if (latestRoundStatus === 'hold') {
		return 'hold'
	}

	if (latestRoundStatus === 'rejected') {
		return 'rejected'
	}

	if (normalizedStatus === 'to be scheduled' || normalizedStatus === 'tobescheduled') {
		return 'to be scheduled'
	}

	if (normalizedStatus === 'offered' || normalizedStatus === 'completed') {
		return applicant.currentRound >= finalRound ? 'offered' : 'to be scheduled'
	}

	if (normalizedStatus === 'rejected') {
		return 'rejected'
	}

	if (normalizedStatus === 'inprogress' || normalizedStatus === 'in-progress') {
		return 'inprogress'
	}

	if (applicant.currentRound > 0) {
		return 'inprogress'
	}

	return normalizedStatus || 'new'
}
