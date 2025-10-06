import React from 'react'

function Cards({ heading, img, paragraph }) {
  return (
    <>
      <div>
        <div className="h-90 mx-auto m-10 w-[80%] border border-gray-300 rounded-2xl">
          <img className="w-full h-[40%] object-cover rounded-2xl" src={img} alt="img"/>

          <h1 className="text-black font-bold text-5xl text-center pb-3">
            {heading}
          </h1>

          <p className="text-center text-gray-600 pb-3">
            {paragraph}
          </p>
    
       <button className="block mx-auto max-w-full border border-gray-600 bg-black text-white px-4 py-2 rounded-2xl hover:bg-white hover:text-gray-700">
        Explore More
      </button>

 
        </div>
      </div>
    </>
  )
}

export default Cards
