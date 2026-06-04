import TaskItem from './TaskItem';

function TaskList(props) {
  if (props.tasks.length === 0) {
    return (
      <p className="empty-text">
        Список задач пуст
      </p>
    );
  }

  return (
    <ul className="task-list">
      {props.tasks.map(function (task) {
        return (
          <TaskItem
            key={task.id}
            task={task}
            deleteTask={props.deleteTask}
          />
        );
      })}
    </ul>
  );
}

export default TaskList;