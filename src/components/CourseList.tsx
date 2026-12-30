import CourseCard from './CourseCard';
import type { Course } from '../types/course';

type CourseListProps ={
    courses: Course [];
}


function CourseList({ courses }: CourseListProps) {

    return(
        <div className='course-grid'>
            {courses.map((course)=>(
                <CourseCard
                    key={course.id}
                    id={course.id}
                    title={course.title}
                    description={course.description}
                />
            ))}
        </div>
    )
}

export default CourseList





