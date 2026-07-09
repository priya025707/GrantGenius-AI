import { Link } from "react-router-dom";
import PrimaryButton from "./buttons/PrimaryButton";

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 backdrop-blur-md bg-slate-950/70 border-b border-slate-800">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-8 py-5">

        <Link
          to="/"
          className="text-2xl font-bold text-white"
        >
          Grant<span className="text-blue-500">Genius AI</span>
        </Link>

        <div className="hidden md:flex items-center gap-8 text-slate-300">

          <a href="#features" className="hover:text-white">
            Features
          </a>

          <a href="#workflow" className="hover:text-white">
            How It Works
          </a>

          <a href="#ibm" className="hover:text-white">
            IBM Technology
          </a>

          <a href="#about" className="hover:text-white">
            About
          </a>

        </div>

        <div className="flex gap-4">

          <Link
            to="/login"
            className="text-white hover:text-blue-400 flex items-center"
          >
            Login
          </Link>

          <Link to="/register">
            <PrimaryButton>
              Get Started
            </PrimaryButton>
          </Link>

        </div>

      </div>
    </nav>
  );
}