import React, { useState, useMemo } from 'react';
const initialStudents = [
  { id: 1, name: 'Alice Smith', isPresent: false },
  { id: 2, name: 'Bob Johnson', isPresent: false },
  { id: 3, name: 'Charlie Brown', isPresent: false },
  { id: 4, name: 'Diana Prince', isPresent: false },
  { id: 5, name: 'Ethan Hunt', isPresent: false },
];
function AttendanceTracker() {
  
  const [students, setStudents] = useState(initialStudents);
  const presentCount = useMemo(() => {
    return students.filter(student => student.isPresent).length;
  }, [students]); 
  const handleAttendanceChange = (studentId) => {
    setStudents(prevStudents => {
      return prevStudents.map(student =>
        student.id === studentId
          ? { ...student, isPresent: !student.isPresent } 
          : student 
      );
    });
  };

  return (
    <div style={{
        padding: '20px',
        border: '1px solid #ccc',
        borderRadius: '8px',
        maxWidth: '450px',
        margin: '50px auto',
        fontFamily: 'Arial, sans-serif'
    }}>
      <h2>Student Attendance Tracker 🧑‍🏫</h2>
      <hr />

      {/* Dynamic Display of the Total Count */}
      <div style={{
          marginBottom: '20px',
          padding: '10px',
          backgroundColor: '#e9f7ff',
          borderRadius: '4px',
          borderLeft: '4px solid #007bff'
      }}>
        <p style={{ margin: 0, fontWeight: 'bold' }}>
          Total Students Present:
          <span style={{ color: '#007bff', fontSize: '1.4em', marginLeft: '5px' }}>{presentCount}</span>
          / {students.length}
        </p>
      </div>

      {/* List of Students */}
      <ul style={{ listStyleType: 'none', padding: 0 }}>
        {students.map((student) => (
          <li
            key={student.id}
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              padding: '12px 10px',
              borderBottom: '1px solid #eee',
              borderRadius: '4px',
              transition: 'background-color 0.2s',
              backgroundColor: student.isPresent ? '#e6ffe6' : 'transparent',
            }}
          >
            <span style={{ fontWeight: student.isPresent ? 'bold' : 'normal' }}>
              {student.name}
            </span>
            <label style={{ display: 'flex', alignItems: 'center', cursor: 'pointer' }}>
              <input
                type="checkbox"
                checked={student.isPresent}
                onChange={() => handleAttendanceChange(student.id)}
                style={{ marginLeft: '10px', transform: 'scale(1.2)' }}
              />
            </label>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default AttendanceTracker;