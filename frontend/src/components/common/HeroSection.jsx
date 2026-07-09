import { motion } from "framer-motion";
import PrimaryButton from "./buttons/PrimaryButton";
import Navbar from "./Navbar";
import { Link } from "react-router-dom";

export default function HeroSection() {
  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden bg-slate-950 px-6 text-white">
      <Navbar />
      {/* Background Glow */}
      <div className="absolute -top-40 left-20 h-96 w-96 rounded-full bg-blue-600/20 blur-3xl" />
      <div className="absolute bottom-0 right-10 h-80 w-80 rounded-full bg-cyan-500/20 blur-3xl" />

      <motion.div
        initial={{ opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative z-10 max-w-5xl pt-24 text-center"
      >
        <p className="mb-4 text-blue-400 font-semibold tracking-widest uppercase">
          Powered by IBM watsonx.ai • IBM watsonx Orchestrate • IBM Cloud
        </p>

        <h1 className="text-6xl font-extrabold leading-tight">
          Secure Startup Funding
          <br />
          <span className="text-blue-500">with AI</span>
        </h1>

        <p className="mx-auto mt-8 max-w-3xl text-xl text-slate-300 leading-8">
          Discover grants, analyze eligibility, generate winning proposals,
          and accelerate your startup funding journey with AI.
        </p>

        <div className="mt-12 flex justify-center gap-6">
          <Link to="/register">
         <PrimaryButton>
          Get Started
         </PrimaryButton>
          </Link>

          <a
           href="#features"
           className="rounded-xl border border-slate-700 px-6 py-3 hover:border-blue-500 hover:bg-slate-900 transition"
             >
             Learn More
</a>
        </div>
      </motion.div>
    </section>
  );
}