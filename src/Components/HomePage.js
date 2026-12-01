import React from 'react'
import { Link } from "react-router-dom";
import Form from "./Form.js"
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {faLocationDot, faPhone, faEnvelope} from '@fortawesome/free-solid-svg-icons'
import Churches from "./Churches.js"
import leadership from "../img/Leadership.png"
import wbab from "../img/Western Baptist Association Building.png"

import "./HomePage.css"

function HomePage() {
  return (
    <div className='hpContainer'>
        <div className='hpWelcome'>
            <div className='hpw-text-container'>
                <h1>Western Baptist Association</h1>
                <p>We exists to strengthen and encourage local churches through biblical resources, ministry partnerships, leadership development, and cooperative efforts to fulfill the Great Commission.</p>
                <Link to={'/churches'} className='hp-link welcome'>Explore Churches</Link>
            </div>
        </div>
        <div className='hp-Association'>
            <img src={wbab} alt = 'association building' />
            <p>To see every affiliated church strengthened, every believer equipped, and every community reached with the Gospel of Jesus Christ.</p>
        </div>
        <div className='hpGiving-container'>
            <h2>GIVE</h2>
            <h3>Thank you for your generosity</h3>
            <p>Simple and secure giving. Give one-time or schedule recurring giving using the options below.</p>
            <a href="https://www.zeffy.com/en-US/donation-form/37e49591-4686-45ff-85fa-245f8f9008e6" target='_blank'>Give Online Now</a>
        </div>
        <div className='lesson-main-verse-container lmvc-evangelism'>
            <div className='lesson-main-verse'>
                <div className='lesson-main-verse-box'></div>
                <p className='lesson-main-verse-p'>"And Jesus came and said to them, 'All authority in heaven and on earth has been given to me. Go therefore and make disciples of all nations, baptizing them in the name of the Father and of the Son and of the Holy Spirit, teaching them to observe all that I have commanded you. And behold, I am with you always, to the end of the age.'” <br/> Matthew 28:18-20</p>
            </div>
        </div>
        <div className='hpStaff-container'>
            <h2>Our Staff</h2>
            <p>A great staff provides great service. If you haven't already, take a moment to meet our staff</p>
            <Link to={'/staff'} className='hp-link staff'>Meet Our Staff</Link>
        </div>
        {/* <div className='hpEvents-container'>
            <h2> Events</h2>
            <p>Checkout what is happening around you so that you stay connected.</p>
            <Link to={'/events'} className='hp-link events'>Upcoming Events</Link>
        </div> */}
        <div className='hpConnection-container'>
            <Form />
        </div>
    </div>
  )
}

export default HomePage