import React, { useState } from "react";
import { Save, Settings } from "lucide-react";

function AdminSettings() {
    const [settings, setSettings] = useState({
        salonName: "Studio Aksa",
        email: "studioaksa@gmail.com",
        phone: "+383 44 000 000",
    });

    const handleChange = (e) => {
        setSettings({
            ...settings,
            [e.target.name]: e.target.value,
        });
    };

    const handleSave = (e) => {
        e.preventDefault();
        alert("Settings saved successfully!");
    };

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-semibold text-[#49382d]">
                    Settings
                </h1>
                <p className="text-sm text-gray-500 mt-1">
                    Manage your salon information.
                </p>
            </div>

            <div className="bg-white rounded-xl border border-[#eee5d9] p-6 max-w-2xl">
                <div className="flex items-center gap-3 mb-6">
                    <div className="bg-[#f5eee5] p-3 rounded-lg">
                        <Settings className="text-[#98785b]" />
                    </div>
                    <h2 className="text-lg font-semibold text-[#49382d]">
                        Salon Information
                    </h2>
                </div>

                <form onSubmit={handleSave} className="space-y-5">
                    {[
                        { label: "Salon Name", name: "salonName" },
                        { label: "Email Address", name: "email" },
                        { label: "Phone Number", name: "phone" },
                    ].map((field) => (
                        <div key={field.name}>
                            <label className="block text-sm font-medium text-[#49382d] mb-2">
                                {field.label}
                            </label>

                            <input
                                type="text"
                                name={field.name}
                                value={settings[field.name]}
                                onChange={handleChange}
                                className="w-full border border-[#e8dfd4] rounded-lg px-4 py-3 outline-none focus:border-[#98785b]"
                            />
                        </div>
                    ))}

                    <button
                        type="submit"
                        className="flex items-center gap-2 bg-[#98785b] text-white px-6 py-3 rounded-lg hover:bg-[#806247] transition"
                    >
                        <Save size={18} />
                        Save Changes
                    </button>
                </form>
            </div>
        </div>
    );
}

export default AdminSettings;
