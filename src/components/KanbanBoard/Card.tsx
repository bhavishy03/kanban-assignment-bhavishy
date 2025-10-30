import React from "react";
import type { Task } from "../../types/kanbanTypes";
import { getInitials } from "../../utils/getInitials";
import { isOverdue } from "../../utils/isOverdue";

interface CardProps {
  task: Task;
  onClick?: () => void;
}

export const Card: React.FC<CardProps> = ({ task, onClick }) => {  
  const priorityColors = {
    low: "bg-green-100 text-green-800",
    medium: "bg-yellow-100 text-yellow-800",
    high: "bg-red-100 text-red-800",
  };

  return (
    <div
      onClick={onClick}
      className="bg-white shadow p-4 rounded-lg cursor-pointer hover:shadow-md transition"
    >
      <div className="flex justify-between items-center">
        <h3 className="font-semibold text-gray-800">{task.title}</h3>
        <span
          className={`text-xs px-2 py-1 rounded-full ${priorityColors[task.priority]}`}
        >
          {task.priority}
        </span>
      </div>

      {task.description && (
        <p className="text-sm text-gray-600 mt-1">{task.description}</p>
      )}

      <div className="flex justify-between items-center mt-3 text-xs text-gray-500">
        <span>{getInitials(task.assignee)}</span>
        <span>{isOverdue(task.dueDate) ? "⚠️ Overdue" : task.dueDate}</span>
      </div>
    </div>
  );
};
