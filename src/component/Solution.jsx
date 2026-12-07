import { createElement } from "react";
import { Building2, FileCheck2, MessageCircle,Coffee } from "lucide-react";

const solutions = [
    {
        icon: Building2,
        title: "Dedicated Seats",
        description:
            "Reserved workstations for individuals and teams looking for consistency.",
    },
    {
        icon: FileCheck2,
        title: "Private Team Offices",
        description:
            "Fully managed offices with enterprise privacy and ultimate flexibility.",
    },
    {
        icon: Coffee,
        title: "Hot Desks",
        description:
            "Flexible seating for freelancers and remote professionals on the move.",
    },
    {
        icon: FileCheck2,
        title: "Virtual Office",
        description:
            "Premium business address with full GST and MCA compliance support.",
    },
    {
        icon: FileCheck2,
        title: "Meeting Rooms",
        description:
            "High-tech meeting spaces with 4K displays and ergonomic furniture.",
    },
    {
        icon: MessageCircle,
        title: "Contact Us",
        description:
            "Tell us what your business needs. Our team is ready to help you find the right workspace and support.",
        featured: true,
    },
];

export default function Solution() {
    return (
        <section className="bg-white py-20 sm:py-24">
            <div className="mx-auto max-w-7xl px-5 sm:px-8">
                <div className="mx-auto mb-12 max-w-3xl text-center">
                    <p className="mb-4 text-sm font-medium uppercase tracking-[0.3em] text-[#eea159]">
                        Solutions
                    </p>
                    <h2 className="mb-5 text-4xl font-semibold text-gray-900 sm:text-5xl">
                        Flexible Spaces.
                        Powerful Possibilities.
                    </h2>
                    <p className="text-base leading-relaxed text-gray-600 sm:text-lg">
                        From flexible workspaces to business setup support, find the right
                        solution for your next step.
                    </p>
                </div>

                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {solutions.map(({ icon, title, description, featured }) => (
                        <article
                            key={title}
                            className={`flex min-h-72 flex-col rounded-2xl border p-8 transition duration-300 hover:-translate-y-1 hover:shadow-xl ${featured
                                ? "border-[#eea159] bg-[#eea159] text-gray-950 shadow-lg"
                                : "border-gray-100 bg-white text-gray-900 shadow-md"
                                }`}
                        >
                            <span
                                className={`mb-7 flex h-14 w-14 items-center justify-center rounded-full ${featured ? "bg-white/25" : "bg-[#fff2e7]"
                                    }`}
                            >
                                {createElement(icon, {
                                    "aria-hidden": true,
                                    className: `h-7 w-7 ${featured ? "text-gray-950" : "text-[#d77c35]"
                                        }`,
                                    strokeWidth: 1.7,
                                })}
                            </span>
                            <h3 className="mb-3 text-2xl font-semibold">{title}</h3>
                            <p
                                className={`leading-relaxed ${featured ? "text-gray-900/80" : "text-gray-600"
                                    }`}
                            >
                                {description}
                            </p>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}
