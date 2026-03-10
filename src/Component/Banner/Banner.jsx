import React from 'react';


const Banner = ({ticketData, taskStatus}) => {
    return (
        <div className='max-w-19/20 md:max-w-17/18 lg:max-w-10/12 mx-auto pt-16 mb-20'>
            <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
                    <div className='relative h-14 bg-linear-to-r from-[#422AD5] to-[#422AD5]/50 py-30 flex flex-col justify-center rounded-2xl'>
                        <p className='text-center text-2xl font-semibold text-white'>In-Progress</p>
                        <h4 className='text-center text-5xl font-semibold text-white'>{ticketData.length}</h4>
                        <img className='absolute left-0 top-0 md:w-74 lg:w-80' src="vector1.png" alt="" />
                        <img className='absolute right-0 top-0 scale-x-[-1] h-full md:w-74 lg:w-80' src="vector1.png" alt="" />
                    </div>
                    <div className='relative z-0 h-14 bg-linear-to-r from-[#54CF68] to-[#00827A]/50 py-30 flex flex-col justify-center rounded-2xl'>
                        <p className='text-center text-2xl font-semibold text-white'>Resolved</p>
                        <h4 className='text-center text-5xl font-semibold text-white'>{taskStatus.length}</h4>
                        <img className='absolute left-0 top-0 md:w-74 lg:w-80 pointer-events-none z-0' src="vector1.png" alt="" />
                        <img className='absolute right-0 top-0 scale-x-[-1] h-full md:w-74 lg:w-80 pointer-events-none z-0' src="vector1.png" alt="" />
                    </div>
            </div>
        </div>
    );
};

export default Banner;