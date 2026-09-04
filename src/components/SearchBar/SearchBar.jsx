import React from 'react'

export default function SearchBar() {
  return (
    <div className='flex items-center bg-white p-4 mb-4 w-full'>
        
        <div className='flex items-center gap-4 ml-auto w-full sm:w-auto'>
            <div className='cursor-pointer relative shrink-0'>
                <i className='fa-solid fa-bell text-gray-500 text-lg'></i>
                <span className='absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full'></span>
            </div>
            <div className='flex items-center bg-gray-100 px-2 py-2 rounded-full gap-2 w-full sm:w-80'>
                <i className='fa-solid fa-magnifying-glass text-gray-400'></i>
                <input type='text' placeholder='Search here....' className='bg-transparent outline-none w-full text-sm'/>
            </div>
            

            
            
            
        </div>
      
    </div>
  )
}
