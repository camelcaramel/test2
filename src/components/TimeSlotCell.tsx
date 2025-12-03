import React from 'react';
import { useDroppable } from '@dnd-kit/core';
import type { CourseSection, TimeSlot } from '../types';
import { DraggableSection } from './DraggableSection';

interface TimeSlotCellProps {
    day: TimeSlot['day'];
    period: number;
    sections: CourseSection[];
}

export const TimeSlotCell: React.FC<TimeSlotCellProps> = ({ day, period, sections }) => {
    const { isOver, setNodeRef } = useDroppable({
        id: `${day}-${period}`,
        data: { day, period },
    });

    const style = {
        backgroundColor: isOver ? '#e0e7ff' : undefined, // Light indigo when hovering
    };

    return (
        <div
            ref={setNodeRef}
            style={style}
            className="border border-gray-200 p-2 min-h-[100px] flex flex-col transition-colors duration-200"
        >
            {sections.map((section) => (
                <DraggableSection key={section.id} section={section} />
            ))}
        </div>
    );
};
