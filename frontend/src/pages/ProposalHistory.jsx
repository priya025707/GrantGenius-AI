import { useEffect, useState } from "react";
import AppLayout from "../components/layout/AppLayout";
import toast from "react-hot-toast";

export default function ProposalHistory() {

  const [history, setHistory] = useState([]);

  useEffect(() => {
    loadHistory();
  }, []);

  const loadHistory = () => {
    const data = JSON.parse(
      localStorage.getItem("proposalHistory") || "[]"
    );

    setHistory(data);
  };

  const deleteProposal = (id) => {
    const updated = history.filter((item) => item.id !== id);

    setHistory(updated);

    localStorage.setItem(
      "proposalHistory",
      JSON.stringify(updated)
    );

    toast.success("Proposal deleted");
  };

  return (
    <AppLayout>

      <div className="max-w-6xl mx-auto">

        <h1 className="text-4xl font-bold text-white">
          Proposal History
        </h1>

        <p className="text-slate-400 mt-2">
          Previously generated AI proposals.
        </p>

        {history.length === 0 ? (

          <div className="mt-16 rounded-3xl bg-slate-900 p-10 text-center text-slate-400">
            No proposals generated yet.
          </div>

        ) : (

          <div className="mt-10 space-y-6">

            {history.map((proposal) => (

              <div
                key={proposal.id}
                className="rounded-3xl border border-slate-800 bg-slate-900 p-6"
              >

                <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-5">

                  <div>

                    <h2 className="text-2xl font-bold text-white">
                      {proposal.grantTitle}
                    </h2>

                    <p className="text-slate-400 mt-2">
                      Startup:
                      <span className="text-white ml-2">
                        {proposal.startupName}
                      </span>
                    </p>

                    <p className="text-slate-400">
                      Category:
                      <span className="text-white ml-2">
                        {proposal.category}
                      </span>
                    </p>

                    <p className="text-slate-500 text-sm mt-2">
                      {proposal.generatedAt}
                    </p>

                  </div>

                  <button
                    onClick={() => deleteProposal(proposal.id)}
                    className="bg-red-600 hover:bg-red-700 px-6 py-3 rounded-xl"
                  >
                    Delete
                  </button>

                </div>

                <div className="mt-6 rounded-2xl bg-slate-950 p-5 max-h-72 overflow-auto whitespace-pre-wrap text-slate-300">
                  {proposal.proposal}
                </div>

              </div>

            ))}

          </div>

        )}

      </div>

    </AppLayout>
  );
}