import { useState, useEffect } from "react";
import { Bookmark } from "lucide-react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { checkEligibility } from "../services/api";
import { addNotification } from "../utils/notifications";

function GrantCard({ grant, startupProfile }) {
  const [showDetails, setShowDetails] = useState(false);
  const [eligibility, setEligibility] = useState(null);
  const [loadingEligibility, setLoadingEligibility] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const savedGrants = JSON.parse(
      localStorage.getItem("savedGrants") || "[]"
    );

    setSaved(savedGrants.some((g) => g.id === grant.id));
  }, [grant.id]);

  const navigate = useNavigate();

  const generateProposal = () => {
    navigate("/proposal", {
      state: {
        grant,
        startupProfile,
      },
    });
  };

  const loadEligibility = async () => {
    console.log("=== loadEligibility called ===");
    console.log("startupProfile:", startupProfile);

    if (!startupProfile) {
      console.log("startupProfile is NULL");
      return;
    }

    setLoadingEligibility(true);

    try {
      const result = await checkEligibility({
        domain: startupProfile.domain,
        stage: startupProfile.stage,
        location: startupProfile.location,
        funding: startupProfile.funding,
        grant_category: grant.category,
        grant_amount: grant.amount,
      });

      console.log("Eligibility API Response:", result);

      setEligibility(result);

      addNotification(
        "Eligibility Checked",
        `${grant.title} eligibility analysis completed.`
      );
    } catch (err) {
      console.error("Eligibility Error:", err);
    } finally {
      setLoadingEligibility(false);
    }
  };

  const toggleSaveGrant = () => {
    const savedGrants = JSON.parse(
      localStorage.getItem("savedGrants") || "[]"
    );

    const exists = savedGrants.find((g) => g.id === grant.id);

    if (exists) {
      const updated = savedGrants.filter((g) => g.id !== grant.id);

      localStorage.setItem("savedGrants", JSON.stringify(updated));

      setSaved(false);
      toast.success("Grant removed from Saved Grants");
      addNotification(
        "Grant Removed",
        `${grant.title} has been removed from your saved grants.`
      );
    } else {
      savedGrants.push(grant);

      localStorage.setItem("savedGrants", JSON.stringify(savedGrants));

      setSaved(true);
      toast.success("Grant saved successfully!");
      addNotification(
        "Grant Saved",
        `${grant.title} has been added to your saved grants.`
      );
    }
  };

 return (
  <div className="bg-white text-slate-900 rounded-xl shadow p-6 hover:shadow-lg transition relative">

    <div className="flex items-start justify-between">
      <h2 className="text-xl font-bold text-slate-900">
        {grant.title}
      </h2>

      <button
        onClick={toggleSaveGrant}
        className="rounded-full p-2 transition hover:bg-slate-100"
      >
        <Bookmark
          size={22}
          className={
            saved
              ? "fill-cyan-500 text-cyan-500"
              : "text-slate-400"
          }
        />
      </button>
    </div>

      <p className="text-slate-600 mt-2">{grant.category}</p>

      <div className="flex justify-between items-center mt-6">
        <div>
          <p className="font-semibold text-lg text-slate-900">
            {grant.amount}
          </p>

          <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm">
            {grant.match}
          </span>
        </div>

        <button
          onClick={() => {
            setShowDetails(true);
            loadEligibility();
          }}
          className="bg-cyan-500 text-white px-4 py-2 rounded-lg hover:bg-cyan-600"
        >
          View Details
        </button>
      </div>

      {showDetails && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white text-slate-900 rounded-2xl p-8 w-[650px] max-w-[90%] max-h-[90vh] overflow-y-auto">
            <h2 className="text-2xl font-bold mb-2">{grant.title}</h2>

            <p className="text-slate-500 mb-6">{grant.category}</p>

            <div className="space-y-4">
              <div>
                <h3 className="font-semibold">Funding Amount</h3>
                <p>{grant.amount}</p>
              </div>

              <div>
                <h3 className="font-semibold">Deadline</h3>
                <p>{grant.deadline}</p>
              </div>

              <div>
                <h3 className="font-semibold">Eligibility</h3>
                <p>{grant.eligibility}</p>
              </div>

              <div>
                <h3 className="font-semibold">Required Documents</h3>

                <ul className="list-disc ml-6 mt-2">
                  {grant.documents?.map((doc, index) => (
                    <li key={index}>{doc}</li>
                  ))}
                </ul>
              </div>

              {loadingEligibility ? (
                <div className="bg-blue-50 rounded-xl p-5">
                  Calculating AI Eligibility...
                </div>
              ) : (
                eligibility && (
                  <div className="bg-slate-100 text-slate-900 rounded-xl p-6 space-y-3">
                    <h3 className="text-xl font-bold text-cyan-700">
                      🤖 AI Eligibility Analysis
                    </h3>

                    <div className="mt-4 text-3xl font-bold">
                      {eligibility.overall_score}% Match
                    </div>

                    <div>🟢 Domain Match: {eligibility.domain_score}%</div>

                    <div>🟢 Stage Match: {eligibility.stage_score}%</div>

                    <div>🟢 Funding Match: {eligibility.funding_score}%</div>

                    <div>🟡 Location Match: {eligibility.location_score}%</div>

                    <div className="mt-4 bg-cyan-50 text-slate-900 p-4 rounded-xl">
                      <strong>AI Recommendation</strong>

                      <p className="mt-2">{eligibility.recommendation}</p>
                    </div>
                  </div>
                )
              )}
            </div>

            <div className="flex justify-end gap-4 mt-8">
              <button
                onClick={() => setShowDetails(false)}
                className="bg-gray-200 px-6 py-3 rounded-xl"
              >
                Close
              </button>

              <button
                onClick={generateProposal}
                className="bg-cyan-600 text-white px-6 py-3 rounded-xl hover:bg-cyan-700"
              >
                Generate Proposal →
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default GrantCard;