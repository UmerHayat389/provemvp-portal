import React, { useState } from 'react'
import logo from './assets/logo.jpg';
import umer from './assets/umer.png';
// import Chart from './Components/chart';

const App = () => {
   const [sideBarOpen, setSideBarOpen] = useState(false)
   const navItems = [
    {name:"Dashbaord" , icon:"📊"},
     {name:"Attendence" , icon:"📝"},
      {name:"Leave" , icon:"🏥"},
   ]





  return (
    <div className=' flex bg-gray-100 h-screen' >

      {/* sidebar */}
      <div className={` fixed bg-white w-64 h-screen shadow ${sideBarOpen?"translate-x-0" : "-translate-x-64"} lg:translate-x-0 lg:static `}>
     
      <div className='flex justify-between p-4 border-b '>
        <div className='flex items-center justify-center'> 
          <img src={logo} alt="" className='w-10 h-10 rounded-full'/>
        <div className='text-lg p-1 font-bold'>ProveMVP</div>
        </div>
        <button className='lg:hidden' onClick={()=>setSideBarOpen(false)}>X</button>
      </div>
     {/* Sidebar items */}
        <div className='p-3 space-y-4'>
          {navItems.map((item)=>{
            return(
              <div className='flex p-2 hover:bg-gray-100'>
                <div className='text-lg'>{item.icon}</div>
                <div  className='text-lg'>{item.name}</div>
              </div>
            )
          })}
        </div>
     
      </div>
      
     

      {/* Dashboard Area */}

      <main className='flex-1'>
        <header className='bg-white flex justify-between p-4'>
          <button className='pl-2 text-2xl font-bol lg:hidden' onClick={()=>setSideBarOpen(true)}>☰</button>
          <h1 className='text-2xl font-bold'>Dashboard</h1>
          <div >
            <img src={umer} alt=""className=' w-10 h-10 bg-gray-100 rounded-full' />
          </div>
        </header>
       <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3'>
        <div className='bg-white shadow-lg rounded-lg p-6 m-3'>
         {/* <><Chart/></>   */}
        </div>

       </div>

      </main>
      

    </div>
  )
}

export default App