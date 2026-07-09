import { useEffect, useState } from "react";

import AppLayout from "../components/layout/AppLayout";
import GrantCard from "../components/GrantCard";
import { getGrants, searchGrants } from "../services/api";

export default function GrantExplorer() {
  const [grants, setGrants] = useState([]);
  const [loading, setLoading] = useState(true);

  const [filters, setFilters] = useState({
    domain: "",
    stage: "",
    funding: "",
    location: "",
  });

  const startupProfile = JSON.parse(
    localStorage.getItem("startupProfile") || "{}"
  );

  useEffect(() => {
    loadGrants();

    setFilters({
      domain: startupProfile.domain || "",
      stage: startupProfile.stage || "",
      funding: startupProfile.funding || "",
      location: startupProfile.location || "",
    });
  }, []);

  const loadGrants = async () => {
    try {
      if (startupProfile.domain) {
        const results = await searchGrants({
          domain: startupProfile.domain,
          stage: startupProfile.stage,
          funding: startupProfile.funding,
          location: startupProfile.location,
        });

        setGrants(results);
      } else {
        const data = await getGrants();
        setGrants(data);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async () => {
    try {
      const results = await searchGrants(filters);
      setGrants(results);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <AppLayout>
      <div className="mb-10">
        <h1 className="text-4xl font-bold text-white">Grant Explorer</h1>

        <p className="text-slate-400 mt-2">
          Discover AI-recommended funding opportunities.
        </p>

        {startupProfile.domain && (
          <div className="mt-6 rounded-2xl border border-cyan-700 bg-cyan-900/20 p-5">
            <h2 className="text-xl font-bold text-cyan-300">
              🤖 AI Recommendation
            </h2>

            <p className="mt-2 text-slate-300">
              Based on your startup profile, we recommend exploring{" "}
              <span className="font-semibold text-white">
                {startupProfile.domain}
              </span>{" "}
              grants first.
            </p>
          </div>
        )}

      </div>

      <div className="grid md:grid-cols-4 gap-4 mb-8">
        <input
          placeholder="Domain"
          className="bg-slate-900 border border-slate-700 rounded-xl p-3 text-white"
          value={filters.domain}
          onChange={(e) =>
            setFilters({
              ...filters,
              domain: e.target.value,
            })
          }
        />

        <input
          placeholder="Stage"
          className="bg-slate-900 border border-slate-700 rounded-xl p-3 text-white"
          value={filters.stage}
          onChange={(e) =>
            setFilters({
              ...filters,
              stage: e.target.value,
            })
          }
        />

        <input
          placeholder="Funding"
          className="bg-slate-900 border border-slate-700 rounded-xl p-3 text-white"
          value={filters.funding}
          onChange={(e) =>
            setFilters({
              ...filters,
              funding: e.target.value,
            })
          }
        />

        <button
          onClick={handleSearch}
          className="bg-cyan-600 hover:bg-cyan-700 rounded-xl font-semibold"
        >
          Search
        </button>
      </div>

      {loading ? (
        <div className="text-center text-slate-400 py-20">
          Loading grants...
        </div>
      ) : grants.length === 0 ? (
        <div className="text-center text-slate-500 py-20">
          No grants found.
        </div>
      ) : (
        <div className="grid gap-6 lg:grid-cols-2">
          {grants.map((grant) => (
            <GrantCard
              key={grant.id}
              grant={grant}
              startupProfile={startupProfile}
            />
          ))}
        </div>
      )}
    </AppLayout>
  );
}