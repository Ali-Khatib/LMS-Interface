import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Alert, Empty, Spin } from 'antd';
import { API_URL } from '../config';
import type { Course } from '../types/course';
import type { Lesson } from '../types/lesson';
import './Learning.css';

function CourseDetails() {
    const { id } = useParams();

    const [course, setCourse] = useState<Course | null>(null);
    const [lessons, setLessons] = useState<Lesson[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        async function fetchCourse() {
            setLoading(true);
            setError('');

            try {
                const token = sessionStorage.getItem('token');

                const headers = {
                    Accept: 'application/json',
                    Authorization: `Bearer ${token}`,
                };

                const response = await fetch(
                    `${API_URL}/courses/${id}`,
                    { headers }
                );

                if (!response.ok) {
                    throw new Error('Failed to load course');
                }

                const result = await response.json();

                setCourse(result.data ?? result);

                const lessonsResponse = await fetch(
                    `${API_URL}/courses/${id}/lessons`,
                    { headers }
                );

                if (!lessonsResponse.ok) {
                    throw new Error('Failed to load lessons');
                }

                const lessonsResult = await lessonsResponse.json();

                setLessons(lessonsResult.data ?? lessonsResult);

            } catch (error) {
                setError(
                    error instanceof Error ? error.message : 'Unknown error'
                );
            } finally {
                setLoading(false);
            }
        }

        fetchCourse();
    }, [id]);

    if (loading) {
        return <Spin size="large" />;
    }

    if (error) {
        return <Alert message={error} type="error" showIcon />;
    }

    if (!course) {
        return <Empty description="Course not found" />;
    }

    return (
        <div className="learning-page">

            <Link to="/dashboard">Back to Courses</Link>

            <div className="content-box">
                <h1>{course.title}</h1>

                <p>{course.description}</p>

                <p>
                    <strong>Trainer:</strong> {course.trainer?.name ?? course.trainer_id}
                </p>

                <p>
                    <strong>Lessons:</strong> {lessons.length}
                </p>
            </div>

            <h2>Lessons</h2>

            {lessons.length === 0 ? (
                <p>No lessons available.</p>
            ) : (
                lessons.map((lesson, index) => (
                    <Link
                        key={lesson.id}
                        to={`/lessons/${lesson.id}`}
                        className="lesson-box"
                    >
                        <h3>{index + 1}. {lesson.title}</h3>
                    </Link>
                ))
            )}

        </div>
    );
}

export default CourseDetails;