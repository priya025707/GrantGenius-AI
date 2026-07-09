import { useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";
import { jsPDF } from "jspdf";
import ReactMarkdown from "react-markdown";
import { generateProposal } from "../services/api";
import AppLayout from "../components/layout/AppLayout";
import toast from "react-hot-toast";
import { addNotification } from "../utils/notifications";

function Proposal() {
  const { state } = useLocation();
  const navigate = useNavigate();

  const grant = state?.grant;
  const startupProfile = state?.startupProfile;

  const [loading, setLoading] = useState(false);
  const [proposal, setProposal] = useState("");

  if (!grant) {
    return (
      <AppLayout>
        <div className="bg-white text-slate-900 rounded-2xl shadow-lg p-10 max-w-4xl mx-auto text-center">
          <h1 className="text-3xl font-bold mb-4">No Grant Selected</h1>

          <p className="text-slate-600 mb-8">
            Please select a grant from the dashboard first.
          </p>

          <button
            onClick={() => navigate("/dashboard")}
            className="bg-cyan-600 text-white px-6 py-3 rounded-xl"
          >
            Back to Dashboard
          </button>
        </div>
      </AppLayout>
    );
  }

  const handleGenerate = async () => {
    setLoading(true);

    try {
      const result = await generateProposal({
        startup_name: startupProfile?.startupName || "GrantGenius AI",
        domain: startupProfile?.domain || grant.category,
        stage: startupProfile?.stage || "",
        location: startupProfile?.location || "",
        funding: startupProfile?.funding || grant.amount,
        problem: startupProfile?.problem || "",
        solution: startupProfile?.solution || "",
        target_users: startupProfile?.targetUsers || "",
        grant_title: grant.title,
      });

      const generatedProposal = result.proposal || "";

      setProposal(generatedProposal);

      const history = JSON.parse(
        localStorage.getItem("proposalHistory") || "[]"
      );

      history.unshift({
        id: Date.now(),
        startupName: startupProfile?.startupName || "GrantGenius AI",
        grantTitle: grant.title,
        category: grant.category,
        proposal: generatedProposal,
        generatedAt: new Date().toLocaleString(),
      });

      history.splice(50);

      localStorage.setItem("proposalHistory", JSON.stringify(history));
      toast.success("Proposal generated successfully!");
      addNotification(
        "Proposal Generated",
        `${grant.title} proposal has been generated successfully.`
      );
    } catch (err) {
      console.error(err);
      toast.error("Failed to generate proposal.");
    } finally {
      setLoading(false);
    }
  };

  const downloadPDF = () => {
    try {
      const pdf = new jsPDF("p", "mm", "a4");

      const pageWidth = pdf.internal.pageSize.getWidth();
      const pageHeight = pdf.internal.pageSize.getHeight();

      const margin = 20;
      const maxWidth = pageWidth - margin * 2;

      // Header
      pdf.setFillColor(15, 98, 254);
      pdf.rect(0, 0, pageWidth, 28, "F");

      pdf.setTextColor(255);
      pdf.setFont("helvetica", "bold");
      pdf.setFontSize(20);
      pdf.text("GrantGenius AI", margin, 15);

      pdf.setFontSize(10);
      pdf.setFont("helvetica", "normal");
      pdf.text(
        "Powered by IBM watsonx.ai & IBM watsonx Orchestrate",
        margin,
        22
      );

      pdf.setTextColor(0);

      let y = 40;

      // Title
      pdf.setFontSize(18);
      pdf.setFont("helvetica", "bold");
      pdf.text(grant.title, margin, y);

      y += 10;

      pdf.setFont("helvetica", "normal");
      pdf.setFontSize(10);
      pdf.setTextColor(120);
      pdf.text(`Generated: ${new Date().toLocaleString()}`, margin, y);

      pdf.setTextColor(0);

      y += 12;

      // Grant Details
      pdf.setFontSize(12);

      pdf.text(`Category: ${grant.category}`, margin, y);
      y += 8;

      pdf.text(`Funding: ${grant.amount}`, margin, y);
      y += 8;

      pdf.text(`Deadline: ${grant.deadline}`, margin, y);
      y += 12;

      // Startup
      pdf.setFont("helvetica", "bold");
      pdf.text("Startup Profile", margin, y);

      y += 8;

      pdf.setFont("helvetica", "normal");

      pdf.text(
        `Startup: ${startupProfile?.startupName || "GrantGenius AI"}`,
        margin,
        y
      );
      y += 7;

      pdf.text(`Domain: ${startupProfile?.domain || "-"}`, margin, y);
      y += 7;

      pdf.text(`Stage: ${startupProfile?.stage || "-"}`, margin, y);
      y += 7;

      pdf.text(`Location: ${startupProfile?.location || "-"}`, margin, y);
      y += 10;

      pdf.setDrawColor(220);
      pdf.line(margin, y, pageWidth - margin, y);

      y += 10;

      // Proposal
      pdf.setFont("helvetica", "bold");
      pdf.setFontSize(16);
      pdf.text("AI Generated Proposal", margin, y);

      y += 10;

      pdf.setFont("helvetica", "normal");
      pdf.setFontSize(11);

      const lines = pdf.splitTextToSize(proposal, maxWidth);

      lines.forEach((line) => {
        if (y > pageHeight - 20) {
          pdf.addPage();
          y = 20;
        }

        pdf.text(line, margin, y);
        y += 6;
      });

      // Footer
      const totalPages = pdf.getNumberOfPages();

      for (let i = 1; i <= totalPages; i++) {
        pdf.setPage(i);

        pdf.setFontSize(9);
        pdf.setTextColor(120);

        pdf.text("Generated by GrantGenius AI", margin, pageHeight - 10);

        pdf.text(
          `Page ${i} of ${totalPages}`,
          pageWidth - 35,
          pageHeight - 10
        );
      }

      pdf.save(`${grant.title.replace(/\s+/g, "_")}_Proposal.pdf`);

      toast.success("Proposal downloaded!");
    } catch (err) {
      console.error(err);
      toast.error("Download failed.");
    }
  };

  return (
    <AppLayout>
      <div className="mx-auto max-w-5xl rounded-3xl border border-slate-800 bg-slate-900 p-10">
        <h1 className="text-4xl font-bold mb-3">AI Proposal Generator</h1>

        <p className="text-slate-500 mb-8">
          Generate a personalized proposal using IBM watsonx.ai.
        </p>

        <div className="bg-slate-800 border border-slate-700 rounded-xl p-6 mb-8">
          <h2 className="text-2xl font-bold text-white">{grant.title}</h2>

          <p className="mt-2 text-slate-300">
            <strong>Category:</strong> {grant.category}
          </p>

          <p className="text-slate-300">
            <strong>Funding:</strong> {grant.amount}
          </p>

          <p className="text-slate-300">
            <strong>Deadline:</strong> {grant.deadline}
          </p>

          {startupProfile && (
            <div className="mt-6 border-t border-slate-700 pt-4 text-slate-300">
              <h3 className="font-bold text-lg mb-3 text-white">
                Startup Profile
              </h3>

              <p>
                <strong>Name:</strong>{" "}
                {startupProfile.startupName || "GrantGenius AI"}
              </p>

              {startupProfile.stage && (
                <p>
                  <strong>Stage:</strong> {startupProfile.stage}
                </p>
              )}

              {startupProfile.location && (
                <p>
                  <strong>Location:</strong> {startupProfile.location}
                </p>
              )}

              {startupProfile.funding && (
                <p>
                  <strong>Funding Needed:</strong> {startupProfile.funding}
                </p>
              )}
            </div>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-4 mb-8">
          <button
            onClick={handleGenerate}
            disabled={loading}
            className="bg-cyan-600 text-white px-8 py-3 rounded-xl hover:bg-cyan-700 disabled:opacity-60"
          >
            {loading ? (
              <span className="flex items-center gap-2">
                🤖 IBM watsonx.ai is generating...
              </span>
            ) : (
              "Generate with IBM watsonx.ai"
            )}
          </button>

          {proposal && (
            <button
              onClick={downloadPDF}
              className="bg-green-600 text-white px-8 py-3 rounded-xl hover:bg-green-700"
            >
              📄 Download Proposal PDF
            </button>
          )}
        </div>

        {proposal && (
          <div className="bg-white text-slate-900 rounded-2xl shadow border border-slate-200 p-10">
            <h2 className="text-3xl font-bold text-slate-900 mb-8">
              AI Generated Proposal
            </h2>

            <div className="prose prose-slate max-w-none leading-8 text-slate-900">
              <ReactMarkdown>{proposal}</ReactMarkdown>
            </div>
          </div>
        )}
      </div>
    </AppLayout>
  );
}

export default Proposal;