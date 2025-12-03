import type { Student, CourseSection } from '../types';

interface AllocationOptions {
    maxStudentsPerClass: number;
}

export const allocateClasses = (students: Student[], options: AllocationOptions = { maxStudentsPerClass: 25 }): CourseSection[] => {
    const sections: CourseSection[] = [];

    // 1. Group students by subject
    const subjectGroups: Record<string, Student[]> = {};

    students.forEach(student => {
        student.choices.forEach(subject => {
            if (!subjectGroups[subject]) {
                subjectGroups[subject] = [];
            }
            subjectGroups[subject].push(student);
        });
    });

    // 2. Create sections for each subject
    Object.entries(subjectGroups).forEach(([subjectName, subjectStudents]) => {
        const totalStudents = subjectStudents.length;
        const numSections = Math.ceil(totalStudents / options.maxStudentsPerClass);

        // Create sections
        const subjectSections: CourseSection[] = Array.from({ length: numSections }, (_, i) => ({
            id: `${subjectName}-${i + 1}`,
            subjectName,
            students: [],
            timeSlots: []
        }));

        // 3. Distribute students (Optimized Load Balancing)
        // Instead of simple Round Robin, we can shuffle students first to avoid bias
        // or sort by some criteria if needed. For now, we'll stick to Round Robin
        // but ensure we fill classes evenly.

        // Simple Round Robin ensures even distribution:
        // Section 0: Student 0, Student N, Student 2N...
        // Section 1: Student 1, Student N+1...

        // If we had gender info, we would separate lists by gender and round-robin each list.
        // Since we don't have explicit gender in the interface yet (it's just 'name'), 
        // we will assume random distribution is sufficient for now.

        // Let's shuffle the students to randomize any input bias (e.g. sorted by name or ID)
        const shuffledStudents = [...subjectStudents].sort(() => Math.random() - 0.5);

        shuffledStudents.forEach((student, index) => {
            const sectionIndex = index % numSections;
            subjectSections[sectionIndex].students.push(student.id);
        });

        sections.push(...subjectSections);
    });

    return sections;
};
