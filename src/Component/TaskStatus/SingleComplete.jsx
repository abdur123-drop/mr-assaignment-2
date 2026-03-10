import React from 'react';

const SingleComplete = ({stat}) => {
    return (
        <div className='px-4 py-2 flex items-center bg-blue-200 rounded-lg mb-4'>
                <p className='text-lg font-semibold mb-3'>{stat.title}</p>
            </div>
    );
};

export default SingleComplete;