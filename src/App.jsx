import React, { useState } from 'react'



const App = () => {


  let [up, setUp] = useState(0)

  const heandelAdd = () => {
    setUp(up++)
  }

  const [change, setChange] = useState(false)

  const heandelChange = () => {
    setChange(!change)
    
  }

  return (
    <>
    <div className='w-full h-screen bg-amber-100 flex justify-center items-center text-9xl text-center'>
      <div>
        <h1>{up}</h1>
        <button onClick={heandelAdd} className='text-6xl border py-1.5 px-20 rounded-2xl active:scale-[1.1]'>Add</button>
      </div>
    </div>

    <div className='w-full h-screen bg-blue-200 flex flex-col gap-4 justify-center items-center'>
      <button onClick={heandelChange} className='py-2.5 px-10 bg-black rounded-xl active:scale-[1.05] text-white font-semibold'>Change</button>

      {
        change ?
        <div className='w-[200px] h-[200px] bg-red-500 rounded-xl'></div>
        :
        <div className='w-[200px] h-[200px] bg-green-500 rounded-xl'></div>

      }

    </div>

    </>
  )
}

export default App
