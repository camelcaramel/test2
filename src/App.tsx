
import { ExcelUploader } from './components/ExcelUploader';
import { StudentList } from './components/StudentList';
import { ClassAllocationViewer } from './components/ClassAllocationViewer';
import { TimeTableGrid } from './components/TimeTableGrid';
import { ExportButtons } from './components/ExportButtons';
import { useStudentStore } from './store/useStudentStore';
import { allocateClasses } from './utils/allocationService';
import type { Student } from './types';
import { useState } from 'react';

function App() {
  const { students, setStudents, setSections } = useStudentStore();
  const [activeTab, setActiveTab] = useState<'students' | 'classes' | 'timetable'>('students');

  const handleDataLoaded = (data: Student[]) => {
    setStudents(data);
    // Auto allocate classes when data is loaded
    const sections = allocateClasses(data);
    setSections(sections);
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-7xl mx-auto">
        <header className="mb-8">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                HCS-Scheduler
              </h1>
              <p className="text-gray-600 mt-2">
                High School Credit System Scheduler - Upload your course selection data to get started.
              </p>
            </div>
            {students.length > 0 && <ExportButtons />}
          </div>
        </header>

        <div className="bg-white rounded-lg shadow p-6 mb-6">
          <h2 className="text-xl font-semibold mb-4">Data Import</h2>
          <ExcelUploader onDataLoaded={handleDataLoaded} />
        </div>

        {students.length > 0 && (
          <div className="bg-white rounded-lg shadow p-6">
            <div className="border-b border-gray-200 mb-4">
              <nav className="-mb-px flex space-x-8">
                <button
                  onClick={() => setActiveTab('students')}
                  className={`whitespace-nowrap pb-4 px-1 border-b-2 font-medium text-sm ${activeTab === 'students'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                    }`}
                >
                  Student Data
                </button>
                <button
                  onClick={() => setActiveTab('classes')}
                  className={`whitespace-nowrap pb-4 px-1 border-b-2 font-medium text-sm ${activeTab === 'classes'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                    }`}
                >
                  Allocated Classes
                </button>
                <button
                  onClick={() => setActiveTab('timetable')}
                  className={`whitespace-nowrap pb-4 px-1 border-b-2 font-medium text-sm ${activeTab === 'timetable'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                    }`}
                >
                  Timetable
                </button>
              </nav>
            </div>

            {activeTab === 'students' && <StudentList />}
            {activeTab === 'classes' && <ClassAllocationViewer />}
            {activeTab === 'timetable' && <TimeTableGrid />}
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
