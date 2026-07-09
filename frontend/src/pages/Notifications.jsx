import { useEffect, useState } from "react";
import AppLayout from "../components/layout/AppLayout";

export default function Notifications() {
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    loadNotifications();
  }, []);

  const loadNotifications = () => {
    const saved = JSON.parse(
      localStorage.getItem("notifications") || "[]"
    );

    setNotifications(saved);
  };

  const markAsRead = (id) => {
    const updated = notifications.map((item) =>
      item.id === id ? { ...item, read: true } : item
    );

    localStorage.setItem(
      "notifications",
      JSON.stringify(updated)
    );

    setNotifications(updated);
  };

  const clearNotifications = () => {
    localStorage.removeItem("notifications");
    setNotifications([]);
  };

  return (
    <AppLayout>
      <div className="max-w-5xl mx-auto">

        <div className="flex justify-between items-center mb-8">

          <div>
            <h1 className="text-4xl font-bold text-white">
              Notifications
            </h1>

            <p className="mt-2 text-slate-400">
              Recent activity across GrantGenius AI.
            </p>
          </div>

          {notifications.length > 0 && (
            <button
              onClick={clearNotifications}
              className="bg-red-600 hover:bg-red-700 text-white px-5 py-2 rounded-xl"
            >
              Clear All
            </button>
          )}

        </div>

        {notifications.length === 0 ? (
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-12 text-center">
            <h2 className="text-2xl font-semibold text-white">
              No Notifications
            </h2>

            <p className="mt-3 text-slate-400">
              Your AI activity will appear here.
            </p>
          </div>
        ) : (
          <div className="space-y-4">

            {notifications.map((item) => (

              <div
                key={item.id}
                className={`rounded-2xl border p-6 ${
                  item.read
                    ? "bg-slate-900 border-slate-800"
                    : "bg-cyan-900/20 border-cyan-600"
                }`}
              >

                <div className="flex justify-between">

                  <div>

                    <h2 className="text-xl font-bold text-white">
                      {item.title}
                    </h2>

                    <p className="mt-2 text-slate-300">
                      {item.message}
                    </p>

                    <p className="mt-3 text-sm text-slate-500">
                      {item.time}
                    </p>

                  </div>

                  {!item.read && (
                    <button
                      onClick={() => markAsRead(item.id)}
                      className="bg-cyan-600 hover:bg-cyan-700 text-white px-4 py-2 rounded-xl h-fit"
                    >
                      Mark Read
                    </button>
                  )}

                </div>

              </div>

            ))}

          </div>
        )}

      </div>
    </AppLayout>
  );
}