import { KanbanBoard } from "./components/KanbanBoard/Board";
import type { Column } from "./types/kanbanTypes";


const sampleData: Column[] = [
  {
    id: "todo",
    title: "To Do",
    tasks: [
      {
        id: "task-1",
        title: "Design new landing page",
        priority: "high",
        assignee: "John Doe",
        tags: ["design", "ui"],
        dueDate: "2024-12-30",
      },
      {
        id: "task-2",
        title: "Setup CI/CD pipeline",
        priority: "medium",
        assignee: "Sarah Smith",
        tags: ["devops"],
        dueDate: "2024-12-28",
      },
    ],
  },
  {
    id: "in-progress",
    title: "In Progress",
    tasks: [],
  },
  {
    id: "done",
    title: "Done",
    tasks: [],
  },
];

function App() {
  return (
    <div className="p-5 bg-gray-100 min-h-screen">
      <h1 className="text-2xl font-bold mb-6">Kanban Board</h1>
       <KanbanBoard columns={sampleData} />
    </div>
  );
}

export default App;
