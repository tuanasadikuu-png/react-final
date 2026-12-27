import React, { useState } from "react";

function ContactForm() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        subject: "",
        message: "",
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        alert("Thank you! Your message has been received.");

        setFormData({
            name: "",
            email: "",
            subject: "",
            message: "",
        });
    };

    return (
        <section className="bg-[#f8f5ef] py-20 px-6">
            <div className="max-w-4xl mx-auto">

                <div className="text-center mb-12">
                    <p className="text-[#a8895c] uppercase tracking-[4px] text-sm mb-4">
                        Send Us a Message
                    </p>

                    <h2 className="text-4xl md:text-5xl font-serif text-[#49382e] mb-5">
                        Get in Touch
                    </h2>

                    <p className="text-[#81746a]">
                        Have a question? We would love to hear from you.
                    </p>
                </div>

                <form
                    onSubmit={handleSubmit}
                    className="bg-white p-8 md:p-12 shadow-sm space-y-6"
                >

                    <div className="grid md:grid-cols-2 gap-6">
                        <div>
                            <label className="block text-[#49382e] text-sm mb-2">
                                Your Name
                            </label>

                            <input
                                type="text"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                placeholder="Enter your name"
                                required
                                className="w-full border border-[#e4ddd3] px-4 py-3 outline-none focus:border-[#a8895c]"
                            />
                        </div>

                        <div>
                            <label className="block text-[#49382e] text-sm mb-2">
                                Email Address
                            </label>

                            <input
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                placeholder="Enter your email"
                                required
                                className="w-full border border-[#e4ddd3] px-4 py-3 outline-none focus:border-[#a8895c]"
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-[#49382e] text-sm mb-2">
                            Subject
                        </label>

                        <input
                            type="text"
                            name="subject"
                            value={formData.subject}
                            onChange={handleChange}
                            placeholder="Enter subject"
                            required
                            className="w-full border border-[#e4ddd3] px-4 py-3 outline-none focus:border-[#a8895c]"
                        />
                    </div>

                    <div>
                        <label className="block text-[#49382e] text-sm mb-2">
                            Your Message
                        </label>

                        <textarea
                            name="message"
                            value={formData.message}
                            onChange={handleChange}
                            placeholder="Write your message here..."
                            rows="6"
                            required
                            className="w-full border border-[#e4ddd3] px-4 py-3 outline-none focus:border-[#a8895c] resize-none"
                        />
                    </div>

                    <button
                        type="submit"
                        className="bg-[#49382e] text-white px-10 py-4 uppercase tracking-[3px] text-sm hover:bg-[#a8895c] transition duration-300"
                    >
                        Send Message
                    </button>

                </form>
            </div>
        </section>
    );
}

export default ContactForm;
