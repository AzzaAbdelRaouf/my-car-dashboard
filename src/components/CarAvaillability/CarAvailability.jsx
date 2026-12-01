import React from 'react'

export default function CarAvailability(){
  return (
    
     <div className='bg-white border border-gray-200 rounded-2xl shadow-sm p-4 m-2'>
        <h2 className='mb-4 ml-2 font-semibold  text-lg  text-gray-800'>Car Availability</h2>
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 items-stretch'>
            <div className='border border-gray-200 flex rounded-lg items-center p-2 text-gray-400 gap-2 w-full'>
                <i className='fa-solid fa-car text-gray-500'></i>
                  <span className=' text-gray-700 whitespace-nowrap '>Car Number</span> 
                <i className='fa-solid fa-chevron-down text-gray-400 ml-auto'></i>    
 
            </div>
            <div className='flex border border-gray-200 rounded-lg bg-black-200 items-center p-2 gap-2 w-full'>
                <i className='fa-regular fa-calendar-check  text-gray-500 '></i>
                <span className=' text-gray-700 whitespace-nowrap '>Nov 20,2026</span>

                    
            </div>
            <div className='flex border border-gray-200 rounded-lg items-center gap-2 p-2 w-full'>
                <i className='fa-regular fa-clock text-gray-500  '></i>
                   <span className=' text-gray-700 whitespace-nowrap '>10 AM</span> 
               <i className='fa-solid fa-chevron-down text-gray-400 ml-auto'></i>    
                
         </div>  
         <button className='bg-blue-500 text-white font-medium px-6 py-2 rounded-lg hover:bg-blue-700 transition-all duration-300 w-full'>Check</button>
        </div>
    </div>
  )
}
