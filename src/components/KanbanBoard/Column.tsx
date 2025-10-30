import React from "react";
import type { Column, Task } from "../../types/kanbanTypes";
import { Card } from "./Card";

interface KanbanColumnProps {
  column: Column;
  onTaskClick?: (taskId: string) => void;
}

export const KanbanColumn: React.FC<KanbanColumnProps> = ({
  column,
  onTaskClick,
}) => {
  return (
    <div className="bg-white rounded-lg shadow p-4 w-80">
      <h2 className="font-semibold text-lg mb-4">{column.title}</h2>

      <div className="flex flex-col gap-3">
        {column.tasks.map((task: Task) => (
          <Card
            key={task.id}
            task={task}
            onClick={() => onTaskClick && onTaskClick(task.id)}
          />
        ))}
      </div>
    </div>
  );
};
