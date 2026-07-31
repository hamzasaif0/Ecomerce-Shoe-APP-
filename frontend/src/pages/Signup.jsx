import React, { useContext, useState } from 'react'
import { AiOutlineEye, AiOutlineEyeInvisible } from "react-icons/ai";
import '../components/style/signup.css'
import { MdKeyboardArrowDown } from "react-icons/md";
import { useNavigate, Link } from 'react-router-dom';
import AuthContext from '../store/AuthContext';

export const Signup = () => {
  const { register } = useContext(AuthContext);
  const navigate = useNavigate();

  const [value, setValue] = useState();
  const [show, setShow] = useState(false);
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    email: "",
    firstName: "",
    lastName: "",
    day: "",
    date: "",
    year: "",
    marketingOptIn: false,
  });

  const validatePassword = (value) => {
    if (value.length < 8) {
      return "Password must be at least 8 characters long.";
    }
    if (!/[A-Z]/.test(value)) {
      return "Password must contain at least one uppercase letter.";
    }
    if (!/[0-9]/.test(value)) {
      return "Password must contain at least one number.";
    }
    return "";
  };

  const handleChange = (e) => {
    const { name, value: val, type, checked } = e.target;
    setForm({ ...form, [name]: type === 'checkbox' ? checked : val });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const passwordError = validatePassword(password);
    if (passwordError) {
      setError(passwordError);
      return;
    }

    setError("");
    setLoading(true);

    try {
      let dateOfBirth;
      if (form.year && form.date) {
        // form.date holds the month field per the original UI labels
        dateOfBirth = new Date(`${form.year}-${form.date.padStart(2, '0')}-${(form.day || '01').padStart(2, '0')}`);
      }

      await register({
        firstName: form.firstName,
        lastName: form.lastName,
        email: form.email,
        password,
        gender: value,
        dateOfBirth,
        marketingOptIn: form.marketingOptIn,
      });

      alert("Account Created Successfully!");
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || "Signup failed, please try again");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form  className='form-signup' onSubmit={handleSubmit}>
    <div className='signup-main1'>
        <div className='heading-sign1'>
            <img src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAJQAAACUCAMAAABC4vDmAAAAY1BMVEX///8AAADv7+/6+vr29vakpKTNzc3g4ODS0tKxsbGDg4N4eHiMjIzj4+NTU1PX19fBwcEqKiq4uLgjIyNERERycnKbm5szMzMdHR1fX18ODg45OTmqqqoXFxdtbW2VlZVLS0tjH++ZAAACWElEQVR4nO3Y6XaqMBQFYAJhCiBhEoEqvv9TFqxU0ICSoXfdtfb32xx2M/WAZQEAAAAAAAAAAAAAAAAAAMA6h7PkX2dYsD33SiJv7zDH3F9h501JyHH/A5zYMRDHshIeD4HIIZcZfHR1x7EsmvZNPSRqLymVGe8RzavnBF/RiYzqXrK0nzGdgWxelT+JSBnasmVKIrXmIrbXN2QScflCPSFSi/6M+m5Tt1OiLPYVanFCOvVESRh35KH8kl63ER3nWSmPY3txV8wSnRtP8YZhQ5WjwvjArTKyEAdqiSwrH8uEcmNpkl+ydpmodJXW7cY5j5VkDh/l/YE8O3AdR4bdau1dPjt1r+1Louyict4e0vuFsmeMH0bXl0CEFL2eSJZ1r158+HMn4VEtCERII7ktBfhUM/3k10F/KYSJSKV6BczQ351avfmlnYaNOM9w3nr18zbDH5W3ukLK2eF1W9/V8v9yxcpZ8ZVdmnh9t5ZnuLor5XvyWTCvnwnmKnGrjUTD1f3RVtyHLR/B5pPl+DkTJ5kcQhMdtP08C1mU/+yPsSkSn/xHJE/zVrrjwqedi/N2nEFt7g3uzfKsyo5mJulmcw+vqrR1ziL0JBGJpWbeDyf+6n24Rker9Ia3M9KVG4+0M9SJab+6hXYsX2fyvC18vNGb3OzmXljtReaKyvB5eyK+0RdKia9KauibqWr/dN0myWamePfXQD2CtVagVfwUoCR5fZ0cRZ6WrzDSwpemqjHSvO1jh7NOvYhyXW+Uqih3YxbHrqFmEgAAAAAAAAAAAAAAAAAA4H/1DbjsFlF61I09AAAAAElFTkSuQmCC" alt="" />
             <h1>Now Lets Make you Nike Member</h1>
        </div>
        <div className='email1'>
        <label >Email Adress</label>
              <input type='email' id='email' name="email" required value={form.email} onChange={handleChange} />
              </div>
              <div className='div1-1'>

<input type='text' id="name" name="firstName" required placeholder='FirstName*' value={form.firstName} onChange={handleChange} />
<input type='text' id="lname" name="lastName" required placeholder='LastName*' value={form.lastName} onChange={handleChange} />
              </div>
            <div className="password-wrapper1">
  <input
    type={show ? "text" : "password"}
    id="password"
    name="password"
    placeholder="Password*"
    value={password}
    onChange={(e) => {
      setPassword(e.target.value);
      setError(validatePassword(e.target.value));
    }}
  />

  <span
    className="eye-icon1"
    onClick={() => setShow(!show)}
  >
    {show ? <AiOutlineEyeInvisible /> : <AiOutlineEye />}
  </span>
</div>


{error && <p className="password-error1">{error}</p>}

                <div className='dropdown1'>
      <label>Select Prefrence </label>
      <select
        value={value??''}
        onChange={(e) => setValue(e.target.value)}

      >
     =<option value="" hidden></option>
        <option value="Male">Male</option>
        <option value="Female">Female</option>


      </select>
       <MdKeyboardArrowDown className="dropdown-icon1" />
    </div>

    <div className='dob1'>
        <div className='dobin1'>
      <label>Date of Birth</label>
      </div>
      <div className='dobin2-1'>
       <input type="text" id="day" name='day' placeholder='Day*' value={form.day} onChange={handleChange} />
   <input type="text" id="date" name='date' placeholder='Month*' value={form.date} onChange={handleChange} />
      <input type="text" id="year" name='year' placeholder='year*' value={form.year} onChange={handleChange} />
      </div>
      <p>Get a Nike Reward on your birthday</p>
    </div>


           <div className='check1'>
  <input type="checkbox" required />
 <p> I agree to the terms and conditions</p>
</div>
   <div className='check1'>
  <input type="checkbox" name="marketingOptIn" checked={form.marketingOptIn} onChange={handleChange} />
 <p> Signup to get update on Nike thrugh Email</p>
</div>
<button type="submit" disabled={loading}>{loading ? 'Creating account...' : 'Create Account'}</button>
<p style={{ marginTop: '10px', fontSize: '0.9rem' }}>
  Already have an account? <Link to="/login">Login</Link>
</p>
    </div>
    </form>
  )
}
