import type { CourseSection, TimeSlot } from '../types';

export type ConflictType = 'TEACHER' | 'ROOM' | 'STUDENT' | null;

export const checkConflict = (
    section: CourseSection,
    timeSlot: TimeSlot,
    allSections: CourseSection[]
): ConflictType => {
    // Filter sections that are in the same time slot
    const concurrentSections = allSections.filter((s) =>
        s.id !== section.id &&
        s.timeSlots.some((ts) => ts.day === timeSlot.day && ts.period === timeSlot.period)
    );

    for (const other of concurrentSections) {
        // 1. Teacher Conflict
        if (section.teacherId && other.teacherId && section.teacherId === other.teacherId) {
            return 'TEACHER';
        }

        // 2. Room Conflict
        if (section.roomId && other.roomId && section.roomId === other.roomId) {
            return 'ROOM';
        }

        // 3. Student Conflict (Intersection of student lists)
        const hasCommonStudents = section.students.some((studentId) =>
            other.students.includes(studentId)
        );
        if (hasCommonStudents) {
            return 'STUDENT';
        }
    }

    return null;
};
