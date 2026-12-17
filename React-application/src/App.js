import { useState } from 'react';
import './App.css';

const startingTasks = [
  { id: 1, title: 'Inspect the component tree', completed: false },
  { id: 2, title: 'Trace state and props', completed: true },
  { id: 3, title: 'Verify the task interactions', completed: false },
];

function TaskSummary({ tasks }) {
  const completedCount = tasks.filter((task) => task.completed).length;
  const activeCount = tasks.length - completedCount;

  return (
    <section className="summary" aria-label="Task summary" aria-live="polite">
      <div>
        <strong>{activeCount}</strong>
        <span>{activeCount === 1 ? ' active task' : ' active tasks'}</span>
      </div>
      <div>
        <strong>{completedCount}</strong>
        <span> completed</span>
      </div>
    </section>
  );
}

function TaskItem({ task, onToggle }) {
  return (
    <li className={`task${task.completed ? ' task--completed' : ''}`}>
      <label className="task__label">
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => onToggle(task.id)}
          aria-label={`Mark ${task.title} complete`}
        />
        <span>{task.title}</span>
      </label>
      <span className="task__status">
        {task.completed ? 'Done' : 'In progress'}
      </span>
    </li>
  );
}

function TaskList({ tasks, onToggle }) {
  if (tasks.length === 0) {
    return <p className="empty-state">No tasks yet. Add one to get started.</p>;
  }

  return (
    <ul className="task-list" aria-label="Tasks">
      {tasks.map((task) => (
        <TaskItem key={task.id} task={task} onToggle={onToggle} />
      ))}
    </ul>
  );
}

function App() {
  const [tasks, setTasks] = useState(startingTasks);
  const [title, setTitle] = useState('');
  const [nextId, setNextId] = useState(4);
  const completedCount = tasks.filter((task) => task.completed).length;

  function handleAddTask(event) {
    event.preventDefault();
    const trimmedTitle = title.trim();
    if (!trimmedTitle) return;

    setTasks((currentTasks) => [
      ...currentTasks,
      { id: nextId, title: trimmedTitle, completed: false },
    ]);
    setNextId((currentId) => currentId + 1);
    setTitle('');
  }

  function handleToggleTask(taskId) {
    setTasks((currentTasks) =>
      currentTasks.map((task) =>
        task.id === taskId ? { ...task, completed: !task.completed } : task,
      ),
    );
  }

  function handleClearCompleted() {
    setTasks((currentTasks) => currentTasks.filter((task) => !task.completed));
  }

  return (
    <main className="app-shell">
      <header className="hero">
        <p className="eyebrow">React Developer Tools practice</p>
        <h1>Task tracker</h1>
        <p className="hero__copy">
          Follow state in <code>App</code> and props through the task components.
        </p>
      </header>

      <section className="panel" aria-labelledby="tasks-heading">
        <TaskSummary tasks={tasks} />

        <form className="task-form" onSubmit={handleAddTask}>
          <label className="visually-hidden" htmlFor="new-task">
            New task
          </label>
          <input
            id="new-task"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            placeholder="What needs to be done?"
          />
          <button type="submit" disabled={!title.trim()}>
            Add task
          </button>
        </form>

        <div className="list-heading">
          <h2 id="tasks-heading">Your tasks</h2>
          <button
            className="text-button"
            type="button"
            onClick={handleClearCompleted}
            disabled={completedCount === 0}
          >
            Clear completed
          </button>
        </div>

        <TaskList tasks={tasks} onToggle={handleToggleTask} />
      </section>

      <footer className="hint">
        <span className="hint__dot" aria-hidden="true" />
        Open the Components tab to inspect <code>App</code>,{' '}
        <code>TaskSummary</code>, <code>TaskList</code>, and <code>TaskItem</code>.
      </footer>
    </main>
  );
}

export default App;
