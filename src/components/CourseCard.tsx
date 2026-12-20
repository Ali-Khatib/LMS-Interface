
type CourseCardProps={
    title:string;
    description:string;
}



function CourseCard({title,description}: CourseCardProps ){
    return(
        <div className="course-card">
            <h2>{title}</h2>
            <p>{description}</p>        
        </div>
    );
}

export default CourseCard