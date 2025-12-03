import { create } from 'zustand';
import type { Student, CourseSection, TimeSlot } from '../types';

interface StudentStore {
    students: Student[];
    sections: CourseSection[];
    setStudents: (students: Student[]) => void;
    setSections: (sections: CourseSection[]) => void;
    updateSectionTimeSlot: (sectionId: string, timeSlots: TimeSlot[]) => void;
    clearStudents: () => void;
}

export const useStudentStore = create<StudentStore>((set) => ({
    students: [],
    sections: [],
    setStudents: (students) => set({ students }),
    setSections: (sections) => set({ sections }),
    updateSectionTimeSlot: (sectionId, timeSlots) =>
        set((state) => ({
            sections: state.sections.map((sec) =>
                sec.id === sectionId ? { ...sec, timeSlots } : sec
            ),
        })),
    clearStudents: () => set({ students: [], sections: [] }),
}));
