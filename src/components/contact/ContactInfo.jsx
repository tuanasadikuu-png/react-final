import React from "react";
import { Phone, Mail, MapPin } from "lucide-react";

function ContactInfo() {
    const contactItems = [
        {
            icon: <Phone size={24} />,
            title: "Phone Number",
            detail: "+383 XX XXX XXX",
        },
        {
            icon: <Mail size={24} />,
            title: "Email Address",
            detail: "studioaksa@gmail.com",
        },
        {
            icon: <MapPin size={24} />,
            title: "Our Location",
            detail: "Vushtrri, Kosovo",
        },
    ];

    return (
        <section className="bg-[#f8f5ef] py-20 px-6">
            <div className="max-w-6xl mx-auto">

                <div className="text-center mb-14">
                    <p className="text-[#a8895c] uppercase tracking-[4px] text-sm mb-4">
                        Contact Information
                    </p>

                    <h2 className="text-4xl font-serif text-[#49382e]">
                        We'd Love to Hear From You
                    </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {contactItems.map((item, index) => (
                        <div
                            key={index}
                            className="bg-white p-10 text-center shadow-sm hover:shadow-md transition duration-300"
                        >
                            <div className="text-[#a8895c] flex justify-center mb-5">
                                {item.icon}
                            </div>

                            <h3 className="font-serif text-2xl text-[#49382e] mb-3">
                                {item.title}
                            </h3>

                            <p className="text-[#81746a]">
                                {item.detail}
                            </p>
                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
}

export default ContactInfo;
