import React from 'react';
import { FaEdit, FaTrash } from 'react-icons/fa';
import type { Student } from '../types/student';

interface StudentCardProps {
  student: Student;
  onEdit: () => void;
  onDelete: () => void;
}

const StudentCard: React.FC<StudentCardProps> = ({ student, onEdit, onDelete }) => {
  return (
    <div className="bg-gray-50 p-4 rounded flex justify-between items-center">
      <div>
        <h3 className="font-semibold">{student.name}</h3>
        <p className="text-gray-600">Age: {student.age} • Grade: {student.grade}</p>
      </div>
      <div className="flex space-x-2">
        <button className="text-gray-500 hover:text-gray-700" onClick={onEdit}>
          <FaEdit />
        </button>
        <button className="text-gray-500 hover:text-gray-700" onClick={onDelete}>
          <FaTrash />
        </button>
      </div>
    </div>
  );
};

export default StudentCard;