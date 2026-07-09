import {
  Search,
  Target,
  FileText,
  Bot,
} from "lucide-react";

import FeatureCard from "./FeatureCard";

export default function FeaturesSection() {
  return (
    <section
      id="features"
      className="bg-slate-950 px-8 py-28"
    >
      <div className="mx-auto max-w-7xl">

        <h2 className="mb-4 text-center text-5xl font-bold text-white">
          Everything You Need
        </h2>

        <p className="mx-auto mb-20 max-w-3xl text-center text-slate-400">
          GrantGenius AI helps founders discover grants,
          analyze eligibility, and generate professional
          proposals using IBM AI technologies.
        </p>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">

          <FeatureCard
            icon={<Search size={50} />}
            title="Grant Discovery"
            description="Find government and private grants tailored to your startup."
          />

          <FeatureCard
            icon={<Target size={50} />}
            title="Eligibility Analysis"
            description="Instant AI-powered eligibility scoring and recommendations."
          />

          <FeatureCard
            icon={<FileText size={50} />}
            title="Proposal Generator"
            description="Generate professional proposals using IBM watsonx Orchestrate."
          />

          <FeatureCard
            icon={<Bot size={50} />}
            title="AI Funding Copilot"
            description="Get AI guidance throughout your startup funding journey."
          />

        </div>

      </div>
    </section>
  );
}