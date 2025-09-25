import React, { useState, useEffect } from 'react';
import StudentCard from './StudentCard';
import StudentFilter from './StudentFilter';
import AddStudentModal from './AddStudentModal';
import EditStudentModal from './EditStudentModal';

interface Student {
  id: number;
  name: string;
  age: number;
  grade: string;
}

function StudentManager() {
  const [students, setStudents] = useState<Student[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [gradeFilter, setGradeFilter] = useState('Tất cả'); 
  const [sortOrder, setSortOrder] = useState('Name A → Z'); 
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true); 
  const [isEditModalOpen, setIsEditModalOpen] = useState(false); 
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null); 

  const fetchStudents = async () => {
    setIsLoading(true); 
    try {
      const response = await fetch('http://localhost:8080/students');
      const data = await response.json();
      setStudents(data); 
    } catch (error) {
      console.error('Error fetching students:', error);
    } finally {
      setIsLoading(false); 
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  const handleClear = () => {
    setSearchTerm('');
    setGradeFilter('Tất cả');
    setSortOrder('Name A → Z');
  };

  const handleAddStudent = async (newStudent: { name: string; age: number; grade: string }) => {
    const maxId = students.length > 0 ? Math.max(...students.map(s => s.id)) : 0;
    const studentWithId = { ...newStudent, id: maxId + 1 };
    await fetch('http://localhost:8080/students', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(studentWithId),
    });
    fetchStudents(); 
  };

  const handleDelete = async (student: Student) => {
    if (window.confirm(`Bạn có chắc muốn xóa sinh viên ${student.name}?`)) {
      await fetch(`http://localhost:8080/students/${student.id}`, {
        method: 'DELETE',
      });
      alert(`Đã xóa sinh viên ${student.name} thành công!`);
      fetchStudents();
    }
  };

  const handleEdit = (student: Student) => {
    setSelectedStudent(student);
    setIsEditModalOpen(true);
  };

  const handleSaveEdit = async (updatedStudent: { name: string; age: number; grade: string }) => {
    if (!updatedStudent.name.trim()) {
      alert('Tên sinh viên không được phép để trống!');
      return;
    }
    if (students.some(s => s.name === updatedStudent.name && s.id !== selectedStudent?.id)) {
      alert('Tên sinh viên không được phép trùng!');
      return;
    }
    if (!updatedStudent.age || updatedStudent.age <= 0) {
      alert('Tuổi sinh viên không được nhỏ hơn 0 và không được bỏ trống!');
      return;
    }
    if (!updatedStudent.grade.trim()) {
      alert('Tên lớp học không được để trống!');
      return;
    }

    await fetch(`http://localhost:8080/students/${selectedStudent?.id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updatedStudent),
    });
    alert(`Cập nhật sinh viên ${updatedStudent.name} thành công!`);
    setIsEditModalOpen(false);
    setSelectedStudent(null);
    fetchStudents(); 
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-2xl">
      <div className="flex items-center mb-6">
        <img
          src="https://img.icons8.com/ios-filled/50/000000/graduation-cap.png"
          alt="Graduation Cap"
          className="w-8 h-8 mr-2"
        />
        <h1 className="text-2xl font-bold">Student Manager</h1>
      </div>

      <button className="bg-blue-500 text-white px-4 py-2 rounded mb-4" onClick={() => setIsModalOpen(true)}>
        ADD STUDENT
      </button>

      <StudentFilter
        searchTerm={searchTerm}
        gradeFilter={gradeFilter}
        sortOrder={sortOrder}
        onSearchChange={(e) => setSearchTerm(e.target.value)}
        onGradeChange={(e) => setGradeFilter(e.target.value)}
        onSortChange={(e) => setSortOrder(e.target.value)}
        onClear={handleClear}
      />

      {isLoading ? (
        <div className="flex justify-center items-center h-32">
          <div className="animate-spin rounded-full h-12 w-12 border-t-4 border-b-4 border-blue-500"></div>
          <p className="ml-4 text-lg">Loading...</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-4">
          {students.map(student => (
            <StudentCard
              key={student.id}
              student={student}
              onEdit={() => handleEdit(student)}
              onDelete={() => handleDelete(student)}
            />
          ))}
        </div>
      )}

      <AddStudentModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onAdd={handleAddStudent}
        existingNames={students.map(s => s.name)}
      />

      <EditStudentModal
        isOpen={isEditModalOpen}
        onClose={() => { setIsEditModalOpen(false); setSelectedStudent(null); }}
        onSave={handleSaveEdit}
        student={selectedStudent}
        existingNames={students.filter(s => s.id !== selectedStudent?.id).map(s => s.name)}
      />
    </div>
  );
}

export default StudentManager;  