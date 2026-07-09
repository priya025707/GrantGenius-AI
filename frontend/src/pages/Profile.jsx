import { useEffect, useState } from "react";
import AppLayout from "../components/layout/AppLayout";
import toast from "react-hot-toast";
import { addNotification } from "../utils/notifications";

export default function Profile() {
  const [profile, setProfile] = useState({
    startupName: "",
    founderName: "",
    domain: "",
    stage: "",
    location: "",
    funding: "",
  });

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("startupProfile") || "{}");

    if (Object.keys(saved).length > 0) {
      setProfile(saved);
    }
  }, []);

  const handleChange = (e) => {
    setProfile({
      ...profile,
      [e.target.name]: e.target.value,
    });
  };

  const saveProfile = () => {
    localStorage.setItem("startupProfile", JSON.stringify(profile));

    toast.success("Profile updated successfully!");
    addNotification("Profile Updated", "Your startup profile has been updated.");
  };

  return (
    <AppLayout>
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-white">Startup Profile</h1>

        <p className="mt-2 text-slate-400">
          Update your startup information.
        </p>

        <div className="mt-8 rounded-3xl bg-slate-900 border border-slate-800 p-8">
          <div className="grid md:grid-cols-2 gap-6">
            <input
              name="startupName"
              placeholder="Startup Name"
              value={profile.startupName}
              onChange={handleChange}
              className="bg-slate-950 border border-slate-700 rounded-xl p-3 text-white"
            />

            <input
              name="founderName"
              placeholder="Founder Name"
              value={profile.founderName}
              onChange={handleChange}
              className="bg-slate-950 border border-slate-700 rounded-xl p-3 text-white"
            />

            <input
              name="domain"
              placeholder="Domain"
              value={profile.domain}
              onChange={handleChange}
              className="bg-slate-950 border border-slate-700 rounded-xl p-3 text-white"
            />

            <input
              name="stage"
              placeholder="Startup Stage"
              value={profile.stage}
              onChange={handleChange}
              className="bg-slate-950 border border-slate-700 rounded-xl p-3 text-white"
            />

            <input
              name="location"
              placeholder="Location"
              value={profile.location}
              onChange={handleChange}
              className="bg-slate-950 border border-slate-700 rounded-xl p-3 text-white"
            />

            <input
              name="funding"
              placeholder="Funding Required"
              value={profile.funding}
              onChange={handleChange}
              className="bg-slate-950 border border-slate-700 rounded-xl p-3 text-white"
            />
          </div>

          <button
            onClick={saveProfile}
            className="mt-8 bg-cyan-600 hover:bg-cyan-700 text-white px-8 py-3 rounded-xl"
          >
            Save Profile
          </button>
        </div>
      </div>
    </AppLayout>
  );
}