import React from 'react'

export default function StatsCard({title,amount,percentageValue,isPositive,comparedTo,lastWeekTitle,lastWeekAmount}) {
   
   
   const textColor = isPositive ?'text-green-500' : 'text-red-500';
   const arrow=isPositive ? '↑' : '↓';


  return( 
      <div className='bg-white p-5 rounded-xl shadow-sm border border-gray-200 flex flex-col gap-2 w-full'>
        <div className='flex justify-between items-center'>
             <h3 className='text-gray-500 font-medium text-xs'>{title}</h3>
             <span className='text-gray-400 text-[10px]'>Today</span>
        </div>
        <div className="border-t border-gray-100 my-2"></div>
        <div className='flex items-center justify-between  '>
            <div className="text-2xl font-bold text-gray-900 pb-1">{amount}</div>
        
      
            <div className={`flex items-center gap-1 ${textColor}`}>
             <span>{arrow}</span>
             <span className="text-xs font-semibold">{percentageValue}</span>
            </div>
        </div>
        <p className='text-gray-400 text-xs '>{comparedTo}</p>
        <div className='flex justify-between my-1 text-xs'>
          <span className='text-gray-500 font-medium'>{lastWeekTitle}</span>
          <span className='font-medium text-gray-500'>{lastWeekAmount}</span>
        </div>
      </div>
  )
}

