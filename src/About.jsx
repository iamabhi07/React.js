import React from 'react'
import Headers from './Headers'
import Footer from './Footer'

function About() {
    return (
        <div>
            <Headers/>

            {/* About Main Section  */}
          <section className="section about-heading">
  <div className="container">
    <img className="img-fluid rounded about-heading-img mb-3 mb-lg-0" src={require("./img/img3.jpg")} alt="..." />  
    <div className="about-heading-content">
      <div className="row">
        <div className="col-xl-9 col-lg-10 mx-auto">
          <div className="bg-faded rounded p-5">
            <h2 className="section-heading mb-4">
              <span className="section-heading-upper">Strong Coffee, Strong Roots</span>
              <span className="section-heading-lower">About Our Cafe</span>
            </h2>
            <p>Founded in 1987 by the Hernandez brothers, our establishment has been serving up rich coffee sourced from artisan farmers in various regions of South and Central America. We are dedicated to travelling the world, finding the best coffee, and bringing back to you here in our cafe.</p>
            <p className="mb-0">
              We guarantee that you will fall in
              <em>lust</em>
              with our decadent blends the moment you walk inside until you finish your last sip. Join us for your daily routine, an outing with friends, or simply just to enjoy some alone time.
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>

            {/* <Footer/> */}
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
            
        </div>
    )
}

export default About
