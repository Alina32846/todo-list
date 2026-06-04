function TaskItem(props) {
  return (
    <li className="task-item">
      <span>{props.task.title}</span>

      <button
        type="button"
        onClick={function () {
          props.deleteTask(props.task.id);
        }}
      >
        Удалить
      </button>
    </li>
  );
}

export default TaskItem;