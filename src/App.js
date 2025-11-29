import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch('https://dummyjson.com/users')
      .then(res => res.json())
      .then(data => {
        setStudents(data.users);
        setLoading(false);
      })
      .catch(err => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  if (loading) return <div className="loading">Loading...</div>;
  if (error) return <div className="error">Error: {error}</div>;

  return (
    <div className="app">
      <h1>Student Data</h1>
      <div className="grid">
        {students.map(student => (
          <div key={student.id} className="card">
            <img src={student.image} alt={student.firstName} />
            <h3>{student.firstName} {student.lastName}</h3>
            <p>Age: {student.age}</p>
            <p>{student.email}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;