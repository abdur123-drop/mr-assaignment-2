import { useState } from 'react'
import './App.css'
import Banner from './Component/Banner/Banner'
import CustomerTicket from './Component/CustomerTicket/CustomerTicket'
import Footer from './Component/Footer/Footer'
import Navbar from './Component/Navbar/Navbar'
import TaskStatus from './Component/TaskStatus/TaskStatus'
import {Slide, toast, ToastContainer, Zoom } from 'react-toastify'

const ServiceAllData = () =>{
  const allData = fetch('CustomSupport.json').then(res=>res.json())
  return allData
}
const AllServiceData = ServiceAllData()

function App() {
  const [taskStatus, setTaskStatus] = useState([])
  const [ticketData, setTicketData] = useState([])
  function handleTickets(datas){
    toast(`Successfully (${datas.title}) is Added`, {
    position: "top-right",
    autoClose: 3000,
    transition: Zoom,
    });
    const margeAll = [...ticketData, datas]
    setTicketData(margeAll)
    
  }


// complete Click
    function handleClick(catched){
      
        toast.success(`(${catched.title}) is Completed`, {
position: "top-right",
autoClose: 3000,
hideProgressBar: false,
closeOnClick: false,
pauseOnHover: true,
draggable: true,
progress: undefined,
theme: "light",
transition: Slide,
});
const marge = [...taskStatus, catched]
      setTaskStatus(marge)
    
 const filterSingle = ticketData.filter(id=> id.id !== catched.id)
 setTicketData(filterSingle)

    }

  return (
    <>
      <Navbar></Navbar>
      <div className='bg-gray-200'>
        <Banner ticketData={ticketData} taskStatus={taskStatus}></Banner>
      <div className='grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4 max-w-19/20 md:max-w-17/18 lg:max-w-10/12 mx-auto'>
        <div className='col-span-1 md:col-span-2 lg:col-span-3'><CustomerTicket handleTickets={handleTickets} AllServiceData={AllServiceData}></CustomerTicket></div>
        <div className='col-span-1'><TaskStatus handleClick={handleClick} taskStatus={taskStatus} ticketData={ticketData}></TaskStatus></div>
      </div>
      <Footer></Footer>
      </div>
      <ToastContainer />
    </>
  )
}

export default App
