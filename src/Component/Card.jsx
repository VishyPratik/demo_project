import React from 'react';
import { FaQuoteLeft } from "react-icons/fa";
import { FaQuoteRight } from "react-icons/fa";

function Card(prop) {
    let reviews = prop.review;
  return (
      <div>
          
          
          <div className='flex flex-col  items-center h-135 w-200 border-gray-300 mt-10 ml-120  bg-white rounded-2xl'>
              <div >
                  <img className='mr-140 bg-violet-500 border-t-15 border-r-15 h-50 w-50 border-violet-500 rounded mt-[-85px] rounded-[50%]' src={reviews.image} />
              </div>
          <div>
              <p className='text-3xl font-bold'>{reviews.name}</p>
          </div>
          <div>
                  <p className='text-2xl text-gray-400 font-semibold'>{reviews.job}</p>
              </div>
              <div className='text-violet-400 mt-4'>
                  <FaQuoteLeft />
              </div>
          <div className='h-10 w-185 mt-4'>
              <p className='text-[19px] text-gray-600 font-semibold text-center'>{reviews.text}</p>
          </div>
              <div className='text-violet-400 mt-23'>
                  <FaQuoteRight />
              </div>
           
          </div>
    </div>
  )
}

export default Card
