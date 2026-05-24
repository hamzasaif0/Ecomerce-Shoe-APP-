import React from 'react'
import'./style/expert.css'
export const Expertcomponent = ({heading,para}) => {
  return (
   <div className='expert'>
    <h2>{heading}</h2>
    <p>{para}</p>

   </div>
  )
}
