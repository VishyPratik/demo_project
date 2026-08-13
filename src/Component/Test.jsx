import React, { useState } from 'react'
import Card from './Card'
import { FiChevronLeft } from "react-icons/fi";
import { FiChevronRight } from "react-icons/fi";
function Test(props) {
    let reviews = props.review;
    const [index, setIndex] = useState(0);
    function leftHandle() {
        if (index - 1 < 0) {
            setIndex(reviews.length-1);
        }
        else {
            setIndex(index - 1);
        }
    }
    function rightHandle() {
        if (index + 1 == reviews.length) {
            setIndex(0);
        }
        else {
            setIndex(index + 1);
        }
    }
    function handle() {
        let randomIndex = Math.floor(Math.random() * reviews.length);
        setIndex(randomIndex);
    }
    return (
    <div>
          
            <Card review={reviews[index]} />
            <div className='ml-195 mt-[-127px]'>
               <div className='flex text-4xl gap-5 ml-14'>
                              <div className='text-violet-400 cursor-pointer' onClick={leftHandle} ><FiChevronLeft /></div>
                <div className='text-violet-400 cursor-pointer' onClick={rightHandle} ><FiChevronRight /></div>
                          </div>
            <div className='h-10 w-50 bg-violet-600 text-2xl font-bold text-white rounded cursor-pointer text-center pt-0.5 mt-5' onClick={handle}>
                              <button className='cursor-pointer'>Surprise me</button>
                </div>
            </div>
    </div>
  )
}

export default Test
