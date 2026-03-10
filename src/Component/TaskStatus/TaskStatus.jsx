
import SingleComplete from './SingleComplete';
import SingleTask from './singleTask';

const TaskStatus = ({ticketData, handleClick, taskStatus}) => {

    console.log(taskStatus);
    return (
        <div className='sticky top-4'>
            <h2 className='text-2xl font-bold text-gray-700 mb-4'>Task Status</h2>
            {
                ticketData.length > 0 ? ticketData.map(data=> <SingleTask handleClick={handleClick} key={data.id} data={data}></SingleTask>) : <p className='font-medium text-gray-700'>Select a ticket to add to Task Status</p>
            }
            <h2 className='text-2xl font-bold text-gray-700 my-4'>Resolved Task</h2>
            {
                taskStatus.length > 0 ? taskStatus.map(stat=> <SingleComplete stat={stat}></SingleComplete>) : <p>No Resolved Task Yet.</p>
            }
        </div>
    );
};

export default TaskStatus;