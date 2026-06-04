function TaskInput(props) {
  return (
    <form className="task-form" onSubmit={props.addTask}>
      <input
        type="text"
        placeholder="Введите задачу"
        value={props.text}
        onChange={function (event) {
          props.setText(event.target.value);
        }}
      />

      <button type="submit">
        Добавить
      </button>
    </form>
  );
}

export default TaskInput;