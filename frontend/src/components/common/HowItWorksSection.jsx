import { Search, Target, FileText, Trophy } from "lucide-react";

const steps = [
  {
    icon: <Search size={40} />,
    title: "Discover Grants",
    description: "Search and explore funding opportunities that match your startup.",
  },
  {
    icon: <Target size={40} />,
    title: "Check Eligibility",
    description: "Use AI to instantly evaluate whether your startup qualifies.",
  },
  {
    icon: <FileText size={40} />,
    title: "Generate Proposal",
    description: "Create professional grant proposals powered by IBM watsonx Orchestrate.",
  },
  {
    icon: <Trophy size={40} />,
    title: "Secure Funding",
    description: "Submit stronger applications with AI guidance and confidence.",
  },
];

export default function HowItWorksSection() {
  return (
    <section id="workflow" className="bg-slate-950 py-28 px-8">
      <div className="max-w-7xl mx-auto">

        <h2 className="text-5xl font-bold text-center text-white mb-4">
          How It Works
        </h2>

        <p className="text-center text-slate-400 max-w-3xl mx-auto mb-20">
          From finding the right grant to generating a proposal, GrantGenius
          guides founders through every step of the funding journey.
        </p>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">

          {steps.map((step, index) => (
            <div
              key={index}
              className="rounded-3xl border border-slate-800 bg-slate-900 p-8 text-center hover:border-blue-500 transition"
            >
              <div className="mb-6 flex justify-center text-blue-400">
                {step.icon}
              </div>

              <h3 className="text-xl font-semibold text-white mb-3">
                {step.title}
              </h3>

              <p className="text-slate-400">
                {step.description}
              </p>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}