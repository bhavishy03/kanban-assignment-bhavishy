import type { Meta, StoryObj } from "@storybook/react";
import { KanbanBoard } from "../components/KanbanBoard/Board";
import { type Column } from "../types/kanbanTypes";

const sampleData: Column[] = [
  {
    id: "todo",
    title: "To Do",
    tasks: [
      {
        id: "task-1",
        title: "Design new landing page",
        description: "Create mockups for the new marketing site",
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
    tasks: [
      {
        id: "task-3",
        title: "Develop Kanban component",
        description: "Implement drag and drop logic",
        priority: "low",
        assignee: "Mike Ross",
        tags: ["frontend"],
        dueDate: "2024-12-25",
      },
    ],
  },
  {
    id: "done",
    title: "Done",
    tasks: [
      {
        id: "task-4",
        title: "Wireframe dashboard",
        description: "Finish dashboard wireframe design",
        priority: "high",
        assignee: "Rachel Green",
        tags: ["design"],
        dueDate: "2024-12-20",
      },
    ],
  },
];

const meta: Meta<typeof KanbanBoard> = {
  component: KanbanBoard,
  title: "KanbanBoard",
};

export default meta;
type Story = StoryObj<typeof KanbanBoard>;

export const Default: Story = {
  args: {
    columns: sampleData,
  },
};
