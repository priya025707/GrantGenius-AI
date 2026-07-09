import { useEffect, useState } from "react";
import AppLayout from "../components/layout/AppLayout";
import { Bookmark } from "lucide-react";
import toast from "react-hot-toast";

export default function SavedGrants() {
  const [savedGrants, setSavedGrants] = useState([]);

  useEffect(() => {
    loadSavedGrants();
  }, []);

  const loadSavedGrants = () => {
    const grants = JSON.parse(
      localStorage.getItem("savedGrants") || "[]"
    );

    setSavedGrants(grants);
  };

  const removeGrant = (id) => {
    const updated = savedGrants.filter((grant) => grant.id !== id);

    localStorage.setItem(
      "savedGrants",
      JSON.stringify(updated)
    );

    setSavedGrants(updated);

    toast.success("Grant removed");
  };

  return (
    <AppLayout>
      <div className="max-w-6xl mx-auto">

        <h1 className="text-4xl font-bold text-white">
          Saved Grants
        </h1>

        <p className="text-slate-400 mt-2">
          Your bookmarked grant opportunities.
        </p>

        {savedGrants.length === 0 ? (
          <div className="mt-16 text-center">

            <Bookmark
              size={60}
              className="mx-auto text-slate-600"
            />

            <h2 className="mt-6 text-2xl font-bold text-white">
              No Saved Grants
            </h2>

            <p className="mt-2 text-slate-400">
              Save grants from the dashboard to access them here.
            </p>

          </div>
        ) : (
          <div className="mt-10 grid gap-6">

            {savedGrants.map((grant) => (
              <div
                key={grant.id}
                className="rounded-2xl bg-slate-900 border border-slate-800 p-6"
              >
                <div className="flex justify-between items-start">

                  <div>
                    <h2 className="text-2xl font-bold text-white">
                      {grant.title}
                    </h2>

                    <p className="text-cyan-400 mt-1">
                      {grant.category}
                    </p>

                    <p className="mt-3 text-white">
                      {grant.amount}
                    </p>
                  </div>

                  <button
                    onClick={() => removeGrant(grant.id)}
                    className="bg-red-500 hover:bg-red-600 px-4 py-2 rounded-lg text-white"
                  >
                    Remove
                  </button>

                </div>
              </div>
            ))}

          </div>
        )}

      </div>
    </AppLayout>
  );
}