import '../components/style/contact.css'
import {MdMessage} from "react-icons/md"
import { FiPhone } from "react-icons/fi";
import { IoMdMail } from "react-icons/io";
import service from '../service.svg'
import { useState } from 'react';
import { submitContactMessage } from '../api/contactApi';

function Contact(){

  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  async function handleclick(e){
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      setStatus('Please fill in all fields.');
      return;
    }
    setLoading(true);
    setStatus('');
    try {
      await submitContactMessage(form);
      alert("Form Submitted Sucessfully");
      setForm({ name: '', email: '', message: '' });
    } catch (error) {
      setStatus(error.response?.data?.message || 'Something went wrong, please try again.');
    } finally {
      setLoading(false);
    }
  }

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
 <form onSubmit={handleclick}>

    <label htmlFor='name'>Name</label>
  <input className='name' type="text" name="name" value={form.name} onChange={handleChange} />


  <label htmlFor="Email">Email</label>
  <input className="Email" type="email" name="email" value={form.email} onChange={handleChange} />


  <label htmlFor="txtarea">Text Area</label>
<textarea  id="text" name="message" rows="10" value={form.message} onChange={handleChange}></textarea>

{status && <p style={{ color: 'red' }}>{status}</p>}

<button className='submit' type="submit" disabled={loading}>{loading ? 'Submitting...' : 'Submit'}</button>
</form>
</div>


</div>


<div className='div2'>
<img className='service'src={service}  />
</div>


</div>

</div>
)


}
export default Contact;
