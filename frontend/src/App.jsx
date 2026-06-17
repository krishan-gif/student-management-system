import { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';

function App() {
  const [students, setStudents] = useState([]);
  const [studentData, setStudentData] = useState({
    name: '', email: '', age: '', course: '', faculty: '', phone: '', batch: '', start_date: '', end_date: '', birthday: ''
  });
  const [editingId, setEditingId] = useState(null);

  // 1. අලුත් State එක: Search කරන වචනය මතක තියාගන්න
  const [searchQuery, setSearchQuery] = useState('');

  const fetchStudents = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/students');
      setStudents(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    const loadStudents = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/students');
        setStudents(res.data);
      } catch (err) {
        console.error(err);
      }
    };

    loadStudents();
  }, []);

  const handleChange = (e) => {
    setStudentData({ ...studentData, [e.target.name]: e.target.value });
  };

  const handleEdit = (student) => {
    setStudentData({
      name: student.name, email: student.email, age: student.age, course: student.course,
      faculty: student.faculty, phone: student.phone, batch: student.batch,
      birthday: student.birthday ? student.birthday.slice(0, 10) : '',
      start_date: student.start_date ? student.start_date.slice(0, 10) : '',
      end_date: student.end_date ? student.end_date.slice(0, 10) : ''
    });
    setEditingId(student.id); 
    window.scrollTo({ top: 0, behavior: 'smooth' }); 
  };

  const handleCancelEdit = () => {
    setStudentData({ name: '', email: '', age: '', course: '', faculty: '', phone: '', batch: '', start_date: '', end_date: '', birthday: '' });
    setEditingId(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await axios.put(`http://localhost:5000/api/students/${editingId}`, studentData);
      } else {
        await axios.post('http://localhost:5000/api/students', studentData);
      }
      
      fetchStudents(); 
      setStudentData({ name: '', email: '', age: '', course: '', faculty: '', phone: '', batch: '', start_date: '', end_date: '', birthday: '' }); 
      setEditingId(null); 
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this student?")) {
      try {
        await axios.delete(`http://localhost:5000/api/students/${id}`);
        fetchStudents(); 
      } catch (err) {
        console.error(err);
      }
    }
  };

  // 2. අලුත් Function එක: Search කරන වචනයට ළමයාගේ විස්තර ගැලපෙනවද කියලා බලනවා
  const checkMatch = (student) => {
    if (searchQuery.trim() === '') return false; // Search එක හිස් නම් Highlight කරන්නේ නැහැ
    const query = searchQuery.toLowerCase();
    
    // ළමයාගේ තියෙන හැම දත්තයක්ම (ID, Name, Phone ආදී) එකින් එක අරන් බලනවා
    return Object.values(student).some((value) => {
      if (value === null || value === undefined) return false;
      return String(value).toLowerCase().includes(query);
    });
  };

  // ==========================================
  // අලුත් කොටස: දත්ත සාරාංශය ගණනය කිරීම
  // ==========================================
  
  // 1. මුළු ළමයි ගණන
  const totalStudents = students.length;

  // 2. Batch එක අනුව ළමයි ගණන වෙන් කිරීම
  const studentsPerBatch = students.reduce((acc, student) => {
    // ළමයාගේ Batch එක හිස් නම් 'Unknown' කියලා ගන්නවා
    const batchName = student.batch || 'Unknown'; 
    
    // කලින් ඒ Batch එකේ ළමයි හිටියා නම් ඒ ගාණට 1ක් එකතු කරනවා, නැත්නම් 1 කියලා පටන් ගන්නවා
    acc[batchName] = (acc[batchName] || 0) + 1;
    return acc;
  }, {});

  // 3. FOB, FOC, FOE සඳහා ළමයි ගණන වෙන් වෙන්ව ගැනීම
  const countFOB = students.filter(student => student.faculty && student.faculty.toUpperCase() === 'FOB').length;
  const countFOC = students.filter(student => student.faculty && student.faculty.toUpperCase() === 'FOC').length;
  const countFOE = students.filter(student => student.faculty && student.faculty.toUpperCase() === 'FOE').length;
  const countFOL = students.filter(student => student.faculty && student.faculty.toUpperCase() === 'FOL').length;
  const countFOM = students.filter(student => student.faculty && student.faculty.toUpperCase() === 'FOM').length;
  const countFOA = students.filter(student => student.faculty && student.faculty.toUpperCase() === 'FOA').length;

  
  return (
    <div className="container">
      <h1 className="title">Student Management System</h1>
      
      <div className="card">
        <h2 style={{marginTop: 0, color: '#3498db'}}>{editingId ? "Update Student Details" : "Add New Student"}</h2>

        <form className="form-container" onSubmit={handleSubmit}>
          <input type="text" name="name" placeholder="Student Name" value={studentData.name} onChange={handleChange} required />
          <input type="email" name="email" placeholder="Email Address" value={studentData.email} onChange={handleChange} required />
          <input type="date" name="birthday" placeholder="Birthday" value={studentData.birthday} onChange={handleChange} required />
          <input type="number" name="age" placeholder="Age" value={studentData.age} onChange={handleChange} required />
          <input type="text" name="course" placeholder="Enrolled Course" value={studentData.course} onChange={handleChange} required />
          <input type="text" name="faculty" placeholder="Faculty" value={studentData.faculty} onChange={handleChange} required />
          <input type="tel" name="phone" placeholder="Phone Number" value={studentData.phone} onChange={handleChange} required />
          <input type="text" name="batch" placeholder="Batch" value={studentData.batch} onChange={handleChange} required />
          <input type="date" name="start_date" placeholder="Start Date" value={studentData.start_date} onChange={handleChange} required />
          <input type="date" name="end_date" placeholder="End Date" value={studentData.end_date} onChange={handleChange} required />
          
          <button type="submit" className="add-btn">
            {editingId ? "Update Student" : "Add Student"}
          </button>
          
          {editingId && (
            <button type="button" onClick={handleCancelEdit} className="cancel-btn" style={{ marginTop: '10px' }}>
              Cancel Edit
            </button>
          )}
        </form>
      </div>

      {/* ==========================================
          අලුත් කොටස: Summary Dashboard එක
          ========================================== */}
      <div className="summary-dashboard">
        
        {/* මුළු ළමයි ගාණ පෙන්වන කොටුව */}
        <div className="summary-card total-card">
          <h3>Total Students</h3>
          <p className="summary-count">{totalStudents}</p>
        </div>

        {/* Batch එක අනුව ළමයි ගාණ පෙන්වන කොටු (Loop කරලා පෙන්වයි) */}
        {Object.entries(studentsPerBatch).map(([batch, count]) => (
          <div key={batch} className="summary-card batch-card">
            <h3>Batch: {batch}</h3>
            <p className="summary-count">{count}</p>
          </div>
        ))}
        
      </div>

      {/* දෙවෙනි පේළිය: ප්‍රධාන Faculties 3 (FOB, FOC, FOE) */}
        <div className="summary-dashboard">
          
          <div className="summary-card faculty-card">
            <h3 style={{ color: '#27ae60' }}>FOB (Business)</h3>
            <p className="summary-count" style={{ color: '#2ecc71' }}>{countFOB}</p>
          </div>

          <div className="summary-card faculty-card">
            <h3 style={{ color: '#27ae60' }}>FOC (Computing)</h3>
            <p className="summary-count" style={{ color: '#2ecc71' }}>{countFOC}</p>
          </div>

          <div className="summary-card faculty-card">
            <h3 style={{ color: '#27ae60' }}>FOE (Engineering)</h3>
            <p className="summary-count" style={{ color: '#2ecc71' }}>{countFOE}</p>
          </div>

          <div className="summary-card faculty-card">
            <h3 style={{ color: '#27ae60' }}>FOL (Law)</h3>
            <p className="summary-count" style={{ color: '#2ecc71' }}>{countFOL}</p>
          </div>

          <div className="summary-card faculty-card">
            <h3 style={{ color: '#27ae60' }}>FOM (Medicine)</h3>
            <p className="summary-count" style={{ color: '#2ecc71' }}>{countFOM}</p>
          </div>

          <div className="summary-card faculty-card">
            <h3 style={{ color: '#27ae60' }}>FOA (Liberal Arts)</h3>
            <p className="summary-count" style={{ color: '#2ecc71' }}>{countFOA}</p>
          </div>

        </div>

      {/* 3. Search Bar කොටස (Table එකට උඩින් දානවා) */}
      <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '15px' }}>
        <input 
          type="text" 
          className="search-input"
          placeholder="Search any details (ID, Name, Course...)" 
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      <div className="table-container">
        <table className="student-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Birthday</th>
              <th>Age</th>
              <th>Course</th>
              <th>Faculty</th>
              <th>Phone</th>
              <th>Batch</th>
              <th>Start Date</th>
              <th>End Date</th>
              <th>Action</th> 
            </tr>
          </thead>
          <tbody>
            {students.map((student) => (
              <tr key={student.id} className={checkMatch(student) ? 'highlight-row' : ''}>
                <td>{student.id}</td>
                <td>{student.name}</td>
                <td>{student.email}</td>
                <td>{student.birthday ? student.birthday.slice(0, 10) : ''}</td>
                <td>{student.age}</td>
                <td>{student.course}</td>
                <td>{student.faculty}</td>
                <td>{student.phone}</td>
                <td>{student.batch}</td>
                <td>{student.start_date ? student.start_date.slice(0, 10) : ''}</td>
                <td>{student.end_date ? student.end_date.slice(0, 10) : ''}</td>
                
                <td style={{ padding: '10px' }}>
                  <div style={{ display: 'flex', gap: '8px', border: 'none', background: 'transparent' }}>
                    <button onClick={() => handleEdit(student)} className="edit-btn">
                      Edit
                    </button>
                    <button onClick={() => handleDelete(student.id)} className="delete-btn">
                      Delete
                    </button>
                  </div>
                </td>

              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default App;