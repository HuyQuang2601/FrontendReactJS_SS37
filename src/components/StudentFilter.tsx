import React from 'react';

interface StudentFilterProps {
  searchTerm: string;
  gradeFilter: string;
  sortOrder: string;
  onSearchChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onGradeChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
  onSortChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
  onClear: () => void;
}

const StudentFilter: React.FC<StudentFilterProps> = ({
  searchTerm,
  gradeFilter,
  sortOrder,
  onSearchChange,
  onGradeChange,
  onSortChange,
  onClear,
}) => {
  return (
    <div className="flex mb-4 space-x-4">
      <input
        type="text"
        placeholder="Tìm theo tên"
        className="border p-2 rounded w-1/2"
        value={searchTerm}
        onChange={onSearchChange}
      />
      <select
        className="border p-2 rounded w-1/4"
        value={gradeFilter}
        onChange={onGradeChange}
      >
        <option>Tất cả</option>
        <option>10A1</option>
        <option>10A2</option>
        <option>11B1</option>
      </select>
      <select
        className="border p-2 rounded w-1/4"
        value={sortOrder}
        onChange={onSortChange}
      >
        <option>Name A → Z</option>
        <option>Name Z → A</option>
      </select>
      <button className="bg-blue-500 text-white px-4 py-2 rounded" onClick={onClear}>
        CLEAR
      </button>
    </div>
  );
};

export default StudentFilter;