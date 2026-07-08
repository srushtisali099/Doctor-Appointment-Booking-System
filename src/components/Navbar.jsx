import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="w-full bg-[#071224] border-b border-gray-800">
      <div className="max-w-6xl mx-auto flex items-center justify-between px-4 py-3">

        {/* LOGO */}
        <Link to="/" className="text-lg font-bold text-white">
          🏥DocCare
        </Link>

        {/* LINKS */}
        <div className="flex items-center gap-4 text-sm">

          <Link to="/" className="text-gray-300 hover:text-white">
            Home
          </Link>

          <Link to="/doctors" className="text-gray-300 hover:text-white">
            Doctors
          </Link>

          <Link to="/login" className="text-gray-300 hover:text-white">
            Login
          </Link>

          {/* REGISTER (BLUE STYLE) */}
          <Link
            to="/register"
            className="bg-blue-800 hover:bg-blue-900 text-white px-3 py-1.5 rounded-md text-sm"
          >
            Register
          </Link>

        </div>
      </div>
    </nav>
  );
}

export default Navbar;