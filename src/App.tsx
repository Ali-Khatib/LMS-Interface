import './App.css';
import CourseList from './components/CourseList';
import type { Course } from './types/course';
import Sidebar from './components/Sidebar';
import { useState } from 'react';
import { Input, Button, Select, Space, Card } from 'antd';

const initialCourses: Course[] = [
    {
        id: 1,
        trainer_id: 1,
        title: "Laravel Fundamentals",
        description: "Learn Laravel backend development."
    },
    {
        id: 2,
        trainer_id: 1,
        title: "Python Fundamentals",
        description: "Learn Python programming."
    },
    {
        id: 3,
        trainer_id: 2,
        title: "React Essentials",
        description: "Learn frontend development."
    }
];

function App() {

    const [courses, setCourses] = useState<Course[]>(initialCourses);
    const [search, setSearch] = useState('');
    const [selectedTrainer, setSelectedTrainer] = useState('');

    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [trainerId, setTrainerId] = useState('');

    function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();

        const newCourse: Course = {
            id: Date.now(),
            title: title,
            description: description,
            trainer_id: Number(trainerId)
        };

        setCourses([...courses, newCourse]);
    }

    const filteredCourses = courses.filter((course) => {
        const matchesSearch = course.title.toLowerCase().includes(search.toLowerCase());

        const matchesTrainer = selectedTrainer === '' ||
            course.trainer_id === Number(selectedTrainer);

        return matchesSearch && matchesTrainer;
    });

    return (
        <div className="dashboard">
            <Sidebar />

            <main className="main-content">
                <h1>Explore Courses</h1>

                <Card title="Add Course" style={{ marginBottom: 24 }}>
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
                        style={{ width: 150 }}
                        options={[
                            { value: '', label: 'All Trainers' },
                            { value: '1', label: 'Trainer 1' },
                            { value: '2', label: 'Trainer 2' }
                        ]}
                    />

                </Space>

                {filteredCourses.length === 0 ? (
                    <p>No courses found.</p>
                ) : (
                    <CourseList courses={filteredCourses} />
                )}

            </main>
        </div>
    );
}

export default App;