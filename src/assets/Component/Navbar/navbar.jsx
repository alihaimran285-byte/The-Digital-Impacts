import React from "react";
import './navbar.css'
import digital from '../../../assets/image/digital-logo.png'
import { Link } from "react-router-dom";
const Navbar = () => {
    return (
        <>
            <div className="container">
<div className="navbar">
    <img src={digital} alt="digital" />
    <ul>
        <li><Link to="/">Home</Link></li>
        <li><Link to="/service">Service</Link></li>
        <li><Link to="/about">AboutUs</Link></li>
        <li><Link to="/portfolio">Portfolio</Link></li>
    </ul>
     <Link to="/contact"><button className="button-up">Contact Us</button></Link>
</div>
            </div>
        </>
    )
}
export default Navbar;