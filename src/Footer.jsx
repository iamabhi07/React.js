import React from 'react';
import { CiLocationArrow1 } from "react-icons/ci";
import { FiPhone } from "react-icons/fi";
import { VscMail } from "react-icons/vsc";
import { FaInstagram } from "react-icons/fa6";
import { FaWhatsapp } from "react-icons/fa";
import { SlSocialFacebook } from "react-icons/sl";


function Footer({
  aboutText = "Fresh beans. Cozy vibes. Toroni is your coffee destination.",
  locationName = "Ahmedabad, India",
  mapLink = "https://maps.app.goo.gl/V3KumFsVcdgX8ZkH6",
  phone = "+1 234 567 890",
  email = "info@toronicoffee.com",
  instagram = "https://instagram.com/yourcoffeepage",
  whatsapp = "https://wa.me/1234567890",
  facebook = "https://facebook.com/yourcoffeepage",
  brandName = "Toroni Coffee",
  year = new Date().getFullYear()
}) {
  return (
    <footer className="coffee-footer pt-5 pb-3">
      <div className="footer-top">
        <div className='col-md-4 mb-4'>
          <h3 style={{color:'#e6a756'}}>About Us</h3>
          <p style={{ color: '#ffccbc' }}>{aboutText}</p>
        </div>
        <div>
          <h3 className="col-md-4 mb-4" style={{color:'#e6a756'}}>Contact </h3>
          <p><CiLocationArrow1 style={{color:'rgba(230, 167, 86, 0.9)',fontSize:'26px'}}/> <a href={mapLink} target="_blank" rel="noopener noreferrer">{locationName}</a></p>
          <p><FiPhone style={{color:'rgba(230, 167, 86, 0.9)',fontSize:'22px'}}/> <a href={`tel:${phone.replace(/\s+/g, '')}`}>{phone}</a></p>
          <p><VscMail style={{color:'rgba(230, 167, 86, 0.9)',fontSize:'22px'}}/> <a href={`mailto:${email}`}>{email}</a></p>
        </div>
        <div>
          <h3 className="col-md-4 mb-4" style={{color:'#e6a756'}}>Follow Us</h3>
          <p>
            <a href={instagram} target="_blank" rel="noopener noreferrer"><FaInstagram style={{color:'rgba(230, 167, 86, 0.9)',fontSize:'18px'}}/> Instagram</a><br />
            <a href={whatsapp} target="_blank" rel="noopener noreferrer"><FaWhatsapp style={{color:'rgba(230, 167, 86, 0.9)',fontSize:'18px'}}/> WhatsApp</a><br />
            <a href={facebook} target="_blank" rel="noopener noreferrer"><SlSocialFacebook style={{color:'rgba(230, 167, 86, 0.9)',fontSize:'18px'}}/> Facebook</a>
          </p>
        </div>
      </div>
      <div className="footer-bottom pt-3 mt-3">
        <p style={{ color: '#e6a756' }}>{brandName} {year}. All rights reserved.</p>
        <a href="#">↑ Back to Top</a>
      </div>
    </footer>

  );
}

export default Footer;
