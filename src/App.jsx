 import React from 'react'
  import Section1 from './components/Section1/Sectionone.jsx'
  import Section2 from './components/section2/sectionTwo.jsx'
  import 'remixicon/fonts/remixicon.css'
 
 const App = () => {

  const users =[
     {
      img:'https://plus.unsplash.com/premium_photo-1663040518652-9bc24a06df88?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      intro:'',
      color:'blue',
      tag:'Satiesfied'
     },
     {
      img:'https://plus.unsplash.com/premium_photo-1661641750782-83267bc73817?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDE5fHx8ZW58MHx8fHx8',
      intro:'',
      color:'red',
      tag:'Underserved'
     },
     {
      img:'https://plus.unsplash.com/premium_photo-1661762742902-11e0bbc0b863?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDE4fHx8ZW58MHx8fHx8',
      intro:'',
      color:'orange',
      tag:'underbanked'
     },
     {
      img:'https://images.unsplash.com/photo-1517971129774-8a2b38fa128e?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fHdvcmtpbmclMjBnaXJsfGVufDB8fDB8fHww',
      intro:'',
      color:'lightblue',
      tag:'underbanked'
     },
     {
      img:'https://images.unsplash.com/photo-1765834082631-bb4373ecafef?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHx0b3BpYy1mZWVkfDh8NnNNVmpUTFNrZVF8fGVufDB8fHx8fA%3D%3D',
      intro:'',
      color:'black',
      tag:'underbanked'
     }


  ]

   return (
     <div className=''>
        <Section1  users={users}/>
        
     </div>
   )
 }
 
 export default App
 