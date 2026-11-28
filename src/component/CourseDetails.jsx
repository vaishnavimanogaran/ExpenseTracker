import React from 'react'
import { useParams } from 'react-router-dom'

const CourseDetails = () => {

    const { id } = useParams();

    const CourseDetails = [
        { CId: 1, CourseName: "Java Script", Description: "programming lang" },
        { CId: 2, CourseName: "Mern", Description: "Full stack" },
        { CId: 3, CourseName: "Java", Description: "language" },
    ]

    const course = CourseDetails.filter(
        (course) => Number(id) === course.CId
    )

    return (
        <div>
            {course.map((c) => (
                <>
                    <h1>Course Detail of {id}</h1>
                    <p>CourseName: {c.CourseName}</p>
                    <p>Description: {c.Description}</p>
                </>
            ))}
        </div>
    )
}

export default CourseDetails