import React from 'react'
import './contact.css'
import theme_pattern from '../../assets/theme_pattern.svg'
import mail_icon from '../../assets/mail_icon.svg'
import call_icon from '../../assets/call_icon.svg'

const Contact = () => {
    return (
        <div className='contact'>
            <div className='contact-title'>
                <h1>Contact Me</h1>
                <img src={theme_pattern} alt="" />

            </div>
            <div className="contact-section">
                <div className="contact-details">
                    <h2>Get in Touch</h2>
                    <p><img src={mail_icon} alt="" />  <span><a mailto="9kVYt@example.com">9kVYt@example.com</a></span></p>
                    <p><img src={call_icon} alt="" />  <span>+123 456 7890</span></p>
                    <p>LinkedIn: <span><a href="https://www.linkedin.com/in/swagata-chatterjee-123456789/">linkedin.com/in/swagata-chatterjee</a></span></p>
                    <p>GitHub: <span><a href="https://github.com/SwagataChatterjee">github.com/SwagataChatterjee</a></span></p>
                </div>
                <div className="contact-form">
                    <h2>Contact Form</h2>
                    <form action="https://formspree.io/f/your-form-id" method="POST" className='contact-form-element'>
                        <label htmlFor="name">Name:</label>
                        <input type="text" id="name" name="name" required />

                        <label htmlFor="email">Email:</label>
                        <input type="email" id="email" name="email" required />

                        <label htmlFor="message">Message:</label>
                        <textarea id="message" name="message" rows="5" required></textarea>

                        <button type="submit">Send Message</button>
                    </form>
                </div>
            </div>

        </div>
    )
}

export default Contact