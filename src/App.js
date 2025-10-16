import React, { useState } from 'react';

const students = [
  { id: 1, name: "Alice" },
  { id: 2, name: "Bob" },
  { id: 3, name: "Charlie" }
];

function AttendanceTracker() {
  const [presentStudents, setPresentStudents] = useState([]);

  const handleCheckboxChange = (id) => {
    setPresentStudents(prev =>
      prev.includes(id)
        ? prev.filter(studentId => studentId !== id)
        : [...prev, id]
    );
  };

  return (
    <div>
      <h2>Attendance Tracker</h2>
      <ul>
        {students.map(student => (
          <li key={student.id}>
            <label>
              <input
                type="checkbox"
                checked={presentStudents.includes(student.id)}
                onChange={() => handleCheckboxChange(student.id)}
              />
              {student.name}
            </label>
          </li>
        ))}
      </ul>
      <p>Present Count: {presentStudents.length}</p>
    </div>
  );
}

export default AttendanceTracker;
