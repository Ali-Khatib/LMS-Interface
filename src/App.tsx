import { BrowserRouter, Routes, Route, Navigate, Outlet } 
from 'react-router-dom';import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Register from './pages/Register';
import CourseDetails from './pages/CourseDetails';
import LessonDetails from './pages/LessonDetails';
import MainLayout from './layouts/MainLayout';

function ProtectedRoute() {
    const token = sessionStorage.getItem('token');
    return token ? <Outlet /> : <Navigate to="/login" replace />;
}

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Navigate to="/login" replace />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                

            <Route element={<ProtectedRoute />}>

                <Route element={<MainLayout />}>
                    <Route path="/dashboard" element={<Dashboard />} />
                    <Route path="/courses/:id" element={<CourseDetails />} />
                    <Route path="/lessons/:id" element={<LessonDetails />} />
                </Route>

            </Route>

                <Route path="*" element={<h1>404 - Page Not Found</h1>} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;