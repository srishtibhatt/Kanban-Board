import Column from "./Column";

const columns = [
  { key: "todo", title: "To Do" },
  { key: "inprogress", title: "In Progress" },
  { key: "done", title: "Done" },
];

export default function Board({ tasks, moveTask, deleteTask }) {
  return (
    <section className="board">
      {columns.map((col) => (
        <Column
          key={col.key}
          status={col.key}
          title={col.title}
          tasks={tasks.filter((t) => t.status === col.key)}
          moveTask={moveTask}
          deleteTask={deleteTask}
        />
      ))}
    </section>
  );
}
