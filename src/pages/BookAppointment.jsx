import { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";

function BookAppointment() {
  const location = useLocation();
  const navigate = useNavigate();

  const selectedDoctor = location.state?.doctor || "";

  const [doctor, setDoctor] = useState("");
  const [patient, setPatient] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");

  useEffect(() => {
    const user = localStorage.getItem("user");

    if (!user) {
      alert("Please login first");
      navigate("/login");
      return;
    }

    if (selectedDoctor) {
      setDoctor(selectedDoctor);
    }
  }, [selectedDoctor, navigate]);

  const doctors = [
  "Dr. Prajakta Sali - Cardiologist",
  "Dr. Rahul Mehta - Dermatologist",
  "Dr. Anjali Patil - Neurologist",
  "Dr. Sameer Joshi - Orthopedic",
  "Dr. Vikram Patil - General Physician",
  "Dr. Rohan Shah - Psychiatrist",
  "Dr. Pooja Devkar - Dentist",
  "Dr. Karan Verma - ENT Specialist",
  ];

  const timeSlots = [
    "10:00 AM",
    "11:00 AM",
    "12:00 PM",
    "2:00 PM",
    "4:00 PM",
    "6:00 PM",
  ];

  const handleBooking = async () => {
  if (!patient || !doctor || !date || !time) {
    alert("Please fill all fields");
    return;
  }

  try {
    console.log("Sending booking request...");

    const res = await fetch(
      "http://localhost:5000/api/appointments/book",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          patientName: patient,
          doctor,
          date,
          time,
        }),
      }
    );

    console.log("Status:", res.status);

    const data = await res.json();

    console.log("Response:", data);

    alert(data.message);

    navigate("/dashboard");
  } catch (error) {
    console.error("BOOKING ERROR:", error);
    alert("Booking failed");
  }
};

  return (
    <div className="min-h-screen bg-[#050914] text-white px-3 py-6">

      {/* TITLE */}
      <h1 className="text-lg font-semibold text-center mb-5">
        Book Appointment
      </h1>

      {/* FORM CARD */}
      <div className="max-w-md mx-auto bg-[#0b1220] border border-gray-800 rounded-lg p-4">

        {/* PATIENT NAME */}
        <div className="mb-4">
          <label className="text-xs text-gray-400">
            Patient Name
          </label>

          <input
            type="text"
            value={patient}
            placeholder="Enter your name"
            className="w-full mt-1 px-2 py-2 rounded-md bg-[#050914] border border-gray-800 text-xs outline-none focus:border-gray-500"
            onChange={(e) => setPatient(e.target.value)}
          />
        </div>

        {/* DOCTOR */}
        <div className="mb-4">
          <label className="text-xs text-gray-400">
            Select Doctor
          </label>

          <select
            value={doctor}
            onChange={(e) => setDoctor(e.target.value)}
            className="w-full mt-1 px-2 py-2 rounded-md bg-[#050914] border border-gray-800 text-xs outline-none focus:border-gray-500"
          >
            <option value="">Choose Doctor</option>

            {doctors.map((doc, i) => (
              <option key={i} value={doc}>
                {doc}
              </option>
            ))}
          </select>
        </div>

        {/* DATE */}
        <div className="mb-4">
          <label className="text-xs text-gray-400">
            Select Date
          </label>

          <input
            type="date"
            value={date}
            className="w-full mt-1 px-2 py-2 rounded-md bg-[#050914] border border-gray-800 text-xs outline-none focus:border-gray-500"
            onChange={(e) => setDate(e.target.value)}
          />
        </div>

        {/* TIME */}
        <div className="mb-4">
          <p className="text-xs text-gray-400 mb-2">
            Select Time
          </p>

          <div className="grid grid-cols-3 gap-2">
            {timeSlots.map((slot, i) => (
              <button
                type="button"
                key={i}
                onClick={() => setTime(slot)}
                className={`text-[10px] py-2 rounded border transition ${
                  time === slot
                    ? "bg-blue-600 border-blue-500"
                    : "bg-[#050914] border-gray-800 hover:border-gray-500"
                }`}
              >
                {slot}
              </button>
            ))}
          </div>
        </div>

        {/* SELECTED TIME */}
        {time && (
          <p className="text-[11px] text-gray-400 mb-3">
            Selected Time: {time}
          </p>
        )}

        {/* SUBMIT BUTTON */}
        <button
          onClick={handleBooking}
          className="w-full bg-blue-600 hover:bg-blue-700 py-2 rounded-md text-xs font-medium"
        >
          Confirm Appointment
        </button>

      </div>
    </div>
  );
}

export default BookAppointment;