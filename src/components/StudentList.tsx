import React from 'react';
import { useStudentStore } from '../store/useStudentStore';

export const StudentList: React.FC = () => {
    const { students } = useStudentStore();

    if (students.length === 0) {
        return (
            <div className="text-center p-8 text-gray-500">
                No data loaded. Please upload an Excel file.
            </div>
        );
    }



    return (
        <div className="overflow-x-auto shadow-md sm:rounded-lg mt-6">
            <table className="w-full text-sm text-left text-gray-500">
                <thead className="text-xs text-gray-700 uppercase bg-gray-50">
                    <tr>
                        <th scope="col" className="px-6 py-3">Class</th>
                        <th scope="col" className="px-6 py-3">Number</th>
                        <th scope="col" className="px-6 py-3">Name</th>
                        <th scope="col" className="px-6 py-3">Selected Subjects</th>
                    </tr>
                </thead>
                <tbody>
                    {students.map((student) => (
                        <tr key={student.id} className="bg-white border-b hover:bg-gray-50">
                            <td className="px-6 py-4">{student.classNum}</td>
                            <td className="px-6 py-4">{student.studentNum}</td>
                            <td className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap">
                                {student.name}
                            </td>
                            <td className="px-6 py-4">
                                <div className="flex flex-wrap gap-1">
                                    {student.choices.map((choice) => (
                                        <span key={choice} className="bg-blue-100 text-blue-800 text-xs font-medium px-2.5 py-0.5 rounded">
                                            {choice}
                                        </span>
                                    ))}
                                </div>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
            <div className="p-4 text-sm text-gray-700 bg-gray-50 border-t">
                Total Students: {students.length}
            </div>
        </div>
    );
};
