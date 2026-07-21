import type {ICourse} from "../../models/ICourse";
import "./CourseComponent.css"
interface CourseComponentProps {
    course: ICourse;
}
function CourseComponent ({course}:CourseComponentProps) {
    return (
        <div className="course">
            <h2>{course.title}</h2>
            <p>Months: {course.monthDuration}</p>
            <p>Hours: {course.hourDuration}</p>
            <h3>Modules:</h3>
            <ul>{
                course.modules.map(module  => (
                <li key={module}>
                    {module}
                </li>

                ))
            }
            </ul>

        </div>

    )

}

export default CourseComponent