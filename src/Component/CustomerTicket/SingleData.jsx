import React from 'react';
import { FaCalendarAlt } from 'react-icons/fa';

const SingleData = ({datas , handleTickets, handleRemove}) => {
    const {id, title, description, customer, priority, status, createdAt} = datas;
    return (
        <div onClick={()=> {
            handleTickets(datas);
            handleRemove(datas)
        }} className='p-4 rounded-lg space-y-4 bg-white border-2 border-gray-300 cursor-pointer sticky top-4'>
                <div className='flex items-center justify-between'>
                    <h4 className='text-xl font-semibold'>{title}</h4>
                    <div className={`flex items-center gap-1 p-2 ${status === 'Open'? 'bg-green-200': "bg-amber-200"} rounded-3xl`}>
                        <div aria-label="status" className={`status status-xl ${status === 'Open'? 'status-success': 'status-warning'}`}></div>
                        <p>{status}</p>
                    </div>
                    </div>
                    <p className='text-stone-600'>{description}</p>
                    <div className='flex justify-between items-center'>
                        <div className='flex items-center gap-2'>
                            <p className='text-stone-500'>#{id}</p>
                            <p className='text-red-600'>{priority} Priority</p>
                        </div>
                        <div className='flex items-center gap-1'>
                            <p className='text-stone-500'>{customer}</p>
                            <div className='flex items-center gap-2'>
                                <FaCalendarAlt className='text-stone-600'/>
                                <p className='text-stone-600'>{createdAt.split('-').join('/')}</p>
                                </div>
                        </div>
                    </div>
                
            </div>
    );
};

export default SingleData;