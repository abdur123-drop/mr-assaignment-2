import React from 'react';
// import { Slide, toast } from 'react-toastify';

const SingleTask = ({data, handleClick}) => {
    
    return (
        <div className='bg-white p-4 rounded-lg mb-4 border-2 border-gray-300'>
                <p className='text-lg font-semibold mb-3'>{data.title}</p>
                <button onClick={()=>handleClick(data)} className='btn btn-success bg-[#54CF68] text-white w-full'>Complete</button>
            </div>
    );
};

export default SingleTask;