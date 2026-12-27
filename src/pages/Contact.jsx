import React from 'react'
import ContactHero from '../components/contact/ContactHero'
import ContactInfo from '../components/contact/ContactInfo'
import ContactForm from '../components/contact/ContactForm'
import ContactMap from '../components/contact/ContactMap'


function Contact() {
    return (
        <>
            <ContactHero />
            <ContactInfo />
            <ContactForm />
            <ContactMap />
        </>
    );
}

export default Contact;
