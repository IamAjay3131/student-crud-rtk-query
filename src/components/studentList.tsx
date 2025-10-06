import React from "react";
import { useDeleteStudentMutation, useGetStudentsQuery } from "../features/studentSlice"
import { NavLink } from "react-router-dom";

const Read : React.FC = () => {

    const {data : students,  isLoading, isError} = useGetStudentsQuery();
        console.log(students);
        const [deleteStudent] = useDeleteStudentMutation();

    return(
        <div className="container mx-auto">
            <h1>STUDENTLIST</h1>
            <div className="row">
                {isLoading && <span>Loading...</span>}
                {isError && <span>somthing went wrong</span>}
                {students?. map((student) => (
                <div key={student?.id} className="col-3">
                    <div className="card shadow-sm h-100 border-2">
                        <div className="card-body">
                            <h5 className="card-title">{student?.name}</h5>
                            <p className="card-text">{student?.email} </p>
                            <p className="card-text">{student?.gender}</p>
                            <button className="card-link btn btn-danger"
                            onClick={() => deleteStudent(student?.id)}
                            >Delete</button>
                            <button className="card-link btn btn-link">
                                <NavLink to={`edit/${student.id}`}>Edit</NavLink>
                            </button>
                        </div>
                    </div>
                </div>
                ))}
            </div>
        </div>
    );
};
export default Read;