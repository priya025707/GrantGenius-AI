import { useState } from "react";
import {
  Sparkles,
  ChevronDown,
  ChevronUp,
  ArrowRight,
} from "lucide-react";
import { analyzeStartup } from "../services/api";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { addNotification } from "../utils/notifications";

export default function AICopilot({ onSearch }) {
  const [startupName, setStartupName] = useState("");
  const [domain, setDomain] = useState("");
  const [stage, setStage] = useState("");
  const [location, setLocation] = useState("");
  const [funding, setFunding] = useState("");
  const [problem, setProblem] = useState("");
  const [solution, setSolution] = useState("");
  const [targetUsers, setTargetUsers] = useState("");
  const [prompt, setPrompt] = useState("");
  const [showAdvanced, setShowAdvanced] = useState(false);
  const navigate = useNavigate();

  const suggestions = [
    {
      title: "AI Healthcare",
      prompt:
        "We are building an AI healthcare startup for early disease detection.",
    },
    {
      title: "Women Entrepreneurship",
      prompt:
        "Our startup empowers women entrepreneurs with digital tools.",
    },
    {
      title: "Student Startup",
      prompt:
        "We are a student startup developing an innovative campus solution.",
    },
    {
      title: "Climate Tech",
      prompt:
        "We are building a climate-tech platform for sustainable farming.",
    },
  ];

  const handleSearch = async () => {
    try {
      const aiProfile = await analyzeStartup(prompt);

      // Merge AI output with manually entered values
      const finalProfile = {
        startupName: startupName || aiProfile.startup_name || "",
        founderName: "",
        domain: domain || aiProfile.domain || "",
        stage: stage || aiProfile.stage || "",
        location: location || aiProfile.location || "",
        funding: funding || aiProfile.funding || "",
        problem: problem || aiProfile.problem || "",
        solution: solution || aiProfile.solution || "",
        targetUsers: targetUsers || aiProfile.target_users || "",
        grantCategories: aiProfile.grant_categories || [],
      };

      localStorage.setItem("startupProfile", JSON.stringify(finalProfile));

      toast.success("Startup analyzed successfully!");
      addNotification(
        "Funding Strategy Created",
        "IBM watsonx.ai analyzed your startup and generated a funding strategy."
      );

      navigate("/grant-explorer");

      // Keep existing dashboard flow
      if (onSearch) {
        onSearch(aiProfile);
      }
    } catch (err) {
      console.error(err);
      toast.error("AI analysis failed.");
    }
  };

  return (
    <div className="rounded-3xl bg-gradient-to-r from-cyan-600 via-blue-600 to-indigo-700 p-8 text-white shadow-2xl">
      <div className="flex items-center gap-3">
        <Sparkles size={28} />
        <h2 className="text-3xl font-bold">GrantGenius AI Copilot</h2>
      </div>

      <p className="mt-4 text-cyan-100 text-lg">
        Describe your startup in one sentence.
      </p>

      <p className="mt-1 text-cyan-200 text-sm">
        GrantGenius will recommend grants, check eligibility and generate
        proposals automatically.
      </p>

      <textarea
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
        placeholder="Example: We are building an AI healthcare platform and need ₹25 lakhs in seed funding..."
        rows={4}
        className="mt-6 w-full rounded-2xl border border-white/20 bg-white/10 p-5 text-white placeholder:text-cyan-100 outline-none backdrop-blur"
      />

      <div className="mt-6 flex flex-wrap gap-3">
        {suggestions.map((item) => (
          <button
            key={item.title}
            onClick={() => {
              setPrompt(item.prompt);
              setDomain(item.title);
            }}
            className="rounded-full bg-white/20 px-4 py-2 transition hover:bg-white/30"
          >
            ✨ {item.title}
          </button>
        ))}
      </div>

      <div className="mt-8">
        <button
          onClick={() => setShowAdvanced(!showAdvanced)}
          className="flex items-center gap-2 font-semibold"
        >
          {showAdvanced ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
          Advanced Startup Profile
        </button>
      </div>

      {showAdvanced && (
        <>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <input
              value={startupName}
              onChange={(e) => setStartupName(e.target.value)}
              placeholder="Startup Name"
              className="rounded-xl px-5 py-4 text-black"
            />

            <input
              value={domain}
              onChange={(e) => setDomain(e.target.value)}
              placeholder="Startup Domain"
              className="rounded-xl px-5 py-4 text-black"
            />

            <select
              value={stage}
              onChange={(e) => setStage(e.target.value)}
              className="rounded-xl px-5 py-4 text-black"
            >
              <option value="">Startup Stage</option>
              <option>Idea</option>
              <option>Prototype</option>
              <option>MVP</option>
              <option>Early Revenue</option>
              <option>Growth</option>
            </select>

            <input
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="Location"
              className="rounded-xl px-5 py-4 text-black"
            />

            <input
              value={funding}
              onChange={(e) => setFunding(e.target.value)}
              placeholder="Funding Needed (₹)"
              className="rounded-xl px-5 py-4 text-black"
            />

            <input
              value={targetUsers}
              onChange={(e) => setTargetUsers(e.target.value)}
              placeholder="Target Users"
              className="rounded-xl px-5 py-4 text-black"
            />
          </div>

          <textarea
            value={problem}
            onChange={(e) => setProblem(e.target.value)}
            placeholder="Problem Statement"
            rows={3}
            className="mt-4 w-full rounded-xl px-5 py-4 text-black"
          />

          <textarea
            value={solution}
            onChange={(e) => setSolution(e.target.value)}
            placeholder="Proposed Solution"
            rows={3}
            className="mt-4 w-full rounded-xl px-5 py-4 text-black"
          />
        </>
      )}

      <button
        onClick={handleSearch}
        className="mt-8 flex items-center gap-2 rounded-xl bg-white px-8 py-4 font-semibold text-blue-700 transition hover:scale-105"
      >
        ✨ Build My Funding Strategy
        <ArrowRight size={18} />
      </button>
    </div>
  );
}