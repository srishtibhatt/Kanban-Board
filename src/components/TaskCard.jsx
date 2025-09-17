export default function TaskCard({ task, deleteTask }) {
  const handleDragStart = (e) => {
    e.dataTransfer.setData("text/plain", task.id);
    e.dataTransfer.effectAllowed = "move";
  };

  return (
    <article
      className="card"
      draggable
      onDragStart={handleDragStart}
      data-id={task.id}
    >
      <h3>{task.title}</h3>
      {task.description && <p>{task.description}</p>}
      <div className="meta">
        <span>{new Date(task.createdAt).toLocaleDateString()}</span>
        <button className="del" onClick={() => deleteTask(task.id)}>
          Delete
        </button>
      </div>
    </article>
  );
}
