import React from 'react'
import '../components/style/joinus.css'
import { Expertcomponent } from '../components/Expertcomponent'
import { FAQAccordion } from '../components/Accordion'
import { useNavigate } from 'react-router-dom'
export const Joinus = () => {
  const navigate = useNavigate();
  return (
    <div className='rootdiv'>
        <div className='landscape'>
          <h1>IT'S BETTER AS <br/> A MEMBER</h1>
          <p>Move , Shop , Customize and Celebrate with the best of Nike</p>
          <button className='btnland' onClick={()=>navigate('/signup')}> Sign Up</button>
        </div>
        <div className='title-container'>
    <h1>Member Benefits</h1>
  </div>
     
   <div className='pic3'>

    
    <div className='img2'>
<h4>SNKRS</h4>
<h3>You Ultimate Sneaker Community</h3>
  <button className='btn-img'>Explore</button>
    </div>
    <div className='img3'>
        <h4>Nike By You</h4>
        <h3>You Customization Service</h3>
        <button className='btn-img'>Celebrate</button>
    </div>
    <div className='img1'>
<h4>Nike Run Club</h4>
<h3>Lets Run Together</h3>
<button className='btn-img'>Explore</button>
    </div>
    
    </div> 
     <div className='title-container'>
    <h1>Members Also Gets</h1>
  </div>
  <div className='memberdetail'>
  
    <Expertcomponent heading={'Nike Expert'} para={'Member can get Sports and Style advice from Nike Experts'}/>
    <Expertcomponent heading={'Member Experiences'} para={'Join our Community for Live Events'}/>
    <Expertcomponent heading={'Reciept Less Returns'} para={'Return or Replace reciptsless and free in Store or in App'}/>
    <Expertcomponent heading={'Wear Test'} para={'Not Sure What Suits? Try it for 60 days'}/>
    <Expertcomponent heading={'Free Shipping'} para={'Member score free delivery on every $50+ shoping'}/>
    
  </div>
  <div className='img4'>

  </div>
 
  <div className='accordion'>
    
     <FAQAccordion/>
  </div>
    </div>
  )
}
