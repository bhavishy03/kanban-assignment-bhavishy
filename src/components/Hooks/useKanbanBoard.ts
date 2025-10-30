import { useState } from "react";
import { Column } from "../../stories/types/kanbanTypes";

export function useKanbanBoard(initial: Column[]) {
  const [columns, setColumns] = useState<Column[]>(initial);

  function moveTask(taskId: string, fromColId: string, toColId: string) {
    setColumns((prev) => {
      const newCols = prev.map((col) => ({ ...col, tasks: [...col.tasks] }));
      const from = newCols.find((c) => c.id === fromColId);
      const to = newCols.find((c) => c.id === toColId);
      if (!from || !to) return prev;

      const task = from.tasks.find((t) => t.id === taskId);
      if (!task) return prev;

      from.tasks = from.tasks.filter((t) => t.id !== taskId);
      to.tasks.push(task);

      return newCols;
    });
  }

  function reorderTask(colId: string, fromIndex: number, toIndex: number) {
    setColumns((prev) =>
      prev.map((col) => {
        if (col.id !== colId) return col;
        const updated = [...col.tasks];
        const [moved] = updated.splice(fromIndex, 1);
        updated.splice(toIndex, 0, moved);
        return { ...col, tasks: updated };
      })
    );
  }

  return { columns, moveTask, reorderTask };
}
