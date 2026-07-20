import './CoursesComponent.css'
import {coursesAndDurationArray} from "srs/components/arrays-2.js";
import type {CourseModel} from "../../models/CourseModel.ts";
import{CourseComponent} from "../course-component/CourseComponents.tsx";

export const CoursesComponent = () =>{
    return (
        <ul>
            {
                coursesAndDurationArray.map((course:CourseModel)=>{
                    return<CourseComponent course={course}/>;
                })
            }
        </ul>
    )   ;

}