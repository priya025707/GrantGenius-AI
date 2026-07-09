import { useState } from "react";
import ReactMarkdown from "react-markdown";
import AppLayout from "../components/layout/AppLayout";
import { sendCopilotMessage } from "../services/api";

export default function Copilot() {
  const [message, setMessage] = useState("");
  const [response, setResponse] = useState("");
  const [loading, setLoading] = useState(false);

  const startupProfile = JSON.parse(
  localStorage.getItem("startupProfile") || "{}"
);

  const handleSend = async () => {
    if (!message.trim()) return;

    setLoading(true);

    try {
      const data = await sendCopilotMessage(
    message,
    startupProfile
);
      setResponse(data.response);

    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <AppLayout>

      <div className="max-w-5xl mx-auto">

        <h1 className="text-4xl font-bold text-white">
          🤖 AI Funding Advisor
        </h1>

        <p className="mt-3 text-slate-400">
          Powered by IBM watsonx Orchestrate
        </p>

        <div className="mt-8 rounded-3xl border border-slate-800 bg-slate-900 p-8">
    


    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">

  <button
    onClick={() =>
      setMessage("Recommend the best grants for my startup.")
    }
    className="rounded-xl bg-slate-800 hover:bg-cyan-700 p-4 text-left"
  >
    🎯 Recommend Grants
  </button>

  <button
    onClick={() =>
      setMessage("Create a funding roadmap for my startup.")
    }
    className="rounded-xl bg-slate-800 hover:bg-cyan-700 p-4 text-left"
  >
    📈 Funding Roadmap
  </button>

  <button
    onClick={() =>
      setMessage("How can I improve my eligibility?")
    }
    className="rounded-xl bg-slate-800 hover:bg-cyan-700 p-4 text-left"
  >
    ✅ Improve Eligibility
  </button>

  <button
    onClick={() =>
      setMessage("Compare the best grants for my startup.")
    }
    className="rounded-xl bg-slate-800 hover:bg-cyan-700 p-4 text-left"
  >
    ⚖ Compare Grants
  </button>

  <button
    onClick={() =>
      setMessage("Review my startup and suggest improvements.")
    }
    className="rounded-xl bg-slate-800 hover:bg-cyan-700 p-4 text-left"
  >
    🚀 Startup Review
  </button>

  <button
    onClick={() =>
      setMessage("Create an investor readiness checklist.")
    }
    className="rounded-xl bg-slate-800 hover:bg-cyan-700 p-4 text-left"
  >
    📋 Investor Checklist
  </button>

</div>
          <textarea
            rows={5}
            placeholder="Ask anything about grants, funding, investors or your startup..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="w-full rounded-xl border border-slate-700 bg-slate-950 p-4 text-white outline-none"
          />

          <button
            onClick={handleSend}
            disabled={loading}
            className="mt-6 rounded-xl bg-cyan-600 px-8 py-3 font-semibold hover:bg-cyan-700"
          >
            {loading ? "Thinking..." : "Ask AI"}
          </button>

        </div>

        {response && (

          <div className="mt-8 rounded-3xl border border-slate-800 bg-slate-900 p-8">

            <h2 className="text-2xl font-bold text-white mb-6">
              AI Response
            </h2>

            <div className="prose prose-invert max-w-none">

              <ReactMarkdown>
                {response}
              </ReactMarkdown>

            </div>

          </div>

        )}

      </div>

    </AppLayout>
  );
}