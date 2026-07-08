

// export default Doctors;
import { useState } from "react";
import { useNavigate } from "react-router-dom";

const doctorsData = [
  {
    name: "Dr. Prajakta Sali",
    specialty: "Cardiologist",
    experience: "8Y",
    rating: 4.8,
  },
  {
    name: "Dr. Rahul Mehta",
    specialty: "Dermatologist",
    experience: "6Y",
    rating: 4.6,
  },
  {
    name: "Dr. Anjali Patil",
    specialty: "Neurologist",
    experience: "10Y",
    rating: 4.9,
  },
  {
    name: "Dr. Sameer Joshi",
    specialty: "Orthopedic",
    experience: "7Y",
    rating: 4.7,
  },
  {
    name: "Dr. Karan Verma",
    specialty: "ENT Specialist",
    experience: "5Y",
    rating: 4.2,
  },
  {
    name: "Dr. Rohan Shah",
    specialty: "Psychaitrist",
    experience: "6Y",
    rating: 4.5,
  },
  {
    name: "Dr. Pooja Devkar",
    specialty: "Dentist",
    experience: "9Y",
    rating: 4.7,
  },
  {
    name: "Dr. Vikram Patil",
    specialty: "General Physician",
    experience: "5Y",
    rating: 4.1,
  },
];

function Doctors() {
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  const filteredDoctors = doctorsData.filter(
    (doc) =>
      doc.name.toLowerCase().includes(search.toLowerCase()) ||
      doc.specialty.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-[#050914] text-white px-2 py-4">
      {/* TITLE */}
      <h1 className="text-lg font-semibold text-center mb-3">
        🩺 Doctors
      </h1>

      {/* SEARCH */}
      <div className="max-w-[260px] mx-auto mb-4">
        <input
          type="text"
          placeholder="Search doctor..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full px-2 py-1 rounded-md bg-[#0b1220] border border-gray-800 text-xs outline-none focus:border-gray-500"
        />
      </div>

      {/* DOCTORS GRID */}
      <div className="max-w-[700px] mx-auto grid sm:grid-cols-2 lg:grid-cols-3 gap-2">
        {filteredDoctors.map((doc, index) => (
          <div
            key={index}
            className="bg-[#0b1220] border border-gray-800 rounded-md p-2 hover:border-gray-500 transition"
          >
            {/* AVATAR */}
            <div className="w-7 h-7 rounded-full bg-gray-700 flex items-center justify-center text-[10px] font-bold mb-2">
              {doc.name.charAt(4)}
            </div>

            {/* INFO */}
            <h2 className="text-[11px] font-semibold">
              {doc.name}
            </h2>

            <p className="text-[10px] text-gray-400">
              {doc.specialty}
            </p>

            <p className="text-[10px] text-gray-500">
              Experience: {doc.experience}
            </p>

            {/* RATING */}
            <div className="mt-1 text-yellow-400 text-[10px]">
              ⭐ {doc.rating}
            </div>

            {/* BOOK BUTTON */}
            <button
              onClick={() =>
                navigate("/book", {
                  state: {
                    doctor: doc.name,
                  },
                })
              }
              className="mt-2 w-full bg-gray-800 hover:bg-gray-700 py-1 rounded text-[10px]"
            >
              Book
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Doctors;