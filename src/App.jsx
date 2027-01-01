import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import PassengerLayout from './layouts/PassengerLayout.jsx';
import OwnerLayout from './layouts/OwnerLayout.jsx';
import AdminLayout from './layouts/AdminLayout.jsx';
import PassengerHome from './pages/PassengerHome.jsx';
import PassengerFareCheck from './pages/PassengerFareCheck.jsx';
import PassengerRoutes from './pages/PassengerRoutes.jsx';
import PassengerLogin from './pages/PassengerLogin.jsx';
import PassengerRegister from './pages/PassengerRegister.jsx';
import PassengerReport from './pages/PassengerReport.jsx';
import PassengerTrack from './pages/PassengerTrack.jsx';
import PassengerRating from './pages/PassengerRating.jsx';
import PassengerProfile from './pages/PassengerProfile.jsx';
import PassengerNews from './pages/PassengerNews.jsx';
import OwnerRegister from './pages/OwnerRegister.jsx';
import OwnerDashboard from './pages/OwnerDashboard.jsx';
import OwnerBuses from './pages/OwnerBuses.jsx';
import './styles/global.css';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/passenger" replace />} />
        <Route path="/passenger/*" element={<PassengerLayout />}>
          <Route index element={<PassengerHome />} />
          <Route path="fare" element={<PassengerFareCheck />} />
          <Route path="routes" element={<PassengerRoutes />} />
          <Route path="report" element={<PassengerReport />} />
          <Route path="track" element={<PassengerTrack />} />
          <Route path="news" element={<PassengerNews />} />
          <Route path="profile" element={<PassengerProfile />} />
          <Route path="rating" element={<PassengerRating />} />
          <Route path="*" element={<Navigate to="/passenger" replace />} />
        </Route>
        <Route path="/passenger/login" element={<PassengerLogin />} />
        <Route path="/passenger/register" element={<PassengerRegister />} />
        <Route path="/owner/register" element={<OwnerRegister />} />
        <Route path="/owner/*" element={<OwnerLayout />}>
          <Route index element={<OwnerDashboard />} />
          <Route path="buses" element={<OwnerBuses />} />
          <Route path="buses/:busId/edit" element={<div className="page-container"><h1>Edit bus (not implemented yet)</h1></div>} />
          <Route path="complaints" element={<div className="page-container"><h1>Complaints (not implemented yet)</h1></div>} />
          <Route path="ratings" element={<div className="page-container"><h1>Ratings (not implemented yet)</h1></div>} />
          <Route path="*" element={<Navigate to="/owner" replace />} />
        </Route>
        <Route path="/admin/*" element={<AdminLayout />}>
          <Route index element={<div className="page-container"><h1>Admin Dashboard (not implemented yet)</h1></div>} />
          <Route path="approvals" element={<div className="page-container"><h1>Approvals (not implemented yet)</h1></div>} />
          <Route path="complaints" element={<div className="page-container"><h1>Admin Complaints (not implemented yet)</h1></div>} />
          <Route path="users" element={<div className="page-container"><h1>Users (not implemented yet)</h1></div>} />
          <Route path="routes" element={<div className="page-container"><h1>Admin Routes (not implemented yet)</h1></div>} />
          <Route path="fare-rate" element={<div className="page-container"><h1>Fare Rate (not implemented yet)</h1></div>} />
          <Route path="announcements" element={<div className="page-container"><h1>Announcements (not implemented yet)</h1></div>} />
          <Route path="reports" element={<div className="page-container"><h1>Reports (not implemented yet)</h1></div>} />
        </Route>
        <Route path="*" element={<Navigate to="/passenger" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;