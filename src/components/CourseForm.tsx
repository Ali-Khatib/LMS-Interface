import { useState } from 'react';
import { Input, Button, Select, Space, Card, Alert } from 'antd';
import type { Course } from '../types/course';

type CourseFormProps = {
    onAddCourse: (course: Course) => void;
};


function CourseForm({ onAddCourse }: CourseFormProps) {

    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [trainerId, setTrainerId] = useState('');
    const [error, setError] = useState('');



function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (title.trim() === '' || description.trim() === '' || trainerId === '') {
        setError('Please fill in all required fields.');
        return;
    }

    setError('');

    const newCourse: Course = {
        id: Date.now(),
        title: title.trim(),
        description: description.trim(),
        trainer_id: Number(trainerId)
    };

    onAddCourse(newCourse);

    setTitle('');
    setDescription('');
    setTrainerId('');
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

                <Select
                    value={trainerId}
                    onChange={setTrainerId}
                    style={{ width: 150 }}
                    options={[
                        { value: '', label: 'Select Trainer' },
                        { value: '1', label: 'Trainer 1' },
                        { value: '2', label: 'Trainer 2' }
                    ]}
                />

                <Button type="primary" htmlType="submit">
                    Add Course
                </Button>

            </Space>
        </form>

    </Card>
);

}

export default CourseForm;