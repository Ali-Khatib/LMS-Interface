import { useState } from 'react';
import { Input, Button, Space, Card, Alert } from 'antd';
import type { CreateCourse } from '../types/course';

type CourseFormProps = {
    onAddCourse: (course: CreateCourse) => void;
};


function CourseForm({ onAddCourse }: CourseFormProps) {

    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);



async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (title.trim() === '' || description.trim() === '') {
        setError('Please fill in all required fields.');
        return;
    }

    setError('');
    setLoading(true);

    const newCourse: CreateCourse = {
        title: title.trim(),
        description: description.trim()
    };

    try {
        await onAddCourse(newCourse);

        setTitle('');
        setDescription('');

    } catch (error) {
        setError(error instanceof Error ? error.message : 'Failed to create course');
    } finally {
        setLoading(false);
    }
}


return (
    <Card title="Add Course" style={{ marginBottom: 24 }}>

        {error && (
            <Alert
                message={error}
                type="error"
                showIcon
                style={{ marginBottom: 16 }}
            />
        )}

        <form onSubmit={handleSubmit}>
            <Space wrap size={16}>

                <Input
                    placeholder="Course title"
                    value={title}
                    onChange={(event) => setTitle(event.target.value)}
                    style={{ width: 220 }}
                />

                <Input
                    placeholder="Course description"
                    value={description}
                    onChange={(event) => setDescription(event.target.value)}
                    style={{ width: 300 }}
                />

                <Button type="primary" htmlType="submit" loading={loading}>
                    Add Course
                </Button>
            </Space>
        </form>

    </Card>
);

}

export default CourseForm;