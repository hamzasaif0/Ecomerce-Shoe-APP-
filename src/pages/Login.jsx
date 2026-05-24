import React from "react";
import "../components/style/login.css";
import { InputField } from "../components/InputField";
import { MdEmail } from "react-icons/md";
import { IoLockClosedSharp } from "react-icons/io5";
import { Link } from "react-router-dom";
import { FaFacebook, FaInstagram } from "react-icons/fa";
export const Login = () => {
  return (
    <div className="mainouterlogin">
    <div className="main-login1">
      <div className="login-img1"></div>
    <div className="login-form1">
  <img
    src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAJQAAACUCAMAAABC4vDmAAAAY1BMVEX///8AAADv7+/6+vr29vakpKTNzc3g4ODS0tKxsbGDg4N4eHiMjIzj4+NTU1PX19fBwcEqKiq4uLgjIyNERERycnKbm5szMzMdHR1fX18ODg45OTmqqqoXFxdtbW2VlZVLS0tjH++ZAAACWElEQVR4nO3Y6XaqMBQFYAJhCiBhEoEqvv9TFqxU0ICSoXfdtfb32xx2M/WAZQEAAAAAAAAAAAAAAAAAAMA6h7PkX2dYsD33SiJv7zDH3F9h501JyHH/A5zYMRDHshIeD4HIIZcZfHR1x7EsmvZNPSRqLymVGe8RzavnBF/RiYzqXrK0nzGdgWxelT+JSBnasmVKIrXmIrbXN2QScflCPSFSi/6M+m5Tt1OiLPYVanFCOvVESRh35KH8kl63ER3nWSmPY3txV8wSnRtP8YZhQ5WjwvjArTKyEAdqiSwrH8uEcmNpkl+ydpmodJXW7cY5j5VkDh/l/YE8O3AdR4bdau1dPjt1r+1Louyict4e0vuFsmeMH0bXl0CEFL2eSJZ1r158+HMn4VEtCERII7ktBfhUM/3k10F/KYSJSKV6BczQ351avfmlnYaNOM9w3nr18zbDH5W3ukLK2eF1W9/V8v9yxcpZ8ZVdmnh9t5ZnuLor5XvyWTCvnwnmKnGrjUTD1f3RVtyHLR/B5pPl+DkTJ5kcQhMdtP08C1mU/+yPsSkSn/xHJE/zVrrjwqedi/N2nEFt7g3uzfKsyo5mJulmcw+vqrR1ziL0JBGJpWbeDyf+6n24Rker9Ia3M9KVG4+0M9SJab+6hXYsX2fyvC18vNGb3OzmXljtReaKyvB5eyK+0RdKia9KauibqWr/dN0myWamePfXQD2CtVagVfwUoCR5fZ0cRZ6WrzDSwpemqjHSvO1jh7NOvYhyXW+Uqih3YxbHrqFmEgAAAAAAAAAAAAAAAAAA4H/1DbjsFlF61I09AAAAAElFTkSuQmCC"
    alt="logo"
  />

  <div className="input-group">
    <input type="email" name="email" required />
    <label><MdEmail /> Email</label>
  </div>

  <div className="input-group">
    <input type="password" name="password" required />
    <label><IoLockClosedSharp /> Password</label>
    
  </div>
 <div className="login-actions">
  <button className="login-btn">Login</button>
  <Link to="/forgot-password" className="forgot-link">
    Forgot password?
  </Link>
  
</div>
 <div className="login-footer">
          <p>Follow us on:</p>
          <div className="social-icons">
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer">
              <FaFacebook />
            </a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">
              <FaInstagram />
            </a>
          </div>
        </div>
</div>

    </div>
    </div>
  );
};
