import CourseList from '../components/CourseList';
import CourseForm from '../components/CourseForm';
import type { Course, CreateCourse } from '../types/course';
import { useState, useEffect } from 'react';
import { Input, Select, Space, Button, Pagination } from 'antd';
import { useNavigate } from 'react-router-dom';
import { API_URL } from '../config';

function Dashboard() {
    const [courses, setCourses] = useState<Course[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [search, setSearch] = useState('');
    const [selectedTrainer, setSelectedTrainer] = useState('');
    const [page, setPage] = useState(1);
    const [total, setTotal] = useState(0);
    const [refresh, setRefresh] = useState(0);

    const navigate = useNavigate();
    const role = sessionStorage.getItem('role');

    // Fetch courses
    useEffect(() => {
        async function fetchCourses() {
            setLoading(true);
            setError('');

            try {
                const token = sessionStorage.getItem('token');

                const response = await fetch(
                    `${API_URL}/courses?page=${page}`,
                    {
                        headers: {
                            Accept: 'application/json',
                            Authorization: `Bearer ${token}`,
                        },
                    }
                );

                if (!response.ok) {
                    throw new Error(`HTTP Error: ${response.status}`);
                }

                const result = await response.json();

                setCourses(result.data);
                setTotal(result.meta.total);

            } catch (error) {
                setError(
                    error instanceof Error ? error.message : 'Unknown error'
                );
            } finally {
                setLoading(false);
            }
        }

        fetchCourses();
    }, [page, refresh]);

    // Logout
    async function handleLogout() {
        const token = sessionStorage.getItem('token');

        try {
            const response = await fetch(`${API_URL}/logout`, {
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

    // Create course
    async function handleAddCourse(newCourse: CreateCourse) {
        const token = sessionStorage.getItem('token');

        const response = await fetch(`${API_URL}/courses`, {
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

    // Filter courses
    const filteredCourses = courses.filter((course) => {
        const matchesSearch = course.title
            .toLowerCase()
            .includes(search.toLowerCase());

        const matchesTrainer =
            selectedTrainer === '' ||
            course.trainer_id === Number(selectedTrainer);

        return matchesSearch && matchesTrainer;
    });

    // Extract unique trainers
    const trainers = Array.from(
        new Map(
            courses.map(course => [
                course.trainer_id,
                course.trainer?.name
            ])
        )
    );

    // Loading and error states
    if (loading) {
        return <p>Loading courses...</p>;
    }

    if (error) {
        return <p>{error}</p>;
    }

    // Dashboard interface
    return (
        <div>
            <h1>Explore Courses</h1>

            <Button danger onClick={handleLogout}>
                Logout
            </Button>

            {role === 'trainer' && (
                <CourseForm onAddCourse={handleAddCourse} />
            )}

            <Space wrap size={16} style={{ marginBottom: 24 }}>

                <Input
                    placeholder="Search courses..."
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
                            label: name ? `${id} - ${name}` : `Trainer ${id}`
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
                style={{ marginTop: 32 }}
            />
        </div>
    );
}

export default Dashboard;