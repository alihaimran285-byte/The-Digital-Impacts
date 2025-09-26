import React from "react";
import './footer.css'
import image from '../../../assets/image/usa-flag.png'
import united from  '../../../assets/image/uk-flag.png'
import canada from '../../../assets/image/canada-flag.png'

const Footer = ()=> {
    return(
        <>
        <div className="footer">
<div className="footer-content">
    <aside className="footer-aside">
        <h3>COMPANY</h3>
        <ul className="services">
            <li><a href="">About Us</a></li>
            <li><a href="">Why Choose Us</a></li>
            <li><a href="">Team</a></li>
            <li><a href="">Pricing & Plan</a></li>
            <li><a href="">Contacts</a></li>
            <li><a href="">Investor</a></li>
        </ul>
    </aside>
    <aside className="footer-aside">
        <h3>SERVICES</h3>
        <ul className="services">
            <li><a href="">Web Design & Development</a></li>
            <li><a href="">Why Choose Us</a></li>
            <li><a href="">Specialized SEO Services</a></li>
            <li><a href="">Specialized Social Services</a></li>
            <li><a href="">Specialized Graphics Services</a></li>
            <li><a href="">Investor</a></li>
        </ul>
    </aside>
    <aside className="footer-aside">
        <h3 className="red">RESOURCES</h3>
        <ul className="resources">
            <li><a href="">Portfolio</a></li>
            <li><a href="">Terms of Services</a></li>
            <li><a href="">Help & FAQ</a></li>
            <li><a href="">Contact Us</a></li>
            <li><a href="">Site map</a></li>
            <li><a href=""><button>Follow Us</button></a></li>
            <div className="logo">
                <span><i class="fa-brands fa-facebook-f"></i></span>
                <span><i class="fa-brands fa-instagram"></i></span>
                <span><i class="fa-brands fa-linkedin"></i></span>
                <span><i class="fa-brands fa-twitter"></i></span>
            </div>
        </ul>
    </aside>
</div>
        <div className="footer-middle">
<div className="footer-middle-item">
    <div className="image"><img src={image} alt="usa" /></div>
    <div className="footer-text">
    <h3>USA:</h3>
    <div className="text"><p>1st Avenue, SW, Hickory,NC, USA</p>
<p>Email: info@thedigitalimpacts.com</p></div></div>
</div>
<div className="footer-middle-item">
    <div className="image-2"><img src={united} alt="uk" /></div>
    <div className="footer-text">
    <h3>UK:</h3>
   <div className="text"> <p>Oldham Greater Manchester, United Kingdom</p> 
 <p className="page-2">Email: info@thedigitalimpacts.com</p> </div></div>
</div>
<div className="footer-middle-item">
     <div className="image"><img src={canada} alt="canada" /></div>
    <div className="footer-text">
    <h3>CANADA:</h3>
    <div className="text"><p className="page-1">92 Avenue, Surrey, BC, Canada</p>
 <p>Email: info@thedigitalimpacts.com
</p></div> </div>
</div>
        </div>
    <div className="line"><hr /></div>
    <div className="footer-bottom">
        <p> copyright © 2023 The Digital Impacts. All rights reserved.</p>
    </div>
        </div>
        </>
    )
}
export default Footer;