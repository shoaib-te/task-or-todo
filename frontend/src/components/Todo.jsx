import React, { useState } from 'react';
import axios from 'axios';
const Todo = () => {
  const [tasks, setTasks] = useState([]);
  const [from, setFrom] = useState({
    title: '',
    description: '',
  });

  const fetchTasks = async () => {
    try {
      const response = await axios.get("http://localhost:3000/api/todos");
      setTasks(response.data.todos || []);
    } catch (error) {
      console.error('Error fetching tasks:', error);
    }
  };

  React.useEffect(() => {
    fetchTasks();
  }, []);
 
  const addTask = async () => {
    try {
        const response = await axios.post("http://localhost:3000/api/todos", { 
          title: from.title, 
          description: from.description 
        });
        setTasks([response.data.todo, ...tasks]);
        setFrom({ title: '', description: '' });
    } catch (error) {
      console.error('Error adding task:', error);
    }
  };

  const deleteTask = async (id) => {
    try {
        setTasks(tasks.filter(task => task._id !== id));
        await axios.delete(`http://localhost:3000/api/todos/${id}`);
    } catch (error) {
      console.error('Error deleting task:', error);
    }
  };

 const toggleComplete = async (id) => {
  try {
    // Moved /toggle to the end to match your router.patch('/todos/:id/toggle')
    const response = await axios.patch(`http://localhost:3000/api/todos/${id}/toggle`);
    
    // Check if response.data contains the whole todo or a wrapper
    const updatedTodo = response.data.todo || response.data; 
    setTasks(tasks.map(task => task._id === id ? updatedTodo : task));
  } catch (error) {
    console.error('Error updating task:', error);
  }
};
const editTask = async (id) => {
  try {
    const taskToEdit = tasks.find(task => task._id === id);
    if (!taskToEdit) return;
    const newTitle = prompt("Edit task title", taskToEdit.title);
    const newDescription = prompt("Edit task description", taskToEdit.description);
    if (newTitle === null || newDescription === null) return; // User cancelled
    const response = await axios.patch(`http://localhost:3000/api/todos/${id}`, {
      title: newTitle,
      description: newDescription
    });

    const updatedTodo = response.data; // Assuming the API returns the updated todo directly
    setTasks(tasks.map(task => task._id === id ? updatedTodo : task));
  }
  catch (error) {
    console.error('Error editing task:', error);
  }
};


  const handlesubmit = (e) => {
    e.preventDefault();
    addTask();
  };
  const onchange = (e) => {
   setFrom({...from,[e.target.name]:e.target.value})
  };
  

  return (
   <div className="min-h-screen w-full bg-gray-100 flex items-center justify-center p-4">
  {/* Changed max-w-md to max-w-4xl and fixed width to w-full */}
  <div className="w-full max-w-4xl bg-white p-8 rounded-xl shadow-lg">
    <h2 className="text-2xl font-bold text-gray-800 mb-6">My Tasks</h2>
    
    {/* Input Area */}
    <form onSubmit={handlesubmit} className="flex flex-col gap-2 mb-6">
      <div className="flex flex-col md:flex-row gap-2">
        <input 
          type="text" 
          name='title'
          value={from.title} 
          onChange={onchange}
          placeholder="Task title"
          className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
        />
        <input 
          type="text" 
          name='description'
          value={from.description} 
          onChange={onchange}
          placeholder="Task description"
          className="flex-[2] px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
        />
        <button 
          type="submit"
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-medium transition-colors"
        >
          Add
        </button>
      </div>
    </form>

    {/* Task List */}
    <ul className="space-y-3 flex flex-col">
      {tasks.map((task,index) => (
        <li 
          key={task._id} 
          className="flex items-center justify-between gap-3 p-4 bg-gray-50 rounded-lg border border-gray-200"
        >
          <div className="flex items-center gap-4">
            <input 
              type="checkbox" 
              checked={task.completed}
              onChange={() => toggleComplete(task._id)}
              className="w-5 h-5 cursor-pointer accent-blue-600" 
            />
            <div>
              <span className={`text-lg font-medium transition-all ${task.completed ? 'line-through text-gray-400' : 'text-gray-700'}`}>
                {task.title}
              </span>
              <p className="text-sm text-gray-500">
                {task.description}
              </p>
            </div>
          </div>
          <div>
          <button 
            onClick={() => deleteTask(task._id)} 
            className="bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded-lg text-sm transition-colors shrink-0"
          >
            Delete
          </button>
          <button 
            onClick={() => editTask(task._id)} 
            className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 rounded-lg text-sm transition-colors shrink-0">
            Edit
          </button>
          </div>
        </li>
      ))}
    </ul>

    {tasks.length === 0 && (
      <p className="text-center text-gray-500 mt-4">No tasks yet. Add one above!</p>
    )}
  </div>
</div>

  );
};


export default Todo;
