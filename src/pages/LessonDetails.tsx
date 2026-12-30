import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Alert, Empty, Spin } from 'antd';
import { API_URL } from '../config';
import type { Lesson } from '../types/lesson';
import './Learning.css';

function LessonDetails() {
    const { id } = useParams();

    const [lesson, setLesson] = useState<Lesson | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        async function fetchLesson() {
            setLoading(true);
            setError('');

            try {
                const token = sessionStorage.getItem('token');

                const response = await fetch(
                    `${API_URL}/lessons/${id}`,
                    {
                        headers: {
                            Accept: 'application/json',
                            Authorization: `Bearer ${token}`,
                        },
                    }
                );

                if (!response.ok) {
                    throw new Error('Failed to load lesson');
                }

                const result = await response.json();

                setLesson(result.data ?? result);

            } catch (error) {
                setError(
                    error instanceof Error ? error.message : 'Unknown error'
                );
            } finally {
                setLoading(false);
            }
        }

        fetchLesson();
    }, [id]);

    if (loading) {
        return <Spin size="large" />;
    }

    if (error) {
        return <Alert message={error} type="error" showIcon />;
    }

    if (!lesson) {
        return <Empty description="Lesson not found" />;
    }

    return (
        <div className="learning-page">

            <Link to={`/courses/${lesson.course_id}`}>
                Back to Course
            </Link>

            <div className="content-box">
                <h1>{lesson.title}</h1>

                <p>{lesson.content || 'No lesson content available yet.'}</p>
            </div>

        </div>
    );
}

export default LessonDetails;