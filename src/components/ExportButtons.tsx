import React from 'react';
import { Download } from 'lucide-react';
import { useStudentStore } from '../store/useStudentStore';
import { exportStudentSchedules, exportTeacherSchedules, exportMasterSchedule } from '../utils/exportService';

export const ExportButtons: React.FC = () => {
    const { students, sections } = useStudentStore();

    return (
        <div className="flex gap-2">
            <button
                onClick={() => exportStudentSchedules(students, sections)}
                className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 transition-colors"
            >
                <Download size={16} />
                학생 시간표
            </button>
            <button
                onClick={() => exportTeacherSchedules(sections)}
                className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors"
            >
                <Download size={16} />
                교사 시간표
            </button>
            <button
                onClick={() => exportMasterSchedule(sections)}
                className="flex items-center gap-2 px-4 py-2 bg-purple-600 text-white rounded hover:bg-purple-700 transition-colors"
            >
                <Download size={16} />
                전체 시간표
            </button>
        </div>
    );
};
