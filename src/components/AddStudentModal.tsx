import React, { useState } from 'react';

interface AddStudentModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAdd: (student: { name: string; age: number; grade: string }) => void;
  existingNames: string[];
}

function AddStudentModal({ isOpen, onClose, onAdd, existingNames }: AddStudentModalProps) {
  const [name, setName] = useState('');
  const [age, setAge] = useState('');
  const [grade, setGrade] = useState('');
  const [errors, setErrors] = useState<{ name?: boolean; age?: boolean; grade?: boolean }>({});

  const validate = () => {
    const newErrors: { name?: boolean; age?: boolean; grade?: boolean } = {};
    if (!name.trim()) newErrors.name = true;
    else if (existingNames.includes(name)) newErrors.name = true;
    if (!age || Number(age) <= 0) newErrors.age = true;
    if (!grade.trim()) newErrors.grade = true;
    return newErrors;
  };

  const handleAdd = () => {
    const validationErrors = validate();
    if (Object.keys(validationErrors).length === 0) {
      onAdd({ name: name.trim(), age: Number(age), grade: grade.trim() });
      setName('');
      setAge('');
      setGrade('');
      setErrors({});
      onClose();
    } else {
      setErrors(validationErrors);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-gray-600 bg-opacity-50 flex items-center justify-center">
      <div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-lg">
        <h2 className="text-xl font-bold mb-4">Add Student</h2>
        <div className="space-y-4">
          <input
            type="text"
            placeholder={errors.name ? 'Name Không được bỏ trống' : 'Name'}
            className={`border p-2 rounded w-full ${errors.name ? 'border-red-500' : 'border-gray-300'}`}
            value={name}
            style={{ color: name ? 'black' : (errors.name ? 'red' : 'black') }}
            onChange={(e) => setName(e.target.value)}
          />
          <input
            type="number"
            placeholder={errors.age ? 'Age Không được bỏ trống' : 'Age'}
            className={`border p-2 rounded w-full ${errors.age ? 'border-red-500' : 'border-gray-300'}`}
            value={age}
            style={{ color: age ? 'black' : (errors.age ? 'red' : 'black') }}
            onChange={(e) => setAge(e.target.value)}
          />
          <input
            type="text"
            placeholder={errors.grade ? 'Grade Không được bỏ trống' : 'Grade'}
            className={`border p-2 rounded w-full ${errors.grade ? 'border-red-500' : 'border-gray-300'}`}
            value={grade}
            style={{ color: grade ? 'black' : (errors.grade ? 'red' : 'black') }}
            onChange={(e) => setGrade(e.target.value)}
          />
        </div>
        <div className="flex justify-end mt-4 space-x-4">
          <button className="bg-red-500 text-white px-4 py-2 rounded" onClick={handleAdd}>
            ADD
          </button>
          <button className="bg-blue-500 text-white px-4 py-2 rounded" onClick={onClose}>
            CANCEL
          </button>
        </div>
      </div>
    </div>
  );
}

export default AddStudentModal