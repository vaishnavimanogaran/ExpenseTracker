import React from 'react'
import { useParams } from 'react-router-dom'

const StudentDetails = () => {

    const { id } = useParams();

    const StudentDetails = [
        { SId: 1, StudentName: "kayal", Description: "eee" },
        { SId: 2, StudentName: "kathir", Description: "agri" },
        { SId: 3, StudentName: "sabazhi", Description: "medicine" },
    ]

    const student = StudentDetails.filter(
        (student) => Number(id) === student.SId
    )

    return (
        <div>
            {student.map((s) => (
                <>
                    <h1>Student Detail of {id}</h1>
                    <p>StudentName: {s.StudentName}</p>
                    <p>Description: {s.Description}</p>
                </>
            ))}
        </div>
    )
}

export default StudentDetails