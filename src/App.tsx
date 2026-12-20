import './App.css';
import CourseList from './components/CourseList';
import type {Course} from './types/course'
import Sidebar from './components/Sidebar';

const courses: Course[]=[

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
    return (
        <div className="dashboard">
            <Sidebar />

            <main className="main-content">
                <h1>Explore Courses</h1>
                <CourseList courses={courses} />
            </main>
        </div>
    );
}







export default App;