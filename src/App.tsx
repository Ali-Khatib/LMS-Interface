import './App.css';
import CourseList from './components/CourseList';
import CourseForm from './components/CourseForm';
import Sidebar from './components/Sidebar';
import type { Course } from './types/course';
import { useState } from 'react';
import { Input, Select, Space } from 'antd';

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

    function handleAddCourse(newCourse: Course) {
        setCourses((previousCourses) => [...previousCourses, newCourse]);
    }

    const filteredCourses = courses.filter((course) => {
        const matchesSearch = course.title
            .toLowerCase()
            .includes(search.toLowerCase());

        const matchesTrainer = selectedTrainer === '' ||
            course.trainer_id === Number(selectedTrainer);

        return matchesSearch && matchesTrainer;
    });

    return (
        <div className="dashboard">
            <Sidebar />

            <main className="main-content">
                <h1>Explore Courses</h1>

                <CourseForm onAddCourse={handleAddCourse} />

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