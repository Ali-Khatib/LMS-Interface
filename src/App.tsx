import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Register from './pages/Register';

function ProtectedDashboard() {
    const token = sessionStorage.getItem('token');
    return token ? <Dashboard /> : <Navigate to="/login" replace />;
}

function App() 
{
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Navigate to="/login" replace />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
               <Route path="/dashboard" element={<ProtectedDashboard />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;