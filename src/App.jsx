import React, { useState } from 'react'



const App = () => {


  let [up, setUp] = useState(0)

  let headelAdd = () => {
    setUp(up++)
  }



  return (
    <>
    <div className='w-full h-screen bg-amber-100 flex justify-center items-center text-9xl text-center'>
      <div>
        <h1>{up}</h1>
        <button onClick={headelAdd} className='text-6xl border py-1.5 px-20 rounded-2xl active:scale-[1.1]'>Add</button>
      </div>
    </div>
    </>
  )
}

export default App
