import React from "react";
import { Link } from "react-router-dom";
// import { Container } from "react-bootstrap";
import Headers from "./Headers";
import Footer from "./Footer";

function Home() {
  return (
    <body>
      <>
        
          <Headers />
         {/* Main Section Start  */}
    <section className="section clearfix my-5">
    <div className="container">
      <div className="intro">
        <img className="intro-img img-fluid mb-3 mb-lg-0 rounded" src={require("./img/img2.jpg")} alt="..." />
        <div className="intro-text left-0 text-center bg-faded p-5 rounded">
          <h2 className="section-heading mb-4">
            <span className="section-heading-upper">Fresh Coffee</span>
            <span className="section-heading-lower">Worth Drinking</span>
          </h2>
          <p className="mb-3">Every cup of our quality artisan coffee starts with locally sourced, hand picked ingredients. Once you try it, our coffee will be a blissful addition to your everyday morning routine - we guarantee it!</p>
          <div className="intro-button mx-auto"><button className="btn-xl">Visit Us Today!</button></div>
        </div>
      </div>
    </div>
</section>

<section className="section cta">
  <div className="container">
    <div className="row">
      <div className="col-xl-9 mx-auto">
        <div className="cta-inner bg-faded text-center rounded">
          <h2 className="section-heading mb-4">
            <span className="section-heading-upper">Our Promise</span>
            <span className="section-heading-lower">To You</span>
          </h2>
          <p className="mb-0">When you walk into our shop to start your day, we are dedicated to providing you with friendly service, a welcoming atmosphere, and above all else, excellent products made with the highest quality ingredients. If you are not satisfied, please let us know and we will do whatever we can to make things right!</p>
        </div>
      </div>
    </div>
  </div>
</section>


{/* Main Section End  */}

      <Footer 
        aboutText="Fresh beans. Cozy vibes. Toroni is your coffee destination."
        locationName="Ahmedabad, India"
        mapLink="https://maps.app.goo.gl/V3KumFsVcdgX8ZkH6"
        phone="+1 234 567 890"
        email="info@toronicoffee.com"
        instagram="https://instagram.com/toronicoffee"
        whatsapp="https://wa.me/919876543210"
        facebook="https://facebook.com/toronicoffee"
        brandName="Toroni Coffee"
        year={2025}
      />
      </>
    </body>
  );
}

export default Home;
