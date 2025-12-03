export interface ExcelRawRow {
    순번: number;
    반: number;
    번호: number;
    이름: string;
    [subjectName: string]: string | number; // 'O' or other values
}

export interface Student {
    id: string; // classNum-studentNum (e.g., "1-1")
    name: string;
    classNum: number;
    studentNum: number;
    choices: string[]; // List of selected subjects
}

export interface TimeSlot {
    day: 'MON' | 'TUE' | 'WED' | 'THU' | 'FRI';
    period: number; // 1-7
}

export interface CourseSection {
    id: string;
    subjectName: string;
    teacherId?: string;
    roomId?: string;
    students: string[]; // List of Student IDs
    timeSlots: TimeSlot[];
    color?: string; // For UI visualization
}
