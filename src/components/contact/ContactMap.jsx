
import React from "react";

function ContactMap() {
    return (
        <section className="bg-white py-20 px-6">
            <div className="max-w-6xl mx-auto">

                <div className="text-center mb-12">
                    <p className="text-[#a8895c] uppercase tracking-[4px] text-sm mb-4">
                        Find Our Studio
                    </p>

                    <h2 className="text-4xl md:text-5xl font-serif text-[#49382e]">
                        Visit Studio Aksa
                    </h2>

                    <p className="text-[#81746a] mt-5">
                        We look forward to welcoming you.
                    </p>
                </div>

                <div className="w-full h-[400px] border-4 border-[#f8f5ef] shadow-sm">
                    <iframe
                        title="Studio Aksa Location"
                        src="https://www.google.com/maps?q=Vushtrri,Kosovo&output=embed"
                        width="100%"
                        height="100%"
                        style={{ border: 0 }}
                        allowFullScreen=""
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                    ></iframe>
                </div>

            </div>
        </section>
    );
}

export default ContactMap;