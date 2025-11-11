import React, { useState } from "react";
import {
  CalendarDays,
  ClipboardList,
  Users,
  Clock,
  Plus,
  FileText,
  X,
  CheckCircle2,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useGetDoctorAppointmentsQuery, useAddCaseHistoryMutation, useGetDoctorProfileQuery } from '../../redux/doctorApi'
import { useLogoutMutation } from '../../redux/authApi'
import { useDispatch } from 'react-redux'
import { clearCredentials } from '../../redux/authSlice'
import { useNavigate } from 'react-router'

const DoctorDashboard = () => {
  const [showScheduleForm, setShowScheduleForm] = useState(false);
  const [selectedAppointment, setSelectedAppointment] = useState(null);
  const [showAppointmentDetail, setShowAppointmentDetail] = useState(false);
  const [prescription, setPrescription] = useState("");
  const [notes, setNotes] = useState("");

  const [patients] = useState([
    { name: "John Doe", issue: "Fever & Cough", time: "10:30 AM" },
    { name: "Emily Carter", issue: "Skin Rash", time: "11:15 AM" },
  ]);

  const [appointments, setAppointments] = useState([
    {
      id: 1,
      patient: "John Doe",
      disease: "Fever & Cough",
      date: "Nov 9, 2025",
      time: "10:30 AM",
      status: "Confirmed",
      details: "Mild fever and sore throat, prescribed rest and hydration.",
    },
    {
      id: 2,
      patient: "Emily Carter",
      disease: "Skin Rash",
      date: "Nov 9, 2025",
      time: "11:15 AM",
      status: "Pending",
      details: "Patient reported red itchy patches for 2 days.",
    },
  ]);

  const [schedule] = useState([
    { day: "Monday", start: "09:00 AM", end: "02:00 PM" },
    { day: "Wednesday", start: "10:00 AM", end: "04:00 PM" },
  ]);

  const { data: profileData } = useGetDoctorProfileQuery()
  const { data: apptRes } = useGetDoctorAppointmentsQuery(profileData?.name)
  const appointmentsList = apptRes?.appointments || appointments
  const [addCaseHistory] = useAddCaseHistoryMutation()
  const [logout, { isLoading: isLoggingOut }] = useLogoutMutation()
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const fadeUp = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  const handleStatusChange = (id, newStatus) => {
    setAppointments((prev) =>
      prev.map((a) => (a.id === id ? { ...a, status: newStatus } : a))
    );
  };

  const handlePrescriptionSubmit = (e) => {
    e.preventDefault();
    if (!selectedAppointment) return
    const payload = {
      appointmentId: selectedAppointment._id || selectedAppointment.id,
      patientId: selectedAppointment.patientId?._id || selectedAppointment.patientId || selectedAppointment.patient,
      diagnosis: prescription || 'Diagnosis',
      prescription: prescription,
      test: notes || null,
    }
    addCaseHistory(payload).unwrap()
      .then(() => {
        alert('Prescription added and saved to patient history')
        setPrescription('')
        setNotes('')
        setShowAppointmentDetail(false)
      })
      .catch((err) => {
        alert(err?.data?.message || err.message || 'Failed to save')
      })
  };

  return (
    <section className="min-h-screen bg-gradient-to-b from-blue-50 to-white flex justify-center px-4 py-10">
      <motion.div
        initial="hidden"
        animate="visible"
        variants={fadeUp}
        className="w-full max-w-6xl flex flex-col gap-10"
      >
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-semibold text-blue-700">
              Welcome, Dr. {profileData?.name || 'Your Name'}
            </h1>
            <p className="text-gray-500 mt-2">Manage your appointments, patients, and daily schedule</p>
          </div>
          <div>
            <button
              onClick={async () => {
                try {
                  await logout().unwrap()
                } catch (err) {
                  // ignore
                }
                dispatch(clearCredentials())
                 toast.success('Logged out successfully')
                  setTimeout(() => {
                    window.location.reload()
                  }, 1000);
                  
              }}
              disabled={isLoggingOut}
              className="px-3 py-1 bg-red-500 text-white rounded-md hover:bg-red-600"
            >
              {isLoggingOut ? 'Logging out...' : 'Logout'}
            </button>
          </div>
        </div>

        {/* Overview Cards */}
        <div className="grid gap-6 md:grid-cols-3">
          <motion.div
            variants={fadeUp}
            className="bg-white border border-blue-100 rounded-2xl p-6 shadow-sm hover:shadow-md transition"
          >
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-semibold text-blue-700">Today's Appointments</h3>
              <CalendarDays className="text-blue-500" size={20} />
            </div>
            <p className="text-3xl font-semibold text-blue-600">{appointmentsList.length}</p>
            <p className="text-gray-500 text-sm mt-1">{appointmentsList.length ? "Patients booked today" : "No appointments scheduled"}</p>
          </motion.div>

          <motion.div
            variants={fadeUp}
            className="bg-white border border-blue-100 rounded-2xl p-6 shadow-sm hover:shadow-md transition"
          >
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-semibold text-blue-700">Active Patients</h3>
              <Users className="text-blue-500" size={20} />
            </div>
            <p className="text-3xl font-semibold text-blue-600">{patients.length}</p>
            <p className="text-gray-500 text-sm mt-1">Currently under your care</p>
          </motion.div>

          <motion.div
            variants={fadeUp}
            onClick={() => setShowScheduleForm(true)}
            className="bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-2xl p-6 shadow-md hover:shadow-lg cursor-pointer transition flex flex-col items-center justify-center"
          >
            <Plus size={26} />
            <p className="mt-2 font-medium text-sm">Update Schedule</p>
          </motion.div>
        </div>

        {/* Today's Patients */}
        <motion.div
          variants={fadeUp}
          className="bg-white border border-blue-100 rounded-2xl p-6 shadow-sm hover:shadow-md transition"
        >
          <div className="flex items-center gap-2 mb-4">
            <ClipboardList className="text-blue-500" size={20} />
            <h3 className="font-semibold text-blue-700 text-lg">Today's Patients</h3>
          </div>

          {appointmentsList.length === 0 ? (
            <div className="text-center py-10">
              <p className="text-gray-500">No patients scheduled for today.</p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 gap-4">
              {patients.map((p, i) => (
                <div
                  key={i}
                  className="p-4 border border-blue-100 rounded-xl hover:bg-blue-50 transition"
                >
                  <h4 className="font-semibold text-blue-700 text-lg">{p.name}</h4>
                  <p className="text-sm text-gray-600 font-medium">
                    🩺 {p.issue}
                  </p>
                  <p className="text-sm text-blue-600 mt-1">⏰ {p.time}</p>
                </div>
              ))}
            </div>
          )}
        </motion.div>

        {/* Appointments List */}
        <motion.div
          variants={fadeUp}
          className="bg-white border border-blue-100 rounded-2xl p-6 shadow-sm hover:shadow-md transition"
        >
          <div className="flex items-center gap-2 mb-3">
            <FileText className="text-blue-500" size={20} />
            <h3 className="font-semibold text-blue-700 text-lg">Appointments</h3>
          </div>

          {appointmentsList.length === 0 ? (
            <div className="text-center py-10">
              <p className="text-gray-500">No appointments found.</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left text-gray-700">
                <thead className="bg-blue-50 text-blue-700 font-semibold">
                  <tr>
                    <th className="px-4 py-2">Patient</th>
                    <th className="px-4 py-2">Disease</th>
                    <th className="px-4 py-2">Date</th>
                    <th className="px-4 py-2">Time</th>
                    <th className="px-4 py-2">Status</th>
                    <th className="px-4 py-2">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {appointmentsList.map((a) => (
                    <tr key={a._id || a.id} className="border-t border-blue-100 hover:bg-blue-50 transition">
                      <td className="px-4 py-2 font-medium text-blue-700">{a.patientId?.fullname || a.patient || a.patientName}</td>
                      <td className="px-4 py-2 text-gray-700">{a.department || a.details}</td>
                      <td className="px-4 py-2">{a.day || a.date || a.createdAt}</td>
                      <td className="px-4 py-2">{a.startTime || a.time}</td>
                      <td className="px-4 py-2">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${a.status === "Booked" || a.status === "Confirmed" ? "bg-green-100 text-green-700" : "bg-yellow-100 text-yellow-700"}`}>{a.status}</span>
                      </td>
                      <td className="px-4 py-2">
                        <button className="text-blue-600 hover:underline text-sm font-medium" onClick={() => { setSelectedAppointment(a); setShowAppointmentDetail(true); }}>
                          View
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </motion.div>

        {/* Schedule */}
        <motion.div
          variants={fadeUp}
          className="bg-white border border-blue-100 rounded-2xl p-6 shadow-sm hover:shadow-md transition"
        >
          <div className="flex items-center gap-2 mb-3">
            <Clock className="text-blue-500" size={20} />
            <h3 className="font-semibold text-blue-700 text-lg">Weekly Schedule</h3>
          </div>

          {schedule.length === 0 ? (
            <p className="text-gray-500 text-sm">No schedule added yet.</p>
          ) : (
            <div className="grid sm:grid-cols-2 gap-4">
              {schedule.map((s, i) => (
                <div
                  key={i}
                  className="p-4 border border-gray-100 rounded-lg hover:border-blue-200 transition"
                >
                  <p className="font-medium text-gray-800">{s.day}</p>
                  <p className="text-gray-500 text-sm">
                    {s.start} - {s.end}
                  </p>
                </div>
              ))}
            </div>
          )}
        </motion.div>
      </motion.div>

      {/* Appointment Details Modal */}
      <AnimatePresence>
        {showAppointmentDetail && selectedAppointment && (
          <motion.div
            className="fixed inset-0 bg-black/40 flex items-center justify-center z-50"
            onClick={() => setShowAppointmentDetail(false)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              onClick={(e) => e.stopPropagation()}
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 50, opacity: 0 }}
              className="bg-white rounded-2xl p-6 w-[90%] max-w-lg shadow-lg"
            >
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-xl font-semibold text-blue-700">
                  Appointment Details
                </h3>
                <X
                  size={22}
                  className="cursor-pointer text-gray-500 hover:text-blue-700"
                  onClick={() => setShowAppointmentDetail(false)}
                />
              </div>

              <div className="space-y-3 text-sm text-gray-700">
                <p>
                  <strong>Patient:</strong> {selectedAppointment.patient}
                </p>
                <p>
                  <strong>Disease:</strong> {selectedAppointment.disease}
                </p>
                <p>
                  <strong>Date:</strong> {selectedAppointment.date} —{" "}
                  <strong>Time:</strong> {selectedAppointment.time}
                </p>
                <p>
                  <strong>Details:</strong> {selectedAppointment.details}
                </p>
              </div>

              {/* Status Controls */}
              <div className="mt-5 flex gap-2">
                {selectedAppointment.status === "Pending" && (
                  <button
                    onClick={() =>
                      handleStatusChange(selectedAppointment.id, "Confirmed")
                    }
                    className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition text-sm"
                  >
                    Confirm
                  </button>
                )}
                {selectedAppointment.status === "Confirmed" && (
                  <button
                    onClick={() =>
                      handleStatusChange(selectedAppointment.id, "Completed")
                    }
                    className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700 transition text-sm"
                  >
                    Mark Completed
                  </button>
                )}
              </div>

              {/* Prescription Form */}
              {selectedAppointment.status === "Completed" && (
                <form
                  onSubmit={handlePrescriptionSubmit}
                  className="mt-6 flex flex-col gap-3"
                >
                  <h4 className="text-blue-700 font-semibold">
                    Add Prescription & Notes
                  </h4>
                  <textarea
                    placeholder="Prescription details..."
                    value={prescription}
                    onChange={(e) => setPrescription(e.target.value)}
                    rows="3"
                    className="border border-blue-200 rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-400 outline-none resize-none"
                  />
                  <textarea
                    placeholder="Doctor's notes..."
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    rows="2"
                    className="border border-blue-200 rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-400 outline-none resize-none"
                  />
                  <button
                    type="submit"
                    className="bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition font-medium"
                  >
                    Save to Patient History
                  </button>
                </form>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default DoctorDashboard;
