import { motion } from "framer-motion";

export default function FeatureCard({
  icon,
  title,
  description,
}) {
  return (
    <motion.div
      whileHover={{
      y: -12,
      scale: 1.04,
     }}
      transition={{
  duration: 0.25,
  ease: "easeOut",
}}
      className="
        rounded-3xl
        border
        border-slate-800
        bg-slate-900/70
        p-8
        backdrop-blur-lg
        shadow-xl
        hover:border-blue-400
hover:shadow-2xl
hover:shadow-blue-500/20
        transition-all
      "
    >
      <div className="mb-6 text-blue-400">
        {icon}
      </div>

      <h3 className="mb-4 text-2xl font-bold text-white">
        {title}
      </h3>

      <p className="leading-7 text-slate-400">
        {description}
      </p>
    </motion.div>
  );
}