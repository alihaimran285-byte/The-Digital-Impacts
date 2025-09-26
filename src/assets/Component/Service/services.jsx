import React from "react";
import './services.css'
import star from '../../../assets/image/star-logo.png'
import graphic from '../../../assets/image/graphic-logo.png'
import rocket from '../../../assets/image/rocket-logo.png'
import writer from '../../../assets/image/writer-logo.png'
import leaf from '../../../assets/image/leaf-logo.png'
import bulid from '../../../assets/image/build-in.png'
import education from '../../../assets/image/education-write.png'
import commerce from '../../../assets/image/commerce-study.png'
import hospital from '../../../assets/image/hospital-line.png'
import health from '../../../assets/image/health-care.png'
import fintech from '../../../assets/image/fintech-out.png'
const Service = () => {
    return (
        <>
            <div className="services-container">
                <div className="services-title">
                    <h2>We
                        <span>Provide</span>
                        The Best
                        <br />
                        Service with
                        <span>Our</span><br />
                        <span>Developer</span>
                    </h2>
                </div>
                <div className="service-card">
                    <div className="service-card-item">
                        <h3>Digital Marketing</h3>
                        <h2><img src={star} alt="" /></h2>
                        <p>
                            The <span>Digital Impact</span> have <br />
                            compiled a list of the best <br />
                            digital marketing companies in <br />
                            the world
                        </p>
                    </div>
                    <div className="service-card-item">
                        <h3>Web Development</h3>
                        <h2><img src={rocket} alt="" /></h2>
                        <p>
                            The Web design services <br />
                            the process of user interface <br />
                            <span>(UI)</span> and user experience <span>(UX)</span> <br />
                            design of any web-based <br /> solution.
                        </p>
                    </div>
                    <div className="service-card-item">
                        <h3>Graphic Designing</h3>
                        <h2><img src={graphic} alt="" /></h2>
                        <p>
                            Create visual concepts to <br />
                            communicate ideas that <br />
                            inspire and captivate <br />
                            consumers, creative thinking, <br />
                            an aptitude towards art and<br />
                            design
                        </p>
                    </div>
                </div>
                <div className="service-card-2">
                    <div className="service-card-item">
                        <h3>Content Writter</h3>
                        <h2><img src={writer} alt="" /></h2>
                        <p>
                            That <span>content</span> can include blog <br />
                            posts, video or podcast scripts, <br />
                            ebooks or whitepapers, press <br />
                            releases, product category <br />
                            descriptions, landing page or<br />
                            social media
                        </p>
                    </div>
                    <div className="service-card-item">
                        <h3>SEO</h3>
                        <h2><img src={leaf} alt="" /></h2>
                        <p>
                            Help search engines find, <br />
                            crawl, and index your content <br />
                            efficiently. The website can <br />
                            become easily findable, more  <br />
                            relevant and popular towards<br />
                            user search querie.
                        </p>
                    </div>
                </div>
                <div className="industry-section">
                    <h1>Industries We
                        <br />
                        <span>Work With</span>
                    </h1>
                    <p>We work as a technology partner for various industries <br />
                        Our expertise can be applied to the specific demands <br />
                        and nuances in your industry</p>
                </div>
                <div className="industry-img">
                    <div>
                        <img src={bulid} alt="" />
                        <h4>REAL ESTATE</h4>
                    </div>
                    <div>
                        <img src={education} alt="" />
                        <h4>EDUCATION</h4>
                    </div>
                    <div>
                        <img src={commerce} alt="" />
                        <h4>COMMERCE</h4>
                    </div>
                </div>
                 <div className="industry-img">
                    <div>
                        <img src={hospital} alt="" />
                        <h4>HOSPITALITY</h4>
                    </div>
                    <div>
                        <img src={health} alt="" />
                        <h4>HEALTHCARE</h4>
                    </div>
                    <div>
                        <img src={fintech} alt="" />
                        <h4>FINTECH</h4>
                    </div>
                </div>

            </div>

        </>
    )
}
export default Service;