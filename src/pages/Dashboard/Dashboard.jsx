import React from 'react'
import StatsCard from '../../components/StatsCard/StatsCard'
import {PieChart,Pie,Cell,ResponsiveContainer} from'recharts'
import CarAvailability from '../../components/CarAvaillability/CarAvailability'
import SearchBar from '../../components/SearchBar/SearchBar'
import LiveCarStatus from '../../components/LiveCarStatus/LiveCarStatus'
import EarningSummary from '../../components/EarningSummary/EarningSummary'


export default function Dashboard() {
  const data = [
    {name:'Total Canceled', value: 20,color:'#22c55e'},
       {name:' TotalHired', value: 54,color:'#3b82f6'},
    
   
      {name:' TotalPending', value:25,color:'#ef4444'},
  ]
  return ( 
    
    <div className='p-2 bg-slate-50 w-full min-w-0'>
  
      <div className='grid grid-cols-1 lg:grid-cols-12 gap-6 mb-6 items-start'>
      
       <div className='lg:col-span-3 w-full min-w-0'>
        <h1 className=" font-semibold text-lg m-2 text-slate-600 py-5">Today's Statistics</h1>
        <p className='text-gray-400 text-sm pb-3'>Tue, 14Nov, 2026, 11.30Am</p>
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-1 gap-6 w-full'>
          <StatsCard title="Income" amount="$9460.00" percentageValue="1.5%" isPositive={false} comparedTo="Compared to $9940 yesterday" lastWeekTitle="Last Week Income" lastWeekAmount="$2568.00" />
          <StatsCard title="Expenses" amount="$5660.00" percentageValue="2.5%" isPositive={true} comparedTo="Compared to $5240 yesterday" lastWeekTitle="Last Week Expenses" lastWeekAmount="$22658.00" />
        <div className='bg-white border border-gray-100 rounded-2xl shadow-sm p-2 md:col-span-2 lg:col-span-1'>
          <div className='flex justify-between items-center mb-2'>
           <h3 className='text-gray-600 font-semibold '>Hire vs Cancel</h3>
           <span className='text-gray-400 text-xs'>Today</span>
          </div>
          <div className='w-full h-40 min-w-0'>
           <ResponsiveContainer width="100%" height="100%">
           <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={50}
          
              labelLine={true}
              outerRadius={56}
              fill="#8884d8"
              dataKey="value"
            >
              {data.map((item, index) => (
                <Cell key={`cell-${index}`} fill={item.color} />
              ))}
             </Pie>
            </PieChart>
           </ResponsiveContainer>
       
          </div>
        
          <div className='mt-2 flex flex-col'>
            {data.map ((item, index)=>(
              <div key={`legend-${index}`} className='flex  items-center justify-between w-full mt-2 '>
               <div className='flex items-center gap-2'>
                <div className='w-3 h-3 rounded-full' style={{ backgroundColor: item.color }}></div>
                <span className='text-sm text-slate-600'>{item.name}:</span>
               </div>
          
                <span className='text-sm font-bold text-slate-600'> {item.value}%</span>
              </div>
             ))}
            
          </div>
          
          
        </div>
        
       </div>

      </div>
  
      <div className='lg:col-span-9 bg-white w-full min-w-0'>
        <SearchBar/>
        < CarAvailability/>
        <LiveCarStatus/>
        <EarningSummary/>
      </div>
      
      
  
    </div>
    </div>
      

    
  )
}
