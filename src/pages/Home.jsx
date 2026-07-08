import { Link } from "react-router-dom";
import {
  FaUserMd,
  FaCalendarAlt,
  FaClock,
  FaUsers,
} from "react-icons/fa";

import doctor1 from "../assets/d2.jpg";

function Home() {
  return (
    <div className="min-h-screen text-white bg-[radial-gradient(circle_at_top,#0A2A5E_0%,#030B1D_55%)]">

      {/* HERO */}
      <section className="max-w-6xl mx-auto px-4 py-8">
        <div className="grid md:grid-cols-2 gap-6 items-center">

          {/* TEXT */}
          <div>
            <p className="text-blue-400 text-sm mb-2">
              Welcome to DocCare
            </p>

            <h1 className="text-3xl md:text-4xl font-bold leading-snug">
              Book Doctor <br />
              Appointments <br />
              <span className="text-blue-500">Easily</span>
            </h1>

            <p className="text-gray-300 text-sm mt-3">
              Find experienced doctors and book appointments quickly.
            </p>

            <div className="flex gap-2 mt-5">
              <Link
                to="/doctors"
                className="bg-blue-600 px-4 py-2 text-sm rounded-lg"
              >
                Doctors
              </Link>

              <Link
                to="/book"
                className="border border-gray-600 px-4 py-2 text-sm rounded-lg"
              >
                Book
              </Link>
            </div>
          </div>

          {/* SINGLE IMAGE */}
          <img
            src={doctor1}
            alt="Doctor"
            className="h-[260px] w-full object-cover rounded-xl"
          />

        </div>
      </section>

      {/* FEATURES */}
      <section className="max-w-6xl mx-auto px-4 py-6">
        <div className="grid md:grid-cols-3 gap-3">

          <div className="p-4 rounded-xl bg-[#071224]/40 border border-gray-800">
            <FaUserMd className="text-xl text-blue-400 mb-2" />
            <h3 className="text-base font-semibold">Expert Doctors</h3>
            <p className="text-xs text-gray-400">
              Qualified specialists available.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-[#071224]/40 border border-gray-800">
            <FaClock className="text-xl text-green-400 mb-2" />
            <h3 className="text-base font-semibold">Fast Booking</h3>
            <p className="text-xs text-gray-400">
              Book in few clicks.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-[#071224]/40 border border-gray-800">
            <FaCalendarAlt className="text-xl text-purple-400 mb-2" />
            <h3 className="text-base font-semibold">Easy Schedule</h3>
            <p className="text-xs text-gray-400">
              Choose time easily.
            </p>
          </div>

        </div>
      </section>

      {/* STATS */}
      <section className="max-w-6xl mx-auto px-4 pb-8">
        <div className="grid grid-cols-2 md:grid-cols-4 bg-[#071224]/40 border border-gray-800 rounded-xl">

          <div className="p-4 text-center border-r border-gray-800">
            <FaUserMd className="mx-auto text-xl text-blue-400 mb-1" />
            <h2 className="text-xl font-bold">50+</h2>
            <p className="text-xs text-gray-400">Doctors</p>
          </div>

          <div className="p-4 text-center border-r border-gray-800">
            <FaUsers className="mx-auto text-xl text-green-400 mb-1" />
            <h2 className="text-xl font-bold">1000+</h2>
            <p className="text-xs text-gray-400">Patients</p>
          </div>

          <div className="p-4 text-center border-r border-gray-800">
            <FaCalendarAlt className="mx-auto text-xl text-yellow-400 mb-1" />
            <h2 className="text-xl font-bold">2000+</h2>
            <p className="text-xs text-gray-400">Appointments</p>
          </div>

          <div className="p-4 text-center">
            <FaClock className="mx-auto text-xl text-purple-400 mb-1" />
            <h2 className="text-xl font-bold">24/7</h2>
            <p className="text-xs text-gray-400">Support</p>
          </div>

        </div>
      </section>

    </div>
  );
}

export default Home;