import React from 'react'
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {faLocationDot, faPhone, faEnvelope } from '@fortawesome/free-solid-svg-icons'
import "./Footer.css"

function Footer() {
  return (
    <div className='footer-container'>
        <div className='footer-card'>
          <div className='footer-container-section'>
            <p className='ccp'>Contact Us</p>
            <div className='fcc-contained fc-container'>
                <div className='fcc-container1 fccArt'>
                    <FontAwesomeIcon icon={faLocationDot} className='customIconFooter'/> 
                    <a href="https://www.google.com/maps/place/18+Jefferson+Pl,+Newnan,+GA+30263/data=!4m2!3m1!1s0x88f4c8f2c305e7c7:0x5cfe998b7f52db72?sa=X&ved=1t:242&ictx=111" target="_blank" rel="noreferrer" className="map-btn">18 Jefferson Pl, Newnan, GA 30263</a>
                </div>
                <div className='fcc-container1 fccArt'>
                    <FontAwesomeIcon icon={faPhone} className='customIconFooter'/>
                    <a href="tel:+17702532118">(770) 253-2118</a>
                </div>
                <div className='fcc-container1 fccArt'>
                    <FontAwesomeIcon icon={faEnvelope} className='customIconFooter'/>
                    <a href="mailto:wbachurches@gmail.com">wbachurches@gmail.com</a>
                </div>
            </div>
          </div>
          <div className='footer-container-section fr-container'>
              <p className='ccp'>Resources</p>
              <div className='fcc-contained'>
                  <div className='fcc-container2'>
                      <Link to={'/staff'} className='rcLink'>Staff</Link>
                  </div>
                  <div className='fcc-container2 '>
                    <Link to={'/churches'} className='rcLink'>Churches</Link>
                  </div>
                  {/* <div className='fcc-container2 '>
                    <Link to={'/events'} className='rcLink'>Events</Link>
                  </div> */}
                  <div className='fcc-container2 '>
                    <a href="https://www.zeffy.com/en-US/donation-form/37e49591-4686-45ff-85fa-245f8f9008e6" target='_blank' className='rcLink'>Give</a>
                  </div>
              </div>
          </div>
        </div>
        <div className='footer-links'>
          <ol>
              <li>
                <a className="FIcon fab fa-facebook-f"
                href="https://www.facebook.com/WesternBaptistAssociation"
                target="_blank"
                aria-hidden="true"
                rel="noopener noreferrer"></a>
              </li>
              <li>
                <a className="FIcon fab fa-instagram"
                href="https://www.instagram.com/western_baptist_association/"
                target="_blank"
                aria-hidden="true"
                rel="noopener noreferrer"></a>
              </li>
          </ol>
        </div>
        <div className='footer-closing'>
            <p>All Rights Reserved</p>
            <p>All Scripture is from the English Standard Version</p>
        </div>
    </div>
  )
}

export default Footer