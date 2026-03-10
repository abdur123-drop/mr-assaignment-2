import React, { use, useState } from 'react';
import { FaCalendarAlt } from 'react-icons/fa';
import SingleData from './SingleData';

const CustomerTicket = ({AllServiceData, handleTickets}) => {
    const AlllData = use(AllServiceData)
    const [allData, setAllData] = useState(AlllData)
    function handleRemove(dataSingle){
        const filterData = allData.filter(data=> data.id !== dataSingle.id)
        setAllData(filterData)
    }

    return (
        <div>
            <h2 className='text-2xl font-bold mb-4'>Customer Tickets</h2>
            <div className='grid grid-cols-1 md:grid-cols-1 lg:grid-cols-2 gap-4'>
                {
                allData.map(datas=> <SingleData key={datas.id} handleTickets={handleTickets} datas={datas} handleRemove={handleRemove}></SingleData>)
            }
            </div>
        </div>
    );
};

export default CustomerTicket;