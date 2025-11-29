import React, { useState, useEffect } from 'react';

const StudentData = () => {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchStudents = async () => {
      try {
        const response = await fetch('https://dummyjson.com/users');
        if (!response.ok) {
          throw new Error('Failed to fetch data');
        }
        const data = await response.json();
        setStudents(data.users);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchStudents();
  }, []);

  if (loading) {
    return <div className="loading">Loading students...</div>;
  }

  if (error) {
    return <div className="error">Error: {error}</div>;
  }

  return (
    <div className="student-container">
      <h2>Student Data ({students.length} students)</h2>
      <div className="student-grid">
        {students.map(student => (
          <div key={student.id} className="student-card">
            <img src={student.image} alt={student.firstName} />
            <h3>{student.firstName} {student.lastName}</h3>
            <p>Age: {student.age}</p>
            <p>Email: {student.email}</p>
            <p>University: {student.university}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default StudentData;