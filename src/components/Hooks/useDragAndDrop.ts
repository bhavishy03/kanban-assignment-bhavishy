import { useState } from "react";

export function useDragAndDrop() {
  const [draggingId, setDraggingId] = useState<string | null>(null);
  const [dragOverCol, setDragOverCol] = useState<string | null>(null);

  const handleDragStart = (id: string) => setDraggingId(id);
  const handleDragEnter = (colId: string) => setDragOverCol(colId);
  const handleDrop = (move: any, from: string) => {
    if (draggingId && dragOverCol && dragOverCol !== from) {
      move(draggingId, from, dragOverCol);
    }
    setDraggingId(null);
    setDragOverCol(null);
  };

  return {
    draggingId,
    dragOverCol,
    handleDragStart,
    handleDragEnter,
    handleDrop,
  };
}
