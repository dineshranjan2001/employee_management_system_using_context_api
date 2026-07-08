import React from 'react'

const TaskNumberCard = ({taskCount}) => {
  return (
    <>
        <div className='flex justify-between gap-5 mt-10'>
            <div className='w-[35%] bg-red-400 py-5 px-10 rounded-xl'>
                <h2 className='text-3xl font-semibold'>{taskCount?.newTask}</h2>
                <h3 className='text-xl font-medium'>New Task</h3>
            </div>
            <div className='w-[35%] bg-blue-400 py-5 px-10 rounded-xl'>
                <h2 className='text-3xl font-semibold'>{taskCount?.completed}</h2>
                <h3 className='text-xl font-medium'>Completed Task</h3>
            </div>
            <div className='w-[35%] bg-green-400 py-5 px-10 rounded-xl'>
                <h2 className='text-3xl font-semibold'>{taskCount?.active}</h2>
                <h3 className='text-xl font-medium'>Active Task</h3>
            </div>
            <div className='w-[35%] bg-yellow-400 py-5 px-10 rounded-xl'>
                <h2 className='text-3xl font-semibold'>{taskCount?.failed}</h2>
                <h3 className='text-xl font-medium'>Failed Task</h3>
            </div>
        </div>
    </>
  )
}

export default TaskNumberCard