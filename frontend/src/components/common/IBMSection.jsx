import { motion } from "framer-motion";

const technologies = [
  {
    title: "IBM Cloud",
    description:
      "Provides a secure and scalable cloud infrastructure to host the GrantGenius AI platform and backend services.",
  },
  {
    title: "IBM watsonx.ai",
    description:
      "Drives AI-powered startup analysis, grant recommendations, eligibility scoring, and intelligent proposal generation.",
  },
  {
    title: "IBM watsonx Orchestrate",
    description:
      "Automates AI workflows by coordinating startup analysis, funding recommendations, proposal generation, and AI advisor interactions.",
  },
];

export default function IBMSection() {
  return (
    <section
      id="about"
      className="bg-slate-900 py-28 px-8"
    >
      <div className="max-w-6xl mx-auto">

        {/* About Section */}

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-24"
        >
          <h2 className="text-5xl font-bold text-white">
            About GrantGenius AI
          </h2>

          <p className="mt-8 max-w-4xl mx-auto text-lg leading-8 text-slate-300">
            <strong>GrantGenius AI</strong> is an AI-powered startup funding
            platform designed to simplify the grant application journey for
            entrepreneurs. The platform helps startups discover relevant funding
            opportunities, evaluate grant eligibility, generate professional
            grant proposals, and receive personalized funding guidance through
            intelligent AI assistance.
          </p>

          <p className="mt-6 max-w-4xl mx-auto text-lg leading-8 text-slate-300">
            Built using <span className="font-semibold text-cyan-400">IBM watsonx.ai</span>,
            <span className="font-semibold text-cyan-400"> IBM watsonx Orchestrate</span>,
            and <span className="font-semibold text-cyan-400">IBM Cloud</span>,
            GrantGenius AI combines advanced AI models with workflow automation
            to deliver faster, smarter, and more accurate funding recommendations
            for startups.
          </p>
        </motion.div>

        {/* IBM Technologies */}

        <motion.h2
          id="ibm"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center text-5xl font-bold text-white mb-5"
        >
          Powered by IBM Technologies
        </motion.h2>

        <p className="text-center text-slate-400 max-w-3xl mx-auto mb-20">
          GrantGenius AI leverages IBM's AI ecosystem to provide intelligent,
          secure, and automated funding assistance for startups.
        </p>

        <div className="grid md:grid-cols-3 gap-8">

          {technologies.map((tech, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15 }}
              whileHover={{
                y: -10,
                scale: 1.03,
              }}
              className="rounded-3xl border border-slate-700 bg-slate-950 p-8 shadow-xl hover:border-blue-500 hover:shadow-blue-500/20 transition-all"
            >
              <div className="mb-6 text-4xl">💙</div>

              <h3 className="text-2xl font-bold text-white mb-4">
                {tech.title}
              </h3>

              <p className="leading-7 text-slate-400">
                {tech.description}
              </p>

            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
}