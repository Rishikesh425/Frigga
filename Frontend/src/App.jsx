import './App.css'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Dashboard from './pages/Dashboard'
import ApplicantsPage from './pages/ApplicantsPage'
import InterviewRoundsPage from './pages/InterviewRoundsPage'
import InterviewersPage from './pages/InterviewersPage'
import InterviewTypesPage from './pages/InterviewTypesPage'
import ResultsPage from './pages/ResultsPage'
import RolesPage from './pages/RolesPage'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/applicants" element={<ApplicantsPage />} />
        <Route path="/interviewers" element={<InterviewersPage />} />
        <Route path="/interview-types" element={<InterviewTypesPage />} />
        <Route path="/interview-rounds" element={<InterviewRoundsPage />} />
        <Route path="/results" element={<ResultsPage />} />
        <Route path="/roles" element={<RolesPage />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
