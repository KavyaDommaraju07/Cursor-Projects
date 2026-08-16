import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { LifeOSProvider } from './store/LifeOSContext'
import { AppShell } from './components/AppShell'
import { DashboardPage } from './pages/DashboardPage'
import { WorkPage } from './pages/WorkPage'
import { HealthPage } from './pages/HealthPage'
import { FinancePage } from './pages/FinancePage'
import { LearnPage } from './pages/LearnPage'
import { StudyPage } from './pages/StudyPage'
import { AdhocPage, FamilyPage, PassionsPage, RelationshipsPage } from './pages/LifePages'
import { NewsPage } from './pages/NewsPage'
import { ReviewsPage } from './pages/ReviewsPage'
import { ApprovalsPage } from './pages/ApprovalsPage'
import { ChatPage } from './pages/ChatPage'
import { SettingsPage } from './pages/SettingsPage'

export default function App() {
  return (
    <LifeOSProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<AppShell />}>
            <Route path="/" element={<DashboardPage />} />
            <Route path="/work" element={<WorkPage />} />
            <Route path="/health" element={<HealthPage />} />
            <Route path="/finance" element={<FinancePage />} />
            <Route path="/learn" element={<LearnPage />} />
            <Route path="/study" element={<StudyPage />} />
            <Route path="/passions" element={<PassionsPage />} />
            <Route path="/relationships" element={<RelationshipsPage />} />
            <Route path="/family" element={<FamilyPage />} />
            <Route path="/adhoc" element={<AdhocPage />} />
            <Route path="/news" element={<NewsPage />} />
            <Route path="/reviews" element={<ReviewsPage />} />
            <Route path="/approvals" element={<ApprovalsPage />} />
            <Route path="/chat" element={<ChatPage />} />
            <Route path="/settings" element={<SettingsPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </LifeOSProvider>
  )
}
