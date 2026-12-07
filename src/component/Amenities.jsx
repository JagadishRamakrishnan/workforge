import { createElement } from "react";
import {
    Cable,
    Coffee,
    Monitor,
    Printer,
    UsersRound,
    Wifi,
} from "lucide-react";

const amenities = [
    {
        icon: Cable,
        title: "Wired Internet",
        content:
            "Reliable wired connectivity for smooth video calls, focused work, and uninterrupted access to your tools.",
    },
    {
        icon: Wifi,
        title: "High-Speed WiFi",
        content:
            "Stay connected across the workspace with fast wireless internet for your whole team.",
    },
    {
        icon: UsersRound,
        title: "Meeting Rooms",
        content:
            "Bring people together in well-equipped spaces for team discussions and client meetings.",
    },
    {
        icon: Monitor,
        title: "Ready-to-Use Workstations",
        content:
            "Settle into a workspace designed to help you get started and stay productive.",
    },
    {
        icon: Printer,
        title: "Printing & Scanning",
        content:
            "Take care of everyday document needs with convenient printing and scanning access.",
    },
    {
        icon: Coffee,
        title: "Pantry & Refreshments",
        content:
            "Take a break and recharge with convenient refreshments during your workday.",
    },
];

export default function Amenities() {
    return (
        <section className="bg-white py-10 sm:py-5">
            <div className="mx-auto max-w-7xl px-5 sm:px-8">
                <div className="mb-12 max-w-2xl">
                    <p className="mb-4 text-sm font-medium uppercase tracking-[0.3em] text-[#eea159]">
                        Workspace Amenities
                    </p>
                    <h2 className="mb-5 text-4xl font-semibold text-gray-900 sm:text-5xl">
                        Marketing Solutions to
Whomever We Onboard
                    </h2>
                    <p className="text-base leading-relaxed text-gray-600 sm:text-lg">
                        24/7 accounting support for companies we onboard on request 
                    </p>
                </div>

                <div className="grid grid-cols-1 gap-x-12 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
                    {amenities.map(({ icon, title, content }) => (
                        <article key={title} className="flex items-start gap-4">
                            <span className="mt-1 shrink-0 text-[#d77c35]">
                                {createElement(icon, {
                                    "aria-hidden": true,
                                    className: "h-7 w-7",
                                    strokeWidth: 1.7,
                                })}
                            </span>
                            <div>
                                <h3 className="mb-2 text-xl font-semibold text-gray-900">
                                    {title}
                                </h3>
                                <p className="leading-relaxed text-gray-600">{content}</p>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}
