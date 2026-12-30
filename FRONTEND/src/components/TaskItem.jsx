function TaskItem( { task, index, onToggleTask, onDeleteTask } )
{

    const priorityStyles =
        {
            High : "text-red-600 bg-red-100",
            Medium : "text-orange-600 bg-orange-100",
            Low : "text-yellow-700 bg-yellow-100"
        };

    return (
            <div className="border border-gray-200 bg-white flex flex-col gap-3 p-5 rounded-xl shadow-sm">

                <h2 className="text-xl font-semibold text-gray-800">{task.title}</h2>

                <div className="flex items-center gap-2">

                    <input
                        id={`task-${task.id}`}
                        type="checkbox"
                        checked={task.completed}
                        onChange={() => onToggleTask(task.id)}
                        className="w-4 h-4 accent-violet-600 cursor-pointer"
                    />

                    <label htmlFor={`task-${task.id}`} className="text-sm text-gray-600">
                        Mark as completed.
                    </label>

                </div>

                <p className="text-sm text-gray-500">{task.description || "No Description Provided."}</p>

                <div className="flex items-center justify-between flex-wrap gap-3">

                    <span className={`px-3 py-1 text-sm font-medium rounded-full ${priorityStyles[task.priority] || "bg-gray-100 text-gray-700"}`}>
                        {task.priority}
                    </span>

                    {task.completed ? 
                        (<span className='text-green-700 bg-green-100 px-3 py-1 rounded-full'>Completed</span>)
                        :
                        (<span className='text-gray-600 bg-gray-100 px-3 py-1 rounded-full'>Pending</span>)
                    }
                    
                </div>

                <div className="flex justify-between">

                    <p className='inline-flex items-center bg-violet-100 text-violet-700 text-xs font-medium px-3 py-1 rounded-full'>
                        Task {index+1}
                    </p>

                    <button
                        type="button"
                        onClick={()=> onDeleteTask(task.id)}
                        className="inline-flex items-center rounded-lg border border-red-400 bg-red-100 px-3 py-2 text-sm font-medium text-red-700 cursor-pointer transition hover:bg-red-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
                        aria-label={`Delete task: ${task.title}`}
                   >
                        Delete
                    </button>

                </div>

            </div>
    );
}

export default TaskItem;