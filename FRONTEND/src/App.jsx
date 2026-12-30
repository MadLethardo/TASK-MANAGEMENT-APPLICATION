import { useState } from 'react';
// import NavBar from './components/NavBar.jsx';
import TaskForm from './components/TaskForm.jsx';
import TaskList from './components/TaskList.jsx';
import { PiStackBold } from "react-icons/pi";
import { TbClockHour8 } from "react-icons/tb";
import { PiCheckCircleBold } from "react-icons/pi";
// WORKING RIGHT NOW. BUT CAN BREAKDOWN IN PRODUCTION.
// import './App.css'

function App() {

  const[tasks, setTasks] = useState([]);

  const handleAddTask = ( newTask ) => {

    setTasks((prevTasks) => [...prevTasks, newTask]);

  };

  const handleToggleTask = ( taskId ) => {

    setTasks((prevTasks) =>
    
      prevTasks.map(( task ) =>

        task.id === taskId ? {...task, completed: !task.completed} : task
      
      )
    );
  };

  // TASK DELETION FUNCTIONALITY.
  const handleDeleteTask = (taskId) => {
      
    setTasks((prevTasks) =>

      prevTasks.filter((task) => task.id !== taskId)

    );
  };

  const totalTasks = tasks.length;

  const completedTasks = tasks.filter((task)=> task.completed).length;

  const pendingTasks = tasks.filter((task)=> !task.completed).length;

  console.log(tasks);

  return (
    <>
      <div className="min-h-screen bg-gray-50 flex">

        {/* SIDEBAR */}
        <aside className="w-64 bg-white border-r border-gray-200 p-6 hidden md:block">
          <h1 className="text-2xl font-bold text-gray-900 mb-10">
             Mark !t
          </h1>

          <nav className="space-y-3">

            <a className="block bg-violet-100 text-violet-700 p-3 rounded-lg font-medium"
              href="#"
            >
              Dashboard
            </a>

            <a className="block text-gray-500 p-3 rounded-lg hover:bg-gray-100"
               href="#"
            >
              My Tasks
            </a>

            <a className="block text-gray-500 p-3 rounded-lg hover:bg-gray-100"
               href="#"
            >
              Completed 
            </a>

            <a className="block text-gray-500 p-3 rounded-lg hover:bg-gray-100"
               href="#"
            >
              Settings
            </a>

          </nav>

        </aside>

        {/* MAIN CONTENT */}
        <main className="flex-1 p-6 md:p-10">

          {/* HEADER */}
          <header className="flex justify-between items-center mb-10">

            <h2 className="text-2xl font-semibold text-gray-800">
              Dashboard
            </h2>

            <div className="bg-white px-4 py-2 rounded-lg shadow-sm">
              Welcome, User
            </div>

          </header>

          {/* WELCOME SECTION. */}
          <section className="mb-8">

            <h2 className="text-3xl font-bold text-gray-800 mb-2">
              Good Morning! 👋
            </h2>

            <p className="text-gray-500">
              Here's what's happening with your tasks today.
            </p>

          </section>

          {/* STATISTICS SECTION. */}
          <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">

            <div className="bg-white p-6 rounded-xl shadow-sm">

              <PiStackBold className="text-violet-700 w-6 h-6 mb-4" />

              <p className="text-gray-500 mb-3">
                Total Tasks
              </p>

              <h2 className="text-3xl font-bold text-violet-600">
                {totalTasks}
              </h2>

              <p className="text-gray-500 mt-3">
                All tasks
              </p>

            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm">

              <TbClockHour8 className="text-orange-700 w-6 h-6 mb-4" />

              <p className="text-gray-500 mb-3">
                Pending Tasks
              </p>

              <h2 className="text-3xl font-bold text-orange-500">
                {pendingTasks}
              </h2>

              <p className="text-gray-500 mt-3">
                In progress
              </p>

            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm">

              <PiCheckCircleBold className="text-green-700 w-6 h-6 mb-4" />

              <p className="text-gray-500 mb-3">
                Completed Tasks
              </p>

              <h2 className="text-3xl font-bold text-green-500">
                {completedTasks}
              </h2>

              <p className="text-gray-500 mt-3">
                Finished
              </p>

            </div>

          </section>

          {/* TASKS SECTION. */}
          <section className="bg-white p-6 rounded-xl shadow-sm min-h-52 mb-6">

            <h2 className="text-xl font-semibold text-gray-800 mb-4">
              My Tasks
            </h2>

            {/* <p className="text-gray-500">
              Your tasks will appear here.
            </p> */}

            <TaskList userTasks={tasks} onToggleTask={handleToggleTask} onDeleteTask={handleDeleteTask} />

          </section>

          {/* ADD TASKS SECTION. */}
          <TaskForm onAddTask={handleAddTask}/>

        </main>

      </div>
    </>

  );
}

export default App
