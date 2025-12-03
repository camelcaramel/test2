import React from 'react';
import { useStudentStore } from '../store/useStudentStore';

export const ClassAllocationViewer: React.FC = () => {
    const { sections } = useStudentStore();

    if (sections.length === 0) {
        return (
            <div className="text-center p-8 text-gray-500">
                No classes allocated yet.
            </div>
        );
    }

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-6">
            {sections.map((section) => (
                <div key={section.id} className="bg-white shadow rounded-lg p-4 border border-gray-200">
                    <h3 className="text-lg font-bold text-gray-800 mb-2">
                        {section.subjectName} <span className="text-sm font-normal text-gray-500">({section.id})</span>
                    </h3>
                    <div className="text-sm text-gray-600 mb-2">
                        Students: {section.students.length}
                    </div>
                    <div className="max-h-40 overflow-y-auto border-t pt-2">
                        <ul className="list-disc list-inside text-xs text-gray-700">
                            {section.students.map((studentId) => (
                                <li key={studentId}>{studentId}</li>
                            ))}
                        </ul>
                    </div>
                </div>
            ))}
        </div>
    );
};
