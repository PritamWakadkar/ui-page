import React from 'react'
import RigthCardContent from './RigthCardContent'

const RightCard = (props) => {
    
  
  return (
    <div className='h-full w-80 rounded-4xl shrink-0 overflow-hidden relative  '>
          <img className='h-full w-full object-cover' src={props.img} alt="logo" />
        
       <RigthCardContent tag={props.tag} idx={props.idx} color={props.color} />

       
    </div>
  )
}

export default RightCard
