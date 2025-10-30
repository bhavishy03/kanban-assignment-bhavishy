import React from "react";
import { KanbanColumn } from "./Column";
import type { Column, Task } from "../../types/kanbanTypes";

interface KanbanBoardProps {
  columns: Column[];
  onTaskClick?: (task: Task) => void; 
}

export const KanbanBoard: React.FC<KanbanBoardProps> = ({
  columns = [],
  onTaskClick,
}) => {
  const handleTaskClick = (taskId: string) => {
    const task = columns
      .flatMap((col) => col.tasks)
      .find((t) => t.id === taskId);

    if (task && onTaskClick) {
      onTaskClick(task);
    }
  };

  return (
    <div className="w-full h-screen overflow-x-auto bg-gray-50 p-6">
      <div className="flex gap-4 min-h-full">
        {columns.map((column) => (
          <KanbanColumn
            key={column.id}
            column={column}
            onTaskClick={handleTaskClick} 
          />
        ))}
      </div>
    </div>
  );
};
