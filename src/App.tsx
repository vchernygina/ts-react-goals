import { useState } from "react";

import TaskGoalList from "./components/TaskGoalList.tsx";
import goalsImg from "./assets/image01.jpg";
import Header from "./components/Header.tsx";
import NewGoal from "./components/NewGoal.tsx";

export type TaskGoalType = {
  title: string;
  description: string;
  id: number;
};

export default function App() {
  const [goal, setGoal] = useState<TaskGoalType[]>([]);
  function handleAddGoal(goal: string, summary: string) {
    setGoal((prevGoal) => {
      const newGoal: TaskGoalType = {
        id: Math.random(),
        title: goal,
        description: summary,
      };
      return [...prevGoal, newGoal];
    });
  }

  function handleDeleteGoal(id: number) {
    setGoal((prevGoal) => prevGoal.filter((goal) => goal.id !== id));
  }

  return (
    <main className="container">
      <Header image={{ src: goalsImg, alt: "A list of items" }}>
        <h2>Your tasks</h2>
      </Header>
      <NewGoal onAddGoal={handleAddGoal} />
      <TaskGoalList goals={goal} onDeleteGoal={handleDeleteGoal} />
    </main>
  );
}
