import React, { useState } from 'react';
import { DndContext, DragOverlay, useSensor, useSensors, PointerSensor } from '@dnd-kit/core';
import type { DragEndEvent, DragStartEvent } from '@dnd-kit/core';
import { useStudentStore } from '../store/useStudentStore';
import { TimeSlotCell } from './TimeSlotCell';
import type { CourseSection, TimeSlot } from '../types';
import { DraggableSection } from './DraggableSection';
import { checkConflict } from '../utils/schedulerUtils';

const DAYS: TimeSlot['day'][] = ['MON', 'TUE', 'WED', 'THU', 'FRI'];
const PERIODS = [1, 2, 3, 4, 5, 6, 7];

export const TimeTableGrid: React.FC = () => {
    const { sections, updateSectionTimeSlot } = useStudentStore();
    const [activeSection, setActiveSection] = useState<CourseSection | null>(null);

    const sensors = useSensors(
        useSensor(PointerSensor, {
            activationConstraint: {
                distance: 8,
            },
        })
    );

    const handleDragStart = (event: DragStartEvent) => {
        const { active } = event;
        setActiveSection(active.data.current?.section || null);
    };

    const handleDragEnd = (event: DragEndEvent) => {
        const { active, over } = event;

        if (over) {
            const { day, period } = over.data.current as { day: TimeSlot['day']; period: number };
            const section = active.data.current?.section as CourseSection;

            if (section) {
                // Check for conflicts before updating
                const newTimeSlot: TimeSlot = { day, period };
                // Temporarily remove the old slot for this section to check conflict correctly
                // In a real app, we might handle multi-slot sections differently
                // For now, assume a section takes one slot or we are moving one instance

                // Simple logic: Add this slot to the section's timeSlots
                // Note: This logic assumes we are MOVING, so we might want to replace the old slot
                // But since we don't know WHICH old slot we dragged from (if multiple), 
                // we'll simplify: A section can be in multiple slots.
                // If we drag from the "Unassigned" area, we add.
                // If we drag from a Grid Cell, we move.

                // For this MVP, let's assume we are just ADDING/MOVING to a single slot for simplicity
                // or we need to know the source.

                // Let's just update the section to have THIS slot.
                // If we want to support multiple slots, we need a more complex UI.
                // Based on requirements "TimeSlot Data Structure", a section has `timeSlots: TimeSlot[]`.

                // Let's check if there is a conflict
                const conflict = checkConflict(section, newTimeSlot, sections);

                if (conflict) {
                    alert(`Conflict detected: ${conflict}`);
                    // Optional: prevent move
                    // return; 
                }

                // For now, let's just REPLACE all slots with this new one (Single slot mode for MVP)
                // Or append if we want multiple. Let's start with Single Slot for simplicity of testing.
                updateSectionTimeSlot(section.id, [newTimeSlot]);
            }
        }

        setActiveSection(null);
    };

    return (
        <DndContext sensors={sensors} onDragStart={handleDragStart} onDragEnd={handleDragEnd}>
            <div className="grid grid-cols-6 gap-0 border border-gray-300">
                {/* Header Row */}
                <div className="p-2 font-bold bg-gray-100 border-b border-r border-gray-300 text-center">Period / Day</div>
                {DAYS.map((day) => (
                    <div key={day} className="p-2 font-bold bg-gray-100 border-b border-gray-300 text-center">
                        {day}
                    </div>
                ))}

                {/* Grid Rows */}
                {PERIODS.map((period) => (
                    <React.Fragment key={period}>
                        <div className="p-2 font-bold bg-gray-50 border-r border-b border-gray-300 flex items-center justify-center">
                            {period}교시
                        </div>
                        {DAYS.map((day) => {
                            // Find sections for this slot
                            const slotSections = sections.filter((sec) =>
                                sec.timeSlots.some((ts) => ts.day === day && ts.period === period)
                            );

                            return (
                                <TimeSlotCell
                                    key={`${day}-${period}`}
                                    day={day}
                                    period={period}
                                    sections={slotSections}
                                />
                            );
                        })}
                    </React.Fragment>
                ))}
            </div>

            {/* Unassigned Sections Area (Optional, for dragging new items) */}
            <div className="mt-8 p-4 border border-dashed border-gray-400 rounded">
                <h3 className="font-bold mb-2">Unassigned Sections</h3>
                <div className="flex flex-wrap gap-2">
                    {sections.filter(s => s.timeSlots.length === 0).map(section => (
                        <DraggableSection key={section.id} section={section} />
                    ))}
                </div>
            </div>

            <DragOverlay>
                {activeSection ? (
                    <div className="opacity-80">
                        <div className={`rounded p-2 ${activeSection.color || 'bg-indigo-500'} text-white w-32`}>
                            <div className="font-bold truncate">{activeSection.subjectName}</div>
                        </div>
                    </div>
                ) : null}
            </DragOverlay>
        </DndContext>
    );
};
