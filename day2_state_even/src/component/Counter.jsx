import React, { useState } from 'react'

const Counter = () => {

  const [count,setCount] = useState(0);


  const increment = ()=>{
    setCount(count+1);
  }

  const decrement = () =>{
    setCount(count-1);
  }

  const reset = () =>{
    setCount(0);
  }

  return (
    <div className='flex flex-col gap-4'>
      <h1 className='font-bold'>Counter App</h1>

    <span className='font-bold'>{count}</span>
      

      <div className='flex gap-4 mx-auto'>
        <button type='button' onClick={increment} className='bg-green-400 w-10 rounded-md py-1 px-1 font-extrabold'>+</button>
        <button type='button' onClick={decrement} className='bg-red-400 w-10 rounded-md py-1 px-1 font-extrabold'>-</button>
        <button type='Reset' onClick={reset} className='bg-yellow-400 w-20 rounded-md py-1 px-1 font-extrabold'>Reset</button>
      </div>
    </div>
  )
}

export default Counter
