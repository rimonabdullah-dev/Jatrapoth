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
import OwnerEditBus from './pages/OwnerEditBus.jsx';
import OwnerComplaints from './pages/OwnerComplaints.jsx';
import OwnerRatings from './pages/OwnerRatings.jsx';
import AdminDashboard from './pages/AdminDashboard.jsx';
import AdminApprovals from './pages/AdminApprovals.jsx';
import AdminComplaints from './pages/AdminComplaints.jsx';
import AdminUsers from './pages/AdminUsers.jsx';
import AdminRoutes from './pages/AdminRoutes.jsx';
import AdminEditRoute from './pages/AdminEditRoute.jsx';
import AdminFareRate from './pages/AdminFareRate.jsx';
import AdminAnnouncements from './pages/AdminAnnouncements.jsx';
import AdminReports from './pages/AdminReports.jsx';
import './styles/fonts.css';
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
          <Route path="buses/:busId/edit" element={<OwnerEditBus />} />
          <Route path="complaints" element={<OwnerComplaints />} />
          <Route path="ratings" element={<OwnerRatings />} />
          <Route path="*" element={<Navigate to="/owner" replace />} />
        </Route>
        <Route path="/admin/*" element={<AdminLayout />}>
          <Route index element={<AdminDashboard />} />
          <Route path="approvals" element={<AdminApprovals />} />
          <Route path="complaints" element={<AdminComplaints />} />
          <Route path="users" element={<AdminUsers />} />
          <Route path="routes" element={<AdminRoutes />} />
          <Route path="routes/new" element={<AdminEditRoute />} />
          <Route path="routes/:routeId" element={<AdminEditRoute />} />
          <Route path="fare-rate" element={<AdminFareRate />} />
          <Route path="announcements" element={<AdminAnnouncements />} />
          <Route path="reports" element={<AdminReports />} />
          <Route path="*" element={<Navigate to="/admin" replace />} />
        </Route>
        <Route path="*" element={<Navigate to="/passenger" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;