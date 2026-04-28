import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider, useAuth } from './context/AuthContext'
import { ThemeProvider } from './context/ThemeContext'
import Navbar from './components/Navbar'
import PrivateRoute from './components/PrivateRoute'
import AdminRoute from './components/AdminRoute'
import Home from './pages/Home'
import Login from './pages/Login'
import Register from './pages/Register'
import Dashboard from './pages/Dashboard'
import AdminDashboard from './pages/AdminDashboard'
import Resources from './pages/Resources'
import TherapyBooking from './pages/TherapyBooking'
import SupportGroups from './pages/SupportGroups'
import AdminPanel from './pages/AdminPanel'
import Profile from './pages/Profile'
import Journal from './pages/Journal'
import MoodTracker from './pages/MoodTracker'
import SelfAssessment from './pages/SelfAssessment'
import Wellness from './pages/Wellness'
import Chat from './pages/Chat'

function DashboardRouter() {
  const { user } = useAuth()
  return user?.role === 'ADMIN' ? <AdminDashboard /> : <Dashboard />
}

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <BrowserRouter>
          <div className="min-h-screen bg-gray-50 dark:bg-gray-950 dark:text-gray-100">
            <Navbar />
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/dashboard" element={<PrivateRoute><DashboardRouter /></PrivateRoute>} />
              <Route path="/resources" element={<PrivateRoute><Resources /></PrivateRoute>} />
              <Route path="/therapy" element={<PrivateRoute><TherapyBooking /></PrivateRoute>} />
              <Route path="/groups" element={<PrivateRoute><SupportGroups /></PrivateRoute>} />
              <Route path="/profile" element={<PrivateRoute><Profile /></PrivateRoute>} />
              <Route path="/journal" element={<PrivateRoute><Journal /></PrivateRoute>} />
              <Route path="/mood" element={<PrivateRoute><MoodTracker /></PrivateRoute>} />
              <Route path="/assessment" element={<PrivateRoute><SelfAssessment /></PrivateRoute>} />
              <Route path="/wellness" element={<PrivateRoute><Wellness /></PrivateRoute>} />
              <Route path="/chat" element={<PrivateRoute><Chat /></PrivateRoute>} />
              <Route path="/admin" element={<AdminRoute><AdminPanel /></AdminRoute>} />
              <Route path="*" element={<Navigate to="/" />} />
            </Routes>
          </div>
        </BrowserRouter>
      </AuthProvider>
    </ThemeProvider>
  )
}
