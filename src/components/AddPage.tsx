import React, { useEffect, useState } from "react";
import { useFormik } from "formik";
import type { Student } from "../models/students";
import {
  useAddStudentMutation,
  useGetStudentQuery,
  useUpdateStudentMutation,
} from "../features/studentSlice";
import { studentValidationSchema } from "../validations/studentValidation";
import { useNavigate, useParams } from "react-router-dom";

const AddPage: React.FC = () => {
  const [addStudent] = useAddStudentMutation();
  const [updateStudent] = useUpdateStudentMutation();
  const navigate = useNavigate();
  const { id } = useParams();
  const { data: studentData } = useGetStudentQuery(id!);
  const [editMode, setEditMode] = useState<boolean>(false);

  const formik = useFormik<Student>({
    initialValues: {
      id: "",
      name: "",
      email: "",
      gender: "",
    },
    validationSchema: studentValidationSchema,
    enableReinitialize: true, 
    onSubmit: async (values, { resetForm }) => {
      if (editMode) {
        await updateStudent(values);
      } else {
        await addStudent(values);
      }
      resetForm();
      navigate("/");
    },
  });

  useEffect(() => {
    if (id && studentData) {
      setEditMode(true);
      formik.setValues(studentData);
    }
  }, [id, studentData,formik]);

  return (
    <div className="container mt-5">
      <h2>{editMode ? "Edit Student" : "Add Student"}</h2>
      <form onSubmit={formik.handleSubmit}>
        <div className="mb-3">
          <label className="form-label">Name</label>
          <input
            type="text"
            className={`form-control ${formik.touched.name && formik.errors.name ? "is-invalid" : ""}`}
            {...formik.getFieldProps("name")}
            placeholder="Enter your name"
          />
          {formik.touched.name && formik.errors.name && (
            <div className="invalid-feedback">{formik.errors.name}</div>
          )}
        </div>

        <div className="mb-3">
          <label className="form-label">Email</label>
          <input
            type="email"
            className={`form-control ${formik.touched.email && formik.errors.email ? "is-invalid" : ""}`}
            {...formik.getFieldProps("email")}
            placeholder="Enter your email"
          />
          {formik.touched.email && formik.errors.email && (
            <div className="invalid-feedback">{formik.errors.email}</div>
          )}
        </div>

        <div className="mb-3">
          <label className="form-label">Gender</label>
          <select
            className={`form-select ${formik.touched.gender && formik.errors.gender ? "is-invalid" : ""}`}
            {...formik.getFieldProps("gender")}
          >
            <option value="" disabled>
              Select Gender
            </option>
            <option value="male">Male</option>
            <option value="female">Female</option>
            <option value="other">Other</option>
          </select>
          {formik.touched.gender && formik.errors.gender && (
            <div className="invalid-feedback">{formik.errors.gender}</div>
          )}
        </div>

        <button type="submit" className="btn btn-primary w-100">
          {editMode ? "Update" : "Submit"}
        </button>
      </form>
    </div>
  );
};

export default AddPage;
