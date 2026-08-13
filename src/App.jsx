//import { useState } from 'react'
import Test from './Component/Test'
import data from './Component/Data'
function App() {
  //const [count, setCount] = useState(0)

  return (
      <div className='min-h-screen bg-gray-300'>
          <div className='flex flex-col justify-center items-center'>
              <h1 className=' mt-20 text-5xl font-bold font-sans'>Our Testimonials</h1>
              <div className='h-1 w-47 mt-1 bg-violet-700 flex justify-center items-center'></div>
          </div>
         <Test review={data} />
    </div>
  )
}

export default App
