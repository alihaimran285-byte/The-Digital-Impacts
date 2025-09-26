import React from "react";
import './portfolio.css'
import image from '../../../assets/image/bottom-logo.PNG'
import star from '../../../assets/image/star-1-logo.PNG'
import aws from '../../../assets/image/aws2.PNG'
import revive from '../../../assets/image/Revive.jpg'
import voeux from '../../../assets/image/Voeux.jpg'
import wase from '../../../assets/image/wase.PNG'
import king from '../../../assets/image/The-Kingz.jpg'
import uniframe from '../../../assets/image/Unifresh.jpg'
const Portfolio = () => {
    return (
        <>
        <div className="portfolio-container">
            <div className="portfolio-heading">
                <h1>Projects We've Deliverd</h1>
            </div>
            <div className="portfolio-subheading">
                <p>Over the past 10 years, we have designed and built a wide range of high-quality products from scratch. Our team has finished various web <br />
                 and mobile apps related to various spheres including e-learning, healthcare, e-commerce, advertising, augmented reality, action sports, <br />
                  finance and sharing econom</p>
            </div>
            <div className="portfolio-bottom">
                <div className="portfolio-item">
                <p>INDUSTRY</p>
                <h1>REVIVE</h1>
                <p>Revive Beauty Salon & Institute</p>
                <div className="portfolio-part">
                   <div className="portfolio-part1"> 
                    <h1><img src={image} alt="" /></h1>
                    <p>WEB DEVELOPMENT</p></div>
                     </div>
                      <div className="portfolio-part1">
                    <h1><img src={image} alt="" /></h1>
                    <p>QUAILTY ASSURANCE</p>
                </div>
                <div className="portfolio-part2">
                  <span><img src={star} alt="" /></span>
                  <span><img src={aws} alt="" /></span>  
                </div>
                </div>
                <div className="portfolio-right">
                    <img src={revive} alt="" />
                </div>
            </div>
             <div className="portfolio-bottom">
                <div className="portfolio-right">
                    <img src={voeux} alt="" />
                </div>
                <div className="portfolio-item">
                <p>INDUSTRY</p>
                <h1>Voeux</h1>
                <p>Natural Skin Care</p>
                <div className="portfolio-part">
                   <div className="portfolio-part1"> 
                    <h1><img src={image} alt="" /></h1>
                    <p>WEB DEVELOPMENT</p></div>
                     </div>
                      <div className="portfolio-part1">
                    <h1><img src={image} alt="" /></h1>
                    <p>QUAILTY ASSURANCE</p>
                </div>
                <div className="portfolio-part2">
                  <span><img src={star} alt="" /></span>
                  <span><img src={wase} alt="" /></span>  
                </div>
                </div>
                
            </div>
             <div className="portfolio-bottom">
                <div className="portfolio-item">
                <p>INDUSTRY</p>
                <h1>KINGZ</h1>
                <p>Ecommerce Website</p>
                <div className="portfolio-part">
                   <div className="portfolio-part1"> 
                    <h1><img src={image} alt="" /></h1>
                    <p>WEB DEVELOPMENT</p></div>
                     </div>
                      <div className="portfolio-part1">
                    <h1><img src={image} alt="" /></h1>
                    <p>QUAILTY ASSURANCE</p>
                </div>
                <div className="portfolio-part2">
                  <span><img src={star} alt="" /></span>
                  <span><img src={wase} alt="" /></span>  
                </div>
                </div>
                <div className="portfolio-right">
                    <img src={king} alt="" />
                </div>
                 
                
            </div>
            <div className="portfolio-bottom">
                 <div className="portfolio-right">
                    <img src={uniframe} alt="" />
                    </div>
                <div className="portfolio-item">
                <p>INDUSTRY</p>
                <h1>Unifresh</h1>
                <p>Fruit and Vegetable Retail Store</p>
                <div className="portfolio-part">
                   <div className="portfolio-part1"> 
                    <h1><img src={image} alt="" /></h1>
                    <p>WEB DEVELOPMENT</p></div>
                     </div>
                      <div className="portfolio-part1">
                    <h1><img src={image} alt="" /></h1>
                    <p>QUAILTY ASSURANCE</p>
                </div>
                <div className="portfolio-part2">
                  <span><img src={star} alt="" /></span>
                  <span><img src={aws} alt="" /></span>  
                </div>
                </div>
               
                    </div>
        </div>
    
        </>
    )
}
export default Portfolio;