'use client';

import { useEffect, useState } from 'react';
import {
  getTasks,
  createTask,
  updateTask,
  deleteTask,
} from '../../lib/api';

type Task = {
  id: string;
  title: string;
  description?: string;
  status: string;
  priority: string;
};

export default function Dashboard() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);

  // Create task
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState('MEDIUM');
  const [creating, setCreating] = useState(false);

  // Edit task
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editTitle, setEditTitle] = useState('');
  const [editDescription, setEditDescription] = useState('');
  const [editPriority, setEditPriority] = useState('MEDIUM');
  const [editStatus, setEditStatus] = useState('TODO');
  const [saving, setSaving] = useState(false);

  // Filters
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [priorityFilter, setPriorityFilter] = useState('ALL');

  // Theme
  const [darkMode, setDarkMode] = useState(false);

  // Load tasks
  const loadTasks = async () => {
    try {
      const userId = localStorage.getItem('userId');

      if (!userId) {
        window.location.href = '/';
        return;
      }

      const data = await getTasks(userId);
      setTasks(data);
    } catch (error) {
      console.error('Failed to load tasks:', error);
    } finally {
      setLoading(false);
    }
  };

  // Load saved theme and tasks
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');

    if (savedTheme === 'dark') {
      setDarkMode(true);
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }

    loadTasks();
  }, []);

  // Toggle theme
  const toggleTheme = () => {
    const newDarkMode = !darkMode;

    setDarkMode(newDarkMode);

    if (newDarkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  };

  // Filter tasks
  const filteredTasks = tasks.filter((task) => {
    const searchText = search.toLowerCase().trim();

    const matchesSearch =
      task.title.toLowerCase().includes(searchText) ||
      (task.description || '').toLowerCase().includes(searchText);

    const matchesStatus =
      statusFilter === 'ALL' || task.status === statusFilter;

    const matchesPriority =
      priorityFilter === 'ALL' || task.priority === priorityFilter;

    return matchesSearch && matchesStatus && matchesPriority;
  });

  // Create task
  const handleCreateTask = async (
    e: React.FormEvent<HTMLFormElement>,
  ) => {
    e.preventDefault();

    if (!title.trim()) {
      alert('Please enter a task title');
      return;
    }

    try {
      setCreating(true);

      const userId = localStorage.getItem('userId');

      if (!userId) {
        alert('User not found');
        return;
      }

      await createTask({
        title: title.trim(),
        description: description.trim(),
        priority,
        userId,
      });

      setTitle('');
      setDescription('');
      setPriority('MEDIUM');

      await loadTasks();
    } catch (error) {
      console.error('Failed to create task:', error);
      alert('Failed to create task');
    } finally {
      setCreating(false);
    }
  };

  // Start editing
  const startEditing = (task: Task) => {
    setEditingId(task.id);
    setEditTitle(task.title);
    setEditDescription(task.description || '');
    setEditPriority(task.priority);
    setEditStatus(task.status);
  };

  // Cancel editing
  const cancelEditing = () => {
    setEditingId(null);
    setEditTitle('');
    setEditDescription('');
    setEditPriority('MEDIUM');
    setEditStatus('TODO');
  };

  // Save edited task
  const handleSaveEdit = async (id: string) => {
    if (!editTitle.trim()) {
      alert('Task title cannot be empty');
      return;
    }

    try {
      setSaving(true);

      await updateTask(id, {
        title: editTitle.trim(),
        description: editDescription.trim(),
        priority: editPriority,
        status: editStatus,
      });

      cancelEditing();
      await loadTasks();
    } catch (error) {
      console.error('Failed to update task:', error);
      alert('Failed to update task');
    } finally {
      setSaving(false);
    }
  };

  // Complete task
  const handleComplete = async (id: string) => {
    try {
      await updateTask(id, {
        status: 'COMPLETED',
      });

      await loadTasks();
    } catch (error) {
      console.error('Failed to complete task:', error);
      alert('Failed to complete task');
    }
  };

  // Delete task
  const handleDelete = async (id: string) => {
    const confirmed = window.confirm(
      'Are you sure you want to delete this task?',
    );

    if (!confirmed) {
      return;
    }

    try {
      await deleteTask(id);
      await loadTasks();
    } catch (error) {
      console.error('Failed to delete task:', error);
      alert('Failed to delete task');
    }
  };

  return (
    <main
      style={{
        maxWidth: '1100px',
        margin: '0 auto',
        padding: '40px 20px',
        color: 'var(--foreground)',
      }}
    >
      {/* THEME BUTTON */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'flex-end',
          marginBottom: '20px',
        }}
      >
        <button
          type="button"
          onClick={toggleTheme}
          style={{
            padding: '10px 16px',
            borderRadius: '8px',
            border: '1px solid var(--border)',
            background: 'var(--card)',
            color: 'var(--foreground)',
            cursor: 'pointer',
          }}
        >
          {darkMode ? '☀️ Light Mode' : '🌙 Dark Mode'}
        </button>
      </div>

      {/* HEADER */}
      <div
        style={{
          marginBottom: '30px',
        }}
      >
        <h1
          style={{
            marginBottom: '8px',
          }}
        >
          My Tasks
        </h1>

        <p
          style={{
            color: 'var(--muted)',
            margin: 0,
          }}
        >
          Manage your tasks in one place.
        </p>
      </div>

      {/* CREATE TASK */}
      <section
        style={{
          background: 'var(--card)',
          border: '1px solid var(--border)',
          padding: '25px',
          borderRadius: '12px',
          marginBottom: '35px',
          boxShadow: '0 2px 10px rgba(0,0,0,0.08)',
        }}
      >
        <h2
          style={{
            marginTop: 0,
            marginBottom: '20px',
          }}
        >
          Create Task
        </h2>

        <form onSubmit={handleCreateTask}>
          <div
            style={{
              marginBottom: '15px',
            }}
          >
            <label
              style={{
                display: 'block',
                marginBottom: '6px',
              }}
            >
              Title
            </label>

            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Enter task title"
              style={{
                width: '100%',
                boxSizing: 'border-box',
                padding: '12px',
                border: '1px solid var(--border)',
                borderRadius: '6px',
                background: 'var(--background)',
                color: 'var(--foreground)',
              }}
            />
          </div>

          <div
            style={{
              marginBottom: '15px',
            }}
          >
            <label
              style={{
                display: 'block',
                marginBottom: '6px',
              }}
            >
              Description
            </label>

            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Enter task description"
              rows={4}
              style={{
                width: '100%',
                boxSizing: 'border-box',
                padding: '12px',
                border: '1px solid var(--border)',
                borderRadius: '6px',
                resize: 'vertical',
                background: 'var(--background)',
                color: 'var(--foreground)',
              }}
            />
          </div>

          <div
            style={{
              marginBottom: '20px',
            }}
          >
            <label
              style={{
                display: 'block',
                marginBottom: '6px',
              }}
            >
              Priority
            </label>

            <select
              value={priority}
              onChange={(e) => setPriority(e.target.value)}
              style={{
                padding: '10px',
                border: '1px solid var(--border)',
                borderRadius: '6px',
                background: 'var(--background)',
                color: 'var(--foreground)',
              }}
            >
              <option value="LOW">Low</option>
              <option value="MEDIUM">Medium</option>
              <option value="HIGH">High</option>
            </select>
          </div>

          <button
            type="submit"
            disabled={creating}
            style={{
              background: '#000',
              color: '#fff',
              padding: '12px 22px',
              border: 'none',
              borderRadius: '6px',
              cursor: creating ? 'not-allowed' : 'pointer',
              opacity: creating ? 0.7 : 1,
            }}
          >
            {creating ? 'Creating...' : 'Create Task'}
          </button>
        </form>
      </section>

      {/* TASK SECTION */}
      <section>
        {/* TASK HEADER */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '15px',
            flexWrap: 'wrap',
            marginBottom: '15px',
          }}
        >
          <h2
            style={{
              margin: 0,
            }}
          >
            Tasks
          </h2>

          <span
            style={{
              color: 'var(--muted)',
            }}
          >
            {filteredTasks.length}{' '}
            {filteredTasks.length === 1 ? 'task' : 'tasks'}
          </span>
        </div>

        {/* SEARCH + FILTERS */}
        <div
          style={{
            display: 'flex',
            gap: '10px',
            marginBottom: '25px',
            flexWrap: 'wrap',
          }}
        >
          <input
            type="text"
            placeholder="🔍 Search tasks..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{
              flex: 1,
              minWidth: '220px',
              padding: '11px 14px',
              border: '1px solid var(--border)',
              borderRadius: '6px',
              background: 'var(--card)',
              color: 'var(--foreground)',
            }}
          />

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            style={{
              padding: '10px',
              border: '1px solid var(--border)',
              borderRadius: '6px',
              background: 'var(--card)',
              color: 'var(--foreground)',
            }}
          >
            <option value="ALL">All Status</option>
            <option value="TODO">Todo</option>
            <option value="IN_PROGRESS">In Progress</option>
            <option value="COMPLETED">Completed</option>
          </select>

          <select
            value={priorityFilter}
            onChange={(e) => setPriorityFilter(e.target.value)}
            style={{
              padding: '10px',
              border: '1px solid var(--border)',
              borderRadius: '6px',
              background: 'var(--card)',
              color: 'var(--foreground)',
            }}
          >
            <option value="ALL">All Priority</option>
            <option value="LOW">Low</option>
            <option value="MEDIUM">Medium</option>
            <option value="HIGH">High</option>
          </select>

          <button
            type="button"
            onClick={() => {
              setSearch('');
              setStatusFilter('ALL');
              setPriorityFilter('ALL');
            }}
            style={{
              padding: '10px 15px',
              border: '1px solid var(--border)',
              background: 'var(--card)',
              color: 'var(--foreground)',
              borderRadius: '6px',
              cursor: 'pointer',
            }}
          >
            Clear
          </button>
        </div>

        {/* LOADING */}
        {loading && <p>Loading tasks...</p>}

        {/* NO TASKS */}
        {!loading && tasks.length === 0 && (
          <p
            style={{
              color: 'var(--muted)',
            }}
          >
            No tasks yet. Create your first task above.
          </p>
        )}

        {/* NO FILTER RESULTS */}
        {!loading &&
          tasks.length > 0 &&
          filteredTasks.length === 0 && (
            <p
              style={{
                color: 'var(--muted)',
              }}
            >
              No tasks match your current filters.
            </p>
          )}

        {/* TASK LIST */}
        {!loading &&
          filteredTasks.map((task) => (
            <div
              key={task.id}
              style={{
                background: 'var(--card)',
                border: '1px solid var(--border)',
                padding: '22px',
                borderRadius: '12px',
                marginBottom: '15px',
                boxShadow: '0 2px 10px rgba(0,0,0,0.08)',
              }}
            >
              {editingId === task.id ? (
                /* EDIT MODE */
                <div>
                  <h3
                    style={{
                      marginTop: 0,
                    }}
                  >
                    Edit Task
                  </h3>

                  <input
                    type="text"
                    value={editTitle}
                    onChange={(e) => setEditTitle(e.target.value)}
                    placeholder="Task title"
                    style={{
                      width: '100%',
                      boxSizing: 'border-box',
                      padding: '12px',
                      marginBottom: '12px',
                      border: '1px solid var(--border)',
                      borderRadius: '6px',
                      background: 'var(--background)',
                      color: 'var(--foreground)',
                    }}
                  />

                  <textarea
                    value={editDescription}
                    onChange={(e) =>
                      setEditDescription(e.target.value)
                    }
                    placeholder="Task description"
                    rows={4}
                    style={{
                      width: '100%',
                      boxSizing: 'border-box',
                      padding: '12px',
                      marginBottom: '12px',
                      border: '1px solid var(--border)',
                      borderRadius: '6px',
                      resize: 'vertical',
                      background: 'var(--background)',
                      color: 'var(--foreground)',
                    }}
                  />

                  <div
                    style={{
                      display: 'flex',
                      gap: '10px',
                      marginBottom: '15px',
                      flexWrap: 'wrap',
                    }}
                  >
                    <select
                      value={editStatus}
                      onChange={(e) =>
                        setEditStatus(e.target.value)
                      }
                      style={{
                        padding: '10px',
                        border: '1px solid var(--border)',
                        borderRadius: '6px',
                        background: 'var(--background)',
                        color: 'var(--foreground)',
                      }}
                    >
                      <option value="TODO">Todo</option>
                      <option value="IN_PROGRESS">
                        In Progress
                      </option>
                      <option value="COMPLETED">
                        Completed
                      </option>
                    </select>

                    <select
                      value={editPriority}
                      onChange={(e) =>
                        setEditPriority(e.target.value)
                      }
                      style={{
                        padding: '10px',
                        border: '1px solid var(--border)',
                        borderRadius: '6px',
                        background: 'var(--background)',
                        color: 'var(--foreground)',
                      }}
                    >
                      <option value="LOW">Low</option>
                      <option value="MEDIUM">Medium</option>
                      <option value="HIGH">High</option>
                    </select>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleSaveEdit(task.id)}
                    disabled={saving}
                    style={{
                      background: '#2563eb',
                      color: '#fff',
                      border: 'none',
                      padding: '10px 16px',
                      borderRadius: '6px',
                      cursor: saving
                        ? 'not-allowed'
                        : 'pointer',
                      marginRight: '10px',
                      opacity: saving ? 0.7 : 1,
                    }}
                  >
                    {saving ? 'Saving...' : '💾 Save'}
                  </button>

                  <button
                    type="button"
                    onClick={cancelEditing}
                    disabled={saving}
                    style={{
                      background: '#6b7280',
                      color: '#fff',
                      border: 'none',
                      padding: '10px 16px',
                      borderRadius: '6px',
                      cursor: 'pointer',
                    }}
                  >
                    Cancel
                  </button>
                </div>
              ) : (
                /* NORMAL MODE */
                <>
                  <h3
                    style={{
                      marginTop: 0,
                      marginBottom: '8px',
                    }}
                  >
                    {task.title}
                  </h3>

                  {task.description && (
                    <p
                      style={{
                        color: 'var(--muted)',
                        marginTop: 0,
                      }}
                    >
                      {task.description}
                    </p>
                  )}

                  <div
                    style={{
                      display: 'flex',
                      gap: '15px',
                      marginTop: '15px',
                      flexWrap: 'wrap',
                    }}
                  >
                    <span>
                      <strong>Status:</strong> {task.status}
                    </span>

                    <span>
                      <strong>Priority:</strong> {task.priority}
                    </span>
                  </div>

                  {/* ACTION BUTTONS */}
                  <div
                    style={{
                      display: 'flex',
                      gap: '10px',
                      marginTop: '20px',
                      flexWrap: 'wrap',
                    }}
                  >
                    <button
                      type="button"
                      onClick={() => startEditing(task)}
                      style={{
                        background: '#2563eb',
                        color: '#fff',
                        border: 'none',
                        padding: '10px 16px',
                        borderRadius: '6px',
                        cursor: 'pointer',
                      }}
                    >
                      ✏️ Edit
                    </button>

                    {task.status !== 'COMPLETED' && (
                      <button
                        type="button"
                        onClick={() =>
                          handleComplete(task.id)
                        }
                        style={{
                          background: '#16a34a',
                          color: '#fff',
                          border: 'none',
                          padding: '10px 16px',
                          borderRadius: '6px',
                          cursor: 'pointer',
                        }}
                      >
                        ✓ Complete
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() => handleDelete(task.id)}
                      style={{
                        background: '#dc2626',
                        color: '#fff',
                        border: 'none',
                        padding: '10px 16px',
                        borderRadius: '6px',
                        cursor: 'pointer',
                      }}
                    >
                      🗑 Delete
                    </button>
                  </div>
                </>
              )}
            </div>
          ))}
      </section>
    </main>
  );
}