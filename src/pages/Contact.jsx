import '../components/style/contact.css'
import {MdMessage} from "react-icons/md"
import { FiPhone } from "react-icons/fi";
import { IoMdMail } from "react-icons/io";
import service from '../service.svg'
import { useState,useEffect } from 'react';
function Contact(){
    
 
function handleclick(){
    let a = document.querySelector(".name");
    let b = document.querySelector(".Email");
    let c = document.querySelector("#text");

let todo={
    name: a.value,
    email: b.value,
    textarea:c.value
}
// console.log(todo);
settext([...text,todo]);
alert("Form Submitted Sucessfully");
b.value ="";
a.value="";
c.value="";


}
let initdo;
if(localStorage.getItem("text")===null){
initdo=[];
}
else{
    initdo = JSON.parse(localStorage.getItem("text"));
}
// function del(){
//    settext(text.filter((e)=>{
//             return e.name!="hello";
//         }))
//     }
    const [text,settext]=useState(initdo);
   useEffect(() => {
        localStorage.setItem("text",JSON.stringify(text))
        console.log(text);
     
    }, [text]);

return(
    <div className='Div'>
        <hr />
<div className="written">
<h1>Contact Us</h1>
<p>LET’S CONNECT: WE’RE HERE TO HELP, AND WE’D LOVE TO HEAR FROM YOU! WHETHER YOU HAVE A QUESTION, COMMENT, OR JUST WANT TO CHAT , YOU CAN REACH OUT TO US THROUGH THE CONTACT FORM OF THIS PAGE, OR BY PHONE, EMAIL, OR SOCIAL MEDIA</p>
</div>
<div className="Form">
    <div className='div1'>
    <div className="buttons">
    <button className="support"><MdMessage/> Via Support Chat</button>
     <button  className="support"><FiPhone />Via Phone Call</button>
     </div>
     <button className="viaemail"><IoMdMail />Via Email form</button>
     <div className="forminput">
 <form >
    
    <label htmlFor='name'>Name</label>
  <input className='name'type="Text"  />
  
 
  <label htmlFor="Email">Email</label>
  <input className="Email" />


  <label htmlFor="txtarea">Text Area</label>
<textarea  id="text" rows="10" ></textarea>

</form>
</div>


</div>


<div className='div2'>
<img className='service'src={service}  />
</div>


</div>
<div className='btndiv'>
    <button className='submit' onClick={handleclick}>Submit</button>
</div>

</div>
)


}
export default Contact;