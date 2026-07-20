import {FC} from 'react';
import './CourseComponent.css'
import type {CourseModel} from "../../models/CourseModel.ts";

interface CourseComponentProps {
    course: CourseModel
}

type PropsType ={
    course: CourseModel[]
}

export const CourseComponent:FC<PropsType> = ({course}s) =>{
    return (
        <li>{course.title} {course.monthDuration}</li>
    );

};
