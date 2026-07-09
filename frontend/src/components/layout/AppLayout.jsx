import Sidebar from "./Sidebar";
import Topbar from "./Topbar";

export default function AppLayout({ children }) {
  return (
    <div className="flex min-h-screen bg-slate-950 text-white">

      {/* Sidebar */}

      <Sidebar />

      {/* Main Area */}

      <div className="flex flex-1 flex-col">

        {/* Top Navigation */}

        <Topbar />

        {/* Page Content */}

        <main className="flex-1 overflow-y-auto bg-slate-950 p-8">

          <div className="mx-auto max-w-7xl space-y-8">

            {children}

          </div>

        </main>

      </div>

    </div>
  );
}