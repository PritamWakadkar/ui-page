import React from 'react'
import RightCard from './RightCard.jsx'

const RightConent = (props) => {

  
  return (
    <div id='right' className='h-full flex flex-nowrap gap-10 overflow-x-auto rounded-4xl w-3/4 p-6  '>
 {props.users.map(function(elem,idx){
  return <RightCard img={elem.img} key={idx} idx={idx} tag={elem.tag} color={elem.color} />
 })}
    </div>
  )
}

export default RightConent
