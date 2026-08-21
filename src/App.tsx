import { Navigate, Route, Routes } from 'react-router-dom'
import { Layout } from './components/Layout'
import { Dashboard } from './pages/Dashboard'
import { Extract } from './pages/Extract'
import { Guardian } from './pages/Guardian'
import { ICV } from './pages/ICV'
import { Nda } from './pages/Nda'
import { Rehearsal } from './pages/Rehearsal'
import { TenderDetail } from './pages/TenderDetail'
import { Tenders } from './pages/Tenders'

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Dashboard />} />
        <Route path="tenders" element={<Tenders />} />
        <Route path="tenders/:id" element={<TenderDetail />} />
        <Route path="extract" element={<Extract />} />
        <Route path="icv" element={<ICV />} />
        <Route path="guardian" element={<Guardian />} />
        <Route path="rehearsal" element={<Rehearsal />} />
        <Route path="nda" element={<Nda />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  )
}

export default App
