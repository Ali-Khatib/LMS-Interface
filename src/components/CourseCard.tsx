import { Link } from 'react-router-dom';


type CourseCardProps = {
    id: number;
    title: string;
    description: string;
};



function CourseCard({ id, title, description }: CourseCardProps) {
    return (
        <Link
            to={`/courses/${id}`}
            style={{ textDecoration: 'none', color: 'inherit' }}
        >
            <div className="course-card">
                <h2>{title}</h2>
                <p>{description}</p>
            </div>
        </Link>
    );
}

export default CourseCard;
