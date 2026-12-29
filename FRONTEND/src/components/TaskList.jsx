import TaskItem from './TaskItem.jsx'

function TaskList({ userTasks, onToggleTask })
{
    return(
        
        <div className="bg-gray-100 my-4 mx-2 p-4 rounded-xl flex flex-col gap-6">

            {/* IF THERE IS NO TASK INSIDE THE USERTASKS ARRAY. */}
            {(!userTasks || userTasks.length === 0) && (
                <p className='text-xl text-center text-red-500 bg-red-200 px-4 py-2 rounded-md shadow-sm'>No Tasks Added!</p>
            )}

            {/* IF USERTASKS ARRAY CONTAINS TASK OR MULTIPLE TASKS INSIDE IT. */}
            {userTasks?.map((userTask, index) => (
                <TaskItem 
                    key={userTask.id}
                    task={userTask}
                    index={index}
                    onToggleTask={onToggleTask}
                />
            ))}

        </div>
        
    );
}

export default TaskList;