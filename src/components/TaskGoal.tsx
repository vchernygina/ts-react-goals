import { type PropsWithChildren } from "react";

type TaskGoalProps = PropsWithChildren<{
  id: number;
  title: string;
  onDelete: (id: number) => void;
}>;

export default function TaskGoal({
  title,
  id,
  children,
  onDelete,
}: TaskGoalProps) {
  return (
    <article>
      <div>
        <h2>{title}</h2>
        {children}
      </div>
      <button onClick={() => onDelete(id)}>Button</button>
    </article>
  );
}
