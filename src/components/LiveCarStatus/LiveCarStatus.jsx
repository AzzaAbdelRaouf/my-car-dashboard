import React from 'react'

export default function LiveCarStatus() {
    const cars=[
        {id:'01',carNo:'6465',driver:'Alex Noman',status:'Completed',earning:'$35.44',image:'/driver-1.jpg'},
        {id:'02',carNo:'5665',driver:'Razib Rahman',status:'Pending',earning:'$0.00',image:'/driver-2.jpg'},
        {id:'03',carNo:'1755',driver:'Luke Norton',status:'In use',earning:'$35.44',image:'/driver-3.jpg'},
        {id:'04',carNo:'6465',driver:'Alex Noman',status:'Completed',earning:'$23.50',image:'/driver-4.jpg'},
    ]
  return (
    <div className='bg-white p-4 sm:p-6 rounded-2xl border border-gray-100 shadow-sm mt-6 overflow-hidden'>
        <div className='flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-4'>
          <div className='font-bold text-lg'>Live Car Status </div>
          <button className='text-sm text-gray-500 border px-3 py-1 rounded-md w-fit'>Filter</button>
        </div>
        <div className='hidden lg:grid grid-cols-7 lg:gap-6 text-gray-400 text-sm mb-4 pb-2 border-b'>
            <div>No.</div>
            <div>Car no</div>
            <div className='col-span-2'>Driver</div>
            <div>Status</div>
            <div className='lg:pl-3'>Earning</div>
            <div>Details</div>
        </div>
        {cars.map((car,index)=>(
            <div key={index} className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-7 gap-3 lg:gap-6 py-4 border-b font-bold text-sm items-center'>
                <div className='flex items-center justify-between lg:block'>
                    <span className='lg:hidden text-gray-400 font-medium'>No.</span>
                    <span>{car.id}</span>
                </div>
                <div className='flex items-center justify-between lg:block'>
                    <span className='lg:hidden text-gray-400 font-medium'>Car no</span>
                    <span>{car.carNo}</span>
                </div>
                <div className='flex items-center justify-between lg:justify-start col-span-1 lg:col-span-2 gap-2'>
                    <span className='lg:hidden text-gray-400 font-medium'>Driver</span>
                    <div className='flex items-center gap-2'>
                      <img src={car.image} alt="driver" className='w-8 h-8 rounded-full '/>
                      <span className='font-medium'>{car.driver}</span>
                    </div>
                </div>
                <div className='flex items-center justify-between lg:justify-start gap-2'>
                    <span className='lg:hidden text-gray-400 font-medium'>Status</span>
                    <div className='flex items-center gap-2'>
                      <span className={`w-2 h-2 rounded-full ${car.status==='Completed'?'bg-green-500':car.status==='Pending'?'bg-yellow-500':'bg-red-500'}`}></span>
                      <span className='text-sm font-medium'>{car.status}</span>
                    </div>
                </div>
                <div className='flex items-center justify-between lg:block lg:pl-3'>
                    <span className='lg:hidden text-gray-400 font-medium'>Earning</span>
                    <span>{car.earning}</span>
                </div>
                <button className='text-white bg-blue-600 px-3 whitespace-nowrap py-1.5 rounded w-full lg:w-auto text-center flex justify-center items-center'>Details</button>
            </div>
        ))}
      
    </div>
  )
}
