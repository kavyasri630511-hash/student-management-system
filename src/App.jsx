
import { useState } from "react";
import StudentForm from "./components/StudentForm";
import StudentList from "./components/StudentList";
import "./App.css";

function App() {
  const [students, setStudents] = useState([]);

  const addStudent = (student) => {
    setStudents([...students, student]);
  };

  const deleteStudent = (roll) => {
    setStudents(
      students.filter(
        (item) => item.roll !== roll
      )
    );
  };

  return (
    <div className="container">

      <h1>
        Student Management System
      </h1>

      <StudentForm
        addStudent={addStudent}
      />

      {
        students.length > 0
        ?
        <StudentList
          students={students}
          deleteStudent={deleteStudent}
        />
        :
        <p>No Student Records</p>
      }

    </div>
  );
}

export default App;