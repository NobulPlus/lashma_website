import React from 'react'
import Gmaps from '../../layouts/GMaps/Gmaps'
import ContactUs from '../../layouts/Contact/Contact'
import ContactForm from '../../layouts/Contact/ContactForm'
import TelegramBanner from '../../Home/TelegramBanner'


const Contact = () => {
  return (
    <>
      {/* <Gmaps /> */}
        <div className="container">
          <ContactUs />
          <ContactForm />
        </div>
        <TelegramBanner />
    </>
  )
}

export default Contact
