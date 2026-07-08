import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

function Dashboard() {
  const navigate = useNavigate();

  const [appointments, setAppointments] = useState([]);

  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    fetchAppointments();
  }, []);

  const fetchAppointments = async () => {
    try {
      const res = await fetch(
        "http://localhost:5000/api/appointments"
      );

      const data = await res.json();

      setAppointments(data);
    } catch (error) {
      console.error(error);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/login");
  };

  const cancelAppointment = async (id) => {
  try {
    const res = await fetch(
      `http://localhost:5000/api/appointments/${id}`,
      {
        method: "DELETE",
      }
    );

    const data = await res.json();

    alert(data.message);

    fetchAppointments();
  } catch (error) {
    console.error(error);
  }
};

  return (
    <div className="min-h-screen bg-slate-900 text-white p-4">
      <div className="max-w-5xl mx-auto">

        {/* Welcome Card */}
        <div className="bg-slate-800 border border-slate-700 rounded-xl p-5 mb-5">
          <h1 className="text-2xl font-semibold">
            Welcome, {user?.name} 👋
          </h1>

          <p className="text-sm text-slate-400 mt-1">
            {user?.email}
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-5">

          <div className="bg-slate-800 border border-slate-700 rounded-xl p-4">
            <p className="text-sm text-slate-400">
              Total Doctors
            </p>

            <h2 className="text-2xl font-semibold text-blue-400 mt-1">
              8
            </h2>
          </div>

          <div className="bg-slate-800 border border-slate-700 rounded-xl p-4">
            <p className="text-sm text-slate-400">
              Appointments
            </p>

            <h2 className="text-2xl font-semibold text-green-400 mt-1">
              {appointments.length}
            </h2>
          </div>

          <div className="bg-slate-800 border border-slate-700 rounded-xl p-4">
            <p className="text-sm text-slate-400">
              Upcoming
            </p>

            <h2 className="text-2xl font-semibold text-yellow-400 mt-1">
              {appointments.length}
            </h2>
          </div>

        </div>

        {/* Quick Actions */}
        <div className="bg-slate-800 border border-slate-700 rounded-xl p-5 mb-5">
          <h2 className="text-lg font-medium mb-4">
            Quick Actions
          </h2>

          <div className="flex flex-wrap gap-3">

            <button
              onClick={() => navigate("/doctors")}
              className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-md text-sm"
            >
              View Doctors
            </button>

            <button
              onClick={() => navigate("/book")}
              className="bg-green-600 hover:bg-green-700 px-4 py-2 rounded-md text-sm"
            >
              Book Appointment
            </button>

            <button
              onClick={handleLogout}
              className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded-md text-sm"
            >
              Logout
            </button>

          </div>
        </div>

        {/* Recent Appointments */}
<div className="bg-slate-800 border border-slate-700 rounded-xl p-5">
  <h2 className="text-lg font-medium mb-3">
    Recent Appointments
  </h2>

  {appointments.length === 0 ? (
    <p className="text-sm text-slate-400">
      No appointments booked yet.
    </p>
  ) : (
    <div className="space-y-3">
      {appointments.slice(0, 5).map((appt) => (
        <div
          key={appt._id}
          className="border border-slate-700 rounded-lg p-3"
        >
          <p className="text-sm">
            <strong>Patient:</strong> {appt.patientName}
          </p>

          <p className="text-sm">
            <strong>Doctor:</strong> {appt.doctor}
          </p>

          <p className="text-sm">
            <strong>Date:</strong> {appt.date}
          </p>

          <p className="text-sm">
            <strong>Time:</strong> {appt.time}
          </p>

          <button
            onClick={() => cancelAppointment(appt._id)}
            className="mt-3 bg-red-600 hover:bg-red-700 px-3 py-1 rounded text-xs"
          >
            Cancel Appointment
          </button>
        </div>
      ))}
    </div>
  )}
</div>

      </div>
    </div>
  );
}

export default Dashboard;