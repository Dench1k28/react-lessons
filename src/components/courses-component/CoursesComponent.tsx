import { coursesArray } from "../../data/arrays-2";
import CourseComponent from "../course-component/CourseComponent";


function CoursesComponent() {

    return (
        <div>
            {coursesArray.map((course, index) => (
                    <CourseComponent key={index}
            course={course}/>))
            }

        </div>
    )

}

export default CoursesComponent;
