import React from 'react'

const RigthCardContent = (props) => {
  console.log(props.tag)
  return (
   <div className='absolute left-0 top-0 h-full w-full p-8   flex flex-col  justify-between'>
        <h1 className='h-12 w-12 bg-white  text-xl font-semibold rounded-full flex justify-center items-center'>{props.idx+1}</h1>
        <div>
          <p className='text-xl leading-normal text-shadow-2xs text-white font-bold mb-10'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Itaque pariatur maiores natus, molestias odio modi.</p>
          <div className='flex justify-between'>
          <button style={{backgroundColor:props.color}} className=' text-white font-medium px-6 py-2 rounded-full'>{props.tag}</button>
          <button className='bg-blue-600 text-white font-medium px-3 py-2 rounded-full'><i className="ri-arrow-right-line"></i></button>
        </div>
        
        </div>
      
        </div> 
  )
}

export default RigthCardContent
