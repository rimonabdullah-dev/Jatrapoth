import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import PassengerLayout from './layouts/PassengerLayout.jsx';
import OwnerLayout from './layouts/OwnerLayout.jsx';
import AdminLayout from './layouts/AdminLayout.jsx';
import './styles/global.css';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/passenger" replace />} />
        <Route path="/passenger/*" element={<PassengerLayout />} />
        <Route path="/owner/*" element={<OwnerLayout />} />
        <Route path="/admin/*" element={<AdminLayout />} />
        <Route path="*" element={<Navigate to="/passenger" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
