import { useState } from "react";

function TaskForm({ onAddTask })
{

    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [priority, setPriority] = useState("Medium");

    const handleSubmit = (e) => {

        e.preventDefault();

        if(!title.trim())
        {
            alert("Please enter a task title.");
            return;
        }

        const newTask = {
            id: crypto.randomUUID(),
            title: title.trim(),
            description: description.trim(),
            priority,
            completed: false,
        };

        onAddTask(newTask);

        setTitle("");
        setDescription("");
        setPriority("Medium");
    };

    return (
        <form 
            onSubmit={handleSubmit}
            className="bg-white p-6 rounded-xl shadow-sm space-y-4"
        >

            <h2 className="text-xl font-semibold text-gray-800">
                Add New Task
            </h2>

            <input
                type="text"
                placeholder="Enter task title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full border border-gray-200 rounded-lg p-3 outline-none focus:ring-2 focus:ring-violet-500"
            />

            <textarea
                placeholder="Enter task description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full border border-gray-200 rounded-lg p-3 outline-none focus:ring-2 focus:ring-violet-500"
                rows="3"
            />

            <select
                value={priority}
                onChange={(e) => setPriority(e.target.value)}
                className="w-full border border-gray-200 rounded-lg p-3 outline-none focus:ring-2 focus:ring-violet-500"
            >

                <option value="Low">Low Priority</option>
                <option value="Medium">Medium Priority</option>
                <option value="High">High Priority</option>

            </select>

            <button
                type="submit"
                className="cursor-pointer bg-violet-600 text-white px-4 py-2 rounded hover:bg-violet-700 transition"
            >
                Add Task
            </button>

        </form>
    );
}

export default TaskForm;