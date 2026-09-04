import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis } from "recharts"

export default function EarningSummary() {
  const data=[
    {name:'May',earnings:250000,lastyear:150000},
    {name:'Jun',earnings:180000,lastyear:200000},
    {name:'Jul',earnings:150000,lastyear:120000},
    {name:'Aug',earnings:220000,lastyear:190000},
    {name:'Sep',earnings:210000,lastyear:180000},
    {name:'Oct',earnings:200000,lastyear:140000},
  ]
  return (
    <div className='bg-white p-4 sm:p-6 rounded-2xl shadow-sm border border-gray-100 w-full mt-4 min-w-0'>
         <div className='flex flex-col lg:flex-row lg:justify-between lg:items-center gap-4 mb-6'>
          <div className='flex flex-col sm:flex-row sm:items-center gap-2'>
            <h2 className='text-xl font-bold text-gray-800'>Earning Summary</h2>
            <select className='text-sm text-gray-500 bg-gray-50 px-3 py-1.5 rounded-lg border border-gray-200 cursor-pointer outline-none w-full sm:w-auto'>
              <option>Mar 2026- Oct</option>
              <option>Nov 2025- Feb</option>
            </select>
          </div>

        
           <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-6 text-sm text-gray-600">
             <div className='flex items-center gap-2'>
              <span className="w-3 h-3 bg-blue-600 rounded-full inline-block"></span>
              <span>Last-6 months</span>
             </div>
              <div className="flex items-center  gap-2">
               <span className="w-3 h-3 bg-gray-300 rounded-full inline-block"></span>
               <span>Same period last year</span>
             </div>
           </div>
        </div>
        <div className="h-32 w-full">
          <ResponsiveContainer    width='100%' height='100%'>
            <AreaChart data={data} margin={{top:10,right:30,left:0 ,bottom:0}}>
            <defs>
              <linearGradient id='colorEarnings' x1='0' y1='0' x2='0' y2='1'>
                <stop offset='5' stopColor="#2563eb" stopOpacity={0.4}/>
                <stop offset='5' stopColor="#2563eb" stopOpacity={0.0}/>
              </linearGradient>
            </defs>
            <XAxis dataKey='name' stroke='#9ca3af'/>
            <Tooltip/>
            <Area type='monotone' dataKey="earnings" stroke='#2563eb' strokeWidth={2} fillOpacity={1} fill="url(colorEarnings)"/>
            <Area type='monotone' dataKey="lastyear" stroke='#9ca3af' strokeDasharray='4 4'  fill="none"/>
          
            </AreaChart>
          </ResponsiveContainer>
       
          
        </div>
        
    </div>
  )
}