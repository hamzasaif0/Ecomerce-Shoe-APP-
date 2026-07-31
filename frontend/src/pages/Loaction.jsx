// Location.jsx
import React from "react";

import '../components/style/location.css'
import { Link } from "react-router-dom";
const Location = () => {
  return (
    <div className="location-page">
<header className="header">
<h1>Our Location</h1>
<p>Find us easily using the map below</p>
</header>


<div className="container">
<h2>Store Information</h2>
<div className="address">
<p>
<strong>Nike Official Store</strong><br />
Mall of Lahore<br />
Lahore, Pakistan
</p>
</div>


<h2>Map</h2>
<iframe
src="https://www.google.com/maps?q=lahore,pakistan&output=embed"
loading="lazy"
title="map"
></iframe>
</div>



</div>
  );
};

export default Location;


