import React from "react";
import './home.css'
import home from '../../../assets/image/home-image.png'
import Service  from "../Service/services";
import AboutUs from "../AboutUs/about";
import Portfolio from "../Portfolio/portfolio";
import Contact from "../Contact/contact";
const Home =()=> {
    return(
        <>
        <div className="home-container">
            <div className="home-page">
                <div className="home-right">
                    <div className="home-image"><img src={home} alt="" /></div>
                </div>
                <div className="home-left">
                  <h1>We are full Services <br />
                  <span>Digital Marketing Agency</span></h1> 
                  <h2>Welcome to the Digital Impacts</h2>
                  <div className="right-line"><hr /></div> 
                  <span>
                     We partner with our clients with a team of professionals, we are able to provide <br />
                    the best on our side. We strive to be leaders in digital marketing services worldwide <br />
                    by revolutionizing the industry and setting new standards of professionalism and success.
                  </span>
                  <div className="right-button"><button>Message us now</button></div>
                </div>
            </div>
        </div>

     <Service/>    
    <AboutUs/>
     <Portfolio/>
     <Contact/>
    

        </>
    )
}
export default Home;