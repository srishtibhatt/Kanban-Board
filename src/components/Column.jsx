import TaskCard from "./TaskCard";

export default function Column({ status, title, tasks, moveTask, deleteTask }) {
  const handleDrop = (e) => {
    e.preventDefault();
    const id = e.dataTransfer.getData("text/plain");
    if (id) moveTask(id, status);
  };

  return (
    <section
      className="column"
      data-status={status}
      onDragOver={(e) => e.preventDefault()}
      onDrop={handleDrop}
    >
      <div className="column-header">
        <h2>{title}</h2>
        <span className="count">{tasks.length}</span>
      </div>
      <div className="task-list">
        {tasks.map((t) => (
          <TaskCard key={t.id} task={t} deleteTask={deleteTask} />
        ))}
      </div>
    </section>
  );
}
