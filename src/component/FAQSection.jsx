import { useState } from "react";
import { ChevronDown } from "lucide-react";

const questions = [
  {
    question: "What is WorkForge?",
    answer:
      "WorkForge is a managed coworking space for startups, digital teams, and growing businesses, with workspace, internet, meeting rooms, and business support.",
  },
  {
    question: "What workspace options are available?",
    answer:
      "Choose from hot desks, dedicated seats, private team offices, and virtual office solutions to suit the way you work.",
  },
  {
    question: "What amenities are available?",
    answer:
      "Workspace amenities include wired internet, high-speed WiFi, and meeting rooms to support focused work and collaboration.",
  },
  {
    question: "Can you help with business registration?",
    answer:
      "Yes. WorkForge can assist with GST and PAN applications, MCA registration support, business address solutions, and documentation.",
  },
  {
    question: "How do I find the right workspace?",
    answer:
      "Get in touch with the WorkForge team to discuss your workspace needs and find an option that suits your business.",
  },
];

export default function FAQSection() {
  const [openQuestion, setOpenQuestion] = useState(null);

  return (
    <section className="bg-white py-10 sm:py-5" aria-labelledby="faq-title">
      <div className="mx-auto max-w-4xl px-5 sm:px-8">
        <div className="mb-10 text-center">
          <p className="mb-4 text-sm font-medium uppercase tracking-[0.3em] text-[#eea159]">
            FAQ
          </p>
          <h2
            id="faq-title"
            className="mb-4 text-4xl font-semibold text-gray-900 sm:text-5xl"
          >
            Frequently Asked Questions
          </h2>
          <p className="text-base leading-relaxed text-gray-600 sm:text-lg">
            Find quick answers about WorkForge and our workspace solutions.
          </p>
        </div>

        <div className="border-t border-gray-200">
          {questions.map(({ question, answer }, index) => {
            const isOpen = openQuestion === index;
            const answerId = `faq-answer-${index}`;

            return (
              <div key={question} className="border-b border-gray-200">
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={answerId}
                    onClick={() =>
                      setOpenQuestion(isOpen ? null : index)
                    }
                    className="flex w-full items-center justify-between gap-6 py-6 text-left text-lg font-medium text-gray-900 transition-colors hover:text-[#d77c35] sm:text-xl"
                  >
                    {question}
                    <ChevronDown
                      aria-hidden="true"
                      className={`h-5 w-5 shrink-0 text-[#d77c35] transition-transform ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                </h3>
                <div
                  id={answerId}
                  hidden={!isOpen}
                  className="pb-6 pr-10 leading-relaxed text-gray-600"
                >
                  {answer}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
