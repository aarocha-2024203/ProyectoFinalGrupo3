import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Layout from '../components/layout/Layout'
import ProtectedRoute from '../components/ProtectedRoute'
import Login from '../pages/Login'
import Register from '../pages/Register'
import Dashboard from '../pages/Dashboard'
import Books from '../pages/Books'
import AddBook from '../pages/AddBook'
import EditBook from '../pages/EditBook'
import Loans from '../pages/Loans'
import Returns from '../pages/Returns'
import Availability from '../pages/Availability'
import Statistics from '../pages/Statistics'
import Recommendations from '../pages/Recommendations'
import Summary from '../pages/Summary'
import Profile from '../pages/Profile'

export default function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route
          path="/"
          element={
            <ProtectedRoute>
              <Layout />
            </ProtectedRoute>
          }
        >
          <Route index element={<Navigate to="/dashboard" replace />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="books" element={<Books />} />
          <Route path="books/add" element={<AddBook />} />
          <Route path="books/edit/:id" element={<EditBook />} />
          <Route path="availability" element={<Availability />} />
          <Route path="loans" element={<Loans />} />
          <Route path="returns" element={<Returns />} />
          <Route path="statistics" element={<Statistics />} />
          <Route path="recommendations" element={<Recommendations />} />
          <Route path="summary" element={<Summary />} />
          <Route path="profile" element={<Profile />} />
        </Route>

        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </BrowserRouter>
  )
}