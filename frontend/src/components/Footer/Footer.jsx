import React from 'react'
import './Footer.css'
import { assets } from '../../assets/assets'
const Footer = () => {
  return (
    <div className='footer' id='footer'>
      <div className="footer_content">
        <div className="footer_content_left">
        <img src={assets.logo} alt="" srcset="" />
        <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Cumque ducimus dignissimos culpa minus qui id nostrum cupiditate quasi dolores harum aliquam necessitatibus illum eligendi unde eos, sint possimus nam, magnam beatae facilis eius assumenda aut debitis ullam. Qui ab at quae eius ullam, officia pariatur!</p>
        <div className="footer_social_icons">
            <img src={assets.facebook_icon} alt="" />
            <img src={assets.twitter_icon} alt="" />
            <img src={assets.linkedin_icon} alt="" />
        </div>
        </div>
        <div className="footer_content_center">
        <h2>Company</h2>
        <ul>
            <li>Home</li>
            <li>About Us</li>
            <li>Delivery</li>
            <li>Privacy policy</li>
        </ul>
        </div>
        <div className="footer_content_right">
            <h2>Get in touch</h2>
            <ul>
                <li>+44-222-333-4444</li>
                <li>Contact@tomato.com</li>
            </ul>
        </div>
      </div>
      <hr />
      <p className="footer-copyright">Copyright © 2025 Tomato.com - All Rights Reserved.</p>
    </div>
  )
}

export default Footer
