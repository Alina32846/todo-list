import { useState } from 'react';
import './App.css';

import TaskInput from './components/TaskInput';
import TaskList from './components/TaskList';

function App() {
  const [tasks, setTasks] = useState([]);
  const [text, setText] = useState('');

  function addTask(event) {
    event.preventDefault();

    if (text.trim() === '') {
      alert('Введите задачу');
      return;
    }

    const newTask = {
      id: Date.now(),
      title: text
    };

    setTasks([...tasks, newTask]);
    setText('');
  }

  function deleteTask(id) {
    const newTasks = tasks.filter(function (task) {
      return task.id !== id;
    });

    setTasks(newTasks);
  }

  return (
    <div className="app">
      <h1>Список дел</h1>

      <TaskInput
        text={text}
        setText={setText}
        addTask={addTask}
      />

      <TaskList
        tasks={tasks}
        deleteTask={deleteTask}
      />
    </div>
  );
}

export default App;