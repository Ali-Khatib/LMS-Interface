import '../App.css';
import CourseList from '../components/CourseList';
import CourseForm from '../components/CourseForm';
import Sidebar from '../components/Sidebar';
import type { Course, CreateCourse } from '../types/course';
import { useState, useEffect } from 'react';
import { Input, Select, Space, Button, Pagination } from 'antd';
import { useNavigate } from 'react-router-dom';
import { LeftOutlined, RightOutlined } from '@ant-design/icons';


function Dashboard() {

    const [courses, setCourses] = useState<Course[]>([]);
    const [Loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [search, setSearch] = useState('');
    const [selectedTrainer, setSelectedTrainer] = useState('');
    const navigate = useNavigate();
    const [page, setPage] = useState(1);
    const [total, setTotal] = useState(0);
    const [collapsed, setCollapsed] = useState(false);
    const [refresh, setRefresh] = useState(0);
    const role = sessionStorage.getItem('role');

    useEffect(() => {
            async function fetchCourses() {

                try {
                    const token = sessionStorage.getItem('token');
                    const response = await fetch(`http://127.0.0.1:8000/api/courses?page=${page}`, {
                        headers: {
                            Accept: 'application/json',
                            Authorization: `Bearer ${token}`,
                            },
                    });

                    if (!response.ok) {
                        throw new Error(`HTTP Error: ${response.status}`);
                    }
                    const result = await response.json();

                setCourses(result.data);
                setTotal(result.meta.total);
            } 
                catch (error) {
                    setError(error instanceof Error ? error.message : 'Unknown error');
                }
                finally {
                    setLoading(false);
                }
        }

        fetchCourses();
    }, [page, refresh]);

    async function handleLogout() {
        const token = sessionStorage.getItem('token');

    try {
        const response = await fetch('http://127.0.0.1:8000/api/logout', {
            method: 'POST',
            headers: {
                Accept: 'application/json',
                Authorization: `Bearer ${token}`,
            },
        });

        if (!response.ok && response.status !== 401) {
            alert('Logout failed. Please try again.');
            return;
        }

        sessionStorage.removeItem('token');
        sessionStorage.removeItem('role');
        navigate('/login', { replace: true });

    } catch {
        alert('Unable to connect to the server.');
    }
    }

async function handleAddCourse(newCourse: CreateCourse) {
    const token = sessionStorage.getItem('token');

    const response = await fetch('http://127.0.0.1:8000/api/courses', {
        method: 'POST',
        headers: {
            Accept: 'application/json',
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(newCourse),
    });



    if (!response.ok) {
        const result = await response.json();
        throw new Error(result.message || 'Failed to create course');
    }

    setRefresh(previous => previous + 1);
}


const filteredCourses = courses.filter((course) => {
    const matchesSearch = course.title
        .toLowerCase()
        .includes(search.toLowerCase());

    const matchesTrainer =
        selectedTrainer === '' ||
        course.trainer_id === Number(selectedTrainer);

    return matchesSearch && matchesTrainer;
});

const trainers = Array.from(
    new Map(
        courses.map(course => [
            course.trainer_id,
            course.trainer?.name
        ])
    )
);

    if (Loading) {
    return <p>Loading courses...</p>;
    }

    if (error) {
    return <p>{error}</p>;
    }

    return (
        <div className="dashboard">
            <div className={`sidebar-wrapper ${collapsed ? 'collapsed' : ''}`}>
                <div className="sidebar-content">
                    <Sidebar />
                </div>

                <Button
                    className="sidebar-toggle"
                    shape="circle"
                    aria-label={collapsed ? 'Open sidebar' : 'Close sidebar'}
                    aria-expanded={!collapsed}
                    onClick={() => setCollapsed(!collapsed)}
                    icon={collapsed ? <RightOutlined /> : <LeftOutlined />}
                        />
            </div>

            <main className="main-content">
                <Button onClick={() => setCollapsed(!collapsed)}>
                    {collapsed ? 'Show Sidebar' : 'Hide Sidebar'}
                </Button>

                <h1>Explore Courses</h1>
                <p>Current role: {role ?? 'NO ROLE FOUND'}</p>

                <Button danger onClick={handleLogout}>
                    Logout
                </Button>
                
                {role === 'trainer' && (
                    <CourseForm onAddCourse={handleAddCourse} />
                )}

                <Space wrap size={16} style={{ marginBottom: 24 }}>

                    <Input
                        placeholder="Search Courses..."
                        value={search}
                        onChange={(event) => setSearch(event.target.value)}
                        style={{ width: 300 }}
                    />
                    <Select
                        value={selectedTrainer}
                        onChange={setSelectedTrainer}
                        style={{ width: 220 }}
                        options={[
                            { value: '', label: 'All Trainers' },
                            ...trainers.map(([id, name]) => ({
                                value: String(id),
                                label: `${id} - ${name}`
                            }))
                        ]}
                    />
                </Space>
                {filteredCourses.length === 0 ? (
                    <p>No courses found.</p>
                ) : (
                    <CourseList courses={filteredCourses} />
                    
                )}

                <Pagination
                        current={page}
                        total={total}
                        pageSize={15}
                        onChange={setPage}
                        showSizeChanger={false}
                />
            </main>
        </div>
    );
}

export default Dashboard;