import React from 'react'
import Headers from './Headers'
import Footer from './Footer'

function Store() {
    return (
        <div>
              <Headers/>

              {/* Store Section Start*/}

            <section className="page-section cta my-5">
  <div className="container">
    <div className="row">
      <div className="col-xl-9 mx-auto">
        <div className="cta-inner bg-faded text-center rounded">
          <h2 className="section-heading mb-5">
            <span className="section-heading-upper">Come On In</span>
            <span className="section-heading-lower">We're Open</span>
          </h2>
          <ul className="list-unstyled list-hours mb-5 text-left mx-auto">
            <li className="list-hours-item d-flex">
              Sunday
              <span className="ms-auto">Closed</span>
            </li>
            <li className="list-hours-item d-flex">
              Monday
              <span className="ms-auto">7:00 AM to 8:00 PM</span>
            </li>
            <li className="list-hours-item d-flex">
              Tuesday
              <span className="ms-auto">7:00 AM to 8:00 PM</span>
            </li>
            <li className="list-hours-item d-flex today">
              Wednesday
              <span className="ms-auto">7:00 AM to 8:00 PM</span>
            </li>
            <li className="list-hours-item d-flex">
              Thursday
              <span className="ms-auto">7:00 AM to 8:00 PM</span>
            </li>
            <li className="list-hours-item d-flex">
              Friday
              <span className="ms-auto">7:00 AM to 8:00 PM</span>
            </li>
            <li className="list-hours-item d-flex">
              Saturday
              <span className="ms-auto">9:00 AM to 5:00 PM</span>
            </li>
          </ul>
          <p className="address mb-5">
            <em>
              <strong>1116 Orchard Street</strong>
              <br />
              Ahmedabad,Gujarat
            </em>
          </p>
          <p className="mb-0">
            <small><em>Call Anytime</em></small>
            <br />
            (317) 585-8468
          </p>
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

export default Store
