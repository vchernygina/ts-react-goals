import TaskGoal from "./TaskGoal";
import { type TaskGoalType as CGoal } from "../App.tsx";
import InfoBox from "./Infobox.tsx";
import type { ReactNode } from "react";

type TaskGoalListProps = {
  goals: CGoal[];
  onDeleteGoal: (id: number) => void;
};

export default function TaskGoalList({
  goals,
  onDeleteGoal,
}: TaskGoalListProps) {
  if (goals.length === 0) {
    return <InfoBox mode="hint">You have no goals!</InfoBox>;
  }

  let warningBox: ReactNode;

  if (goals.length >= 4) {
    warningBox = (
      <InfoBox mode="warning">You are collection a lot of goals</InfoBox>
    );
  }

  return (
    <>
      {warningBox}
      <ul className="task-list">
        {goals.map((goalItem) => (
          <li key={goalItem.id}>
            <TaskGoal
              id={goalItem.id}
              title={goalItem.title}
              onDelete={onDeleteGoal}
            >
              <p>{goalItem.description}</p>
            </TaskGoal>
          </li>
        ))}
      </ul>
    </>
  );
}
