import React from 'react'
import { FaFilter } from "react-icons/fa";
import './style/menuheader.css'
export const MenuHeader = ({title , count , filter , setfilter}) => {
   
    const handleclick = ()=>{
   
if(filter){
    setfilter(false);

}
else{
    setfilter(true);
}
    }
  return (
    <div className='maindiv'>
        <h2>{title}({count})</h2>
      
        <h3 onClick={handleclick}>{filter ? 'Hide Filter'  : 'Show Filter'} &nbsp; <FaFilter />
</h3>
    </div>
  )
}
