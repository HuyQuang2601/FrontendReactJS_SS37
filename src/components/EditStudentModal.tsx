import { useState, useEffect } from 'react';

interface EditStudentModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (student: { name: string; age: number; grade: string }) => void;
  student: { id?: number; name: string; age: number; grade: string } | null;
  existingNames: string[];
}

function EditStudentModal({ isOpen, onClose, onSave, student }: EditStudentModalProps) {
  const [name, setName] = useState('');
  const [age, setAge] = useState('');
  const [grade, setGrade] = useState('');

  useEffect(() => {
    if (student) {
      setName(student.name);
      setAge(student.age.toString());
      setGrade(student.grade);
    }
  }, [student]);

  const handleSave = () => {
    const updatedStudent = { name, age: Number(age), grade };
    onSave(updatedStudent);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-gray-600 bg-opacity-50 flex items-center justify-center">
      <div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-lg">
        <h2 className="text-xl font-bold mb-4">Edit Student</h2>
        <div className="space-y-4">
          <input
            type="text"
            placeholder="Name"
            className="border p-2 rounded w-full"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <input
            type="number"
            placeholder="Age"
            className="border p-2 rounded w-full"
            value={age}
            onChange={(e) => setAge(e.target.value)}
          />
          <input
            type="text"
            placeholder="Grade"
            className="border p-2 rounded w-full"
            value={grade}
            onChange={(e) => setGrade(e.target.value)}
          />
        </div>
        <div className="flex justify-end mt-4 space-x-4">
          <button className="bg-blue-500 text-white px-4 py-2 rounded" onClick={onClose}>
            Cancel
          </button>
          <button className="bg-green-500 text-white px-4 py-2 rounded" onClick={handleSave}>
            Save
          </button>
        </div>
      </div>
    </div>
  );
}

export default EditStudentModal;