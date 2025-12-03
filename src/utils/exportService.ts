import * as XLSX from 'xlsx';
import type { Student, CourseSection } from '../types';

export const exportStudentSchedules = (students: Student[], sections: CourseSection[]) => {
    const data = students.map(student => {
        // Find sections for this student
        const studentSections = sections.filter(sec => sec.students.includes(student.id));

        // Format as a flat list of enrollments
        return studentSections.map(sec => ({
            '학번': student.id,
            '이름': student.name,
            '과목명': sec.subjectName,
            '분반': sec.id, // Or a more readable class name if available
            '담당교사': sec.teacherId || '',
            '강의실': sec.roomId || '',
            '시간': sec.timeSlots.map(ts => `${ts.day} ${ts.period}교시`).join(', ')
        }));
    }).flat();

    const ws = XLSX.utils.json_to_sheet(data);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, '학생별 시간표');
    XLSX.writeFile(wb, 'student_schedules.xlsx');
};

export const exportTeacherSchedules = (sections: CourseSection[]) => {
    // Group by teacher
    const teachers = Array.from(new Set(sections.map(s => s.teacherId).filter(Boolean)));

    const data = teachers.map(teacherId => {
        const teacherSections = sections.filter(s => s.teacherId === teacherId);
        return teacherSections.map(sec => ({
            '교사명': teacherId,
            '과목명': sec.subjectName,
            '분반': sec.id,
            '수강인원': sec.students.length,
            '강의실': sec.roomId || '',
            '시간': sec.timeSlots.map(ts => `${ts.day} ${ts.period}교시`).join(', ')
        }));
    }).flat();

    const ws = XLSX.utils.json_to_sheet(data);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, '교사별 시간표');
    XLSX.writeFile(wb, 'teacher_schedules.xlsx');
};

export const exportMasterSchedule = (sections: CourseSection[]) => {
    const data = sections.map(sec => ({
        '분반ID': sec.id,
        '과목명': sec.subjectName,
        '담당교사': sec.teacherId || '',
        '강의실': sec.roomId || '',
        '수강인원': sec.students.length,
        '시간': sec.timeSlots.map(ts => `${ts.day} ${ts.period}교시`).join(', ')
    }));

    const ws = XLSX.utils.json_to_sheet(data);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, '전체 시간표');
    XLSX.writeFile(wb, 'master_schedule.xlsx');
};
