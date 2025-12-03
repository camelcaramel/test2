import React from 'react';
import { useDraggable } from '@dnd-kit/core';
import type { CourseSection } from '../types';

interface DraggableSectionProps {
    section: CourseSection;
}

export const DraggableSection: React.FC<DraggableSectionProps> = ({ section }) => {
    const { attributes, listeners, setNodeRef, transform } = useDraggable({
        id: section.id,
        data: { section },
    });

    const style = transform ? {
        transform: `translate3d(${transform.x}px, ${transform.y}px, 0)`,
    } : undefined;

    return (
        <div
            ref={setNodeRef}
            style={style}
            {...listeners}
            {...attributes}
            className="p-2 mb-1 text-xs text-white rounded shadow cursor-move hover:opacity-80"
        // Use a deterministic color based on subject name or random if not set
        // For now, default to a nice blue/purple if color is missing
        // In a real app, we'd have a color generator
        >
            <div className={`rounded p-2 ${section.color || 'bg-indigo-500'}`}>
                <div className="font-bold truncate">{section.subjectName}</div>
                <div className="text-[10px] truncate">
                    {section.teacherId || 'No Teacher'} | {section.students.length}명
                </div>
            </div>
        </div>
    );
};
