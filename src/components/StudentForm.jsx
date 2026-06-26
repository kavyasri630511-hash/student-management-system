
import { useState } from "react";

function StudentForm({ addStudent }) {

  const [roll, setRoll] = useState("");
  const [name, setName] = useState("");
  const [marks, setMarks] = useState("");
  const [error, setError] = useState("");

  const submit = (e) => {

    e.preventDefault();

    if (
      !roll ||
      !name ||
      !marks
    ) {
      setError(
        "Fill all fields"
      );
      return;
    }

    addStudent({
      roll,
      name,
      marks
    });

    setRoll("");
    setName("");
    setMarks("");
    setError("");
  };

  return (

    <form onSubmit={submit}>

      <input
        type="text"
        placeholder="Roll Number"
        value={roll}
        onChange={(e) =>
          setRoll(
            e.target.value
          )
        }
      />

      <input
        type="text"
        placeholder="Name"
        value={name}
        onChange={(e) =>
          setName(
            e.target.value
          )
        }
      />

      <input
        type="number"
        placeholder="Marks"
        value={marks}
        onChange={(e) =>
          setMarks(
            e.target.value
          )
        }
      />

      <button>
        Add Student
      </button>

      {
        error &&
        <p>{error}</p>
      }

    </form>

  );
}

export default StudentForm;
