import React from 'react'
import ContactHero from '../components/contact/ContactHero'
import ContactInfo from '../components/contact/ContactInfo'
import ContactForm from '../components/contact/ContactForm'
import ContactMap from '../components/contact/ContactMap'
import ContactFooter from '../components/contact/ContactFooter'


function Contact() {
    return (
        <>
            <ContactHero />
            <ContactInfo />
            <ContactForm />
            <ContactMap />
            <ContactFooter />
        </>
    );
}

export default Contact;
