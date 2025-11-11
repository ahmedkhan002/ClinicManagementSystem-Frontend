import React, { useState } from "react";
import {
  CalendarDays,
  FileText,
  Plus,
  Heart,
  Clock,
  User,
  Stethoscope,
  ClipboardList,
  X,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useGetDataQuery, useGetAppointmentsQuery, useGetCaseHistoryQuery } from "../../redux/patientApi";
import { useGetCurrentUserQuery, useLogoutMutation } from "../../redux/authApi";
import { useDispatch } from 'react-redux'
import { clearCredentials } from '../../redux/authSlice'
import { useNavigate } from 'react-router'

const PatientDashboard = () => {
  const { data, isLoading } = useGetDataQuery()
  const { data: authData } = useGetCurrentUserQuery()
  const userId = authData?.user?.id
  const { data: apptRes, isFetching: apptLoading } = useGetAppointmentsQuery(userId, { skip: !userId })
  const [logout, { isLoading: isLoggingOut }] = useLogoutMutation()
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const [showNew, setShowNew] = useState(false);
  const [showReport, setShowReport] = useState(null);
  const { data: caseRes } = useGetCaseHistoryQuery(undefined, { skip: !userId })
  const caseHistoryList = caseRes?.entries || []
  const appointmentsList = apptRes?.appointments || []


  const fadeUp = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <section className="min-h-screen bg-gradient-to-b from-blue-50 to-white flex justify-center px-4 py-10">
      <motion.div
        initial="hidden"
        animate="visible"
        variants={fadeUp}
        className="w-full max-w-5xl flex flex-col gap-10"
      >
        {/* Header */}
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center">
          <div className="w-16 h-16 rounded-full overflow-hidden bg-gray-100">
            {data?.profileImg ? (
              <img src={data.profileImg} alt="profile" className="w-full h-full object-cover" />
            ) : (
              <User className="text-blue-400" size={40} />
            )}
          </div>
           <div className="flex items-center justify-between w-full gap-4">
              <div>
                <h1 className="text-3xl font-semibold text-blue-700">Welcome, {data?.name || 'Back'}</h1>
                <p className="text-gray-500 mt-2">Manage your appointments and track your health with ease.</p>
              </div>
            </div>
            </div>
          <button
            onClick={async () => {
              try {
                await logout().unwrap()
              } catch (err) {
                // ignore error
              }
              dispatch(clearCredentials())
              toast.success('Logged out successfully')
              setTimeout(() => {
                window.location.reload()
              }, 1000);

            }}
            disabled={isLoggingOut}
            className="ml-4 px-3 py-1 bg-red-500 text-white rounded-md hover:bg-red-600"
          >
            {isLoggingOut ? 'Logging out...' : 'Logout'}
          </button>
        </div>

        {/* Overview Section */}
        {(apptRes?.appointments?.length || appointmentsList.length) === 0 ? (
          <motion.div
            variants={fadeUp}
            className="bg-white border border-blue-100 rounded-2xl shadow-sm p-10 flex flex-col items-center text-center"
          >
            <CalendarDays className="text-blue-400 mb-3" size={42} />
            <h3 className="text-xl font-semibold text-blue-700 mb-2">
              No Appointments Scheduled
            </h3>
            <p className="text-gray-600 mb-5 max-w-sm">
              You don’t have any upcoming appointments. Click below to book your first
              appointment with a doctor.
            </p>
            <button
              onClick={() => setShowNew(true)}
              className="bg-blue-600 cursor-pointer text-white px-6 py-2 rounded-md font-medium hover:bg-blue-700 transition flex items-center gap-2"
            >
              <Plus size={18} /> Book New Appointment
            </button>
          </motion.div>
        ) : (
          <div className="grid gap-6 md:grid-cols-3">
            {appointmentsList.map((a, i) => (
              <motion.div
                key={i}
                variants={fadeUp}
                className="bg-white border border-blue-100 rounded-2xl p-6 shadow-sm hover:shadow-md transition"
              >
                <h3 className="font-semibold text-blue-700 mb-2">{a.doctor}</h3>
                <p className="text-sm text-gray-600">{a.department}</p>
                <p className="mt-2 text-gray-500 text-sm">
                  📅 {a.date} — ⏰ {a.time}
                </p>
                <p
                  className={`mt-3 inline-block px-3 py-1 rounded-full text-xs font-medium ${a.status === "Confirmed"
                    ? "bg-green-100 text-green-700"
                    : "bg-yellow-100 text-yellow-700"
                    }`}
                >
                  {a.status}
                </p>
              </motion.div>
            ))}
          </div>
        )}

        {/* Case History */}
        <motion.div
          variants={fadeUp}
          className="bg-white border border-blue-100 rounded-2xl p-6 shadow-sm hover:shadow-md transition"
        >
          <div className="flex items-center gap-2 mb-4">
            <Heart className="text-blue-500" size={20} />
            <h3 className="font-semibold text-blue-700 text-lg">Case History</h3>
          </div>

          {caseHistoryList.length === 0 ? (
            <div className="text-center text-gray-500 py-6">
              <FileText size={30} className="mx-auto mb-2 text-blue-300" />
              <p>No previous medical records found.</p>
            </div>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2">
              {caseHistoryList.map((c) => (
                <div key={c._id || c.id} onClick={() => setShowReport(c)} className="p-4 border border-blue-100 rounded-xl cursor-pointer hover:bg-blue-50 transition">
                  <h4 className="font-medium text-gray-800">{c.diagnosis}</h4>
                  <p className="text-sm text-gray-500">{new Date(c.date || c.createdAt).toLocaleDateString()}</p>
                  <p className="text-sm text-blue-600 mt-1">{c.doctorId?.fullname || c.doctor}</p>
                </div>
              ))}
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
            <h3 className="font-semibold text-blue-700 text-lg">Today’s Schedule</h3>
          </div>

          {appointmentsList.length === 0 ? (
            <p className="text-gray-500 text-sm">You have no appointments scheduled today.</p>
          ) : (
            <div className="grid sm:grid-cols-2 gap-4 text-sm text-gray-700">
              {appointmentsList.map((a, i) => (
                <div key={i} className="border border-gray-100 p-4 rounded-lg hover:border-blue-200 transition">
                  <p className="font-medium text-gray-800">{a.department || a.doctorId?.specialization}</p>
                  <p className="text-gray-500">{a.startTime || a.time}</p>
                </div>
              ))}
            </div>
          )}
        </motion.div>
      </motion.div>

      {/* Appointment Booking Modal */}
      <AnimatePresence>
        {showNew && (
          <motion.div
            className="fixed inset-0 bg-black/40 flex items-center justify-center z-50"
            onClick={() => setShowNew(false)}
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
                  Book New Appointment
                </h3>
                <X
                  size={22}
                  className="cursor-pointer text-gray-500 hover:text-blue-700"
                  onClick={() => setShowNew(false)}
                />
              </div>

              <form className="flex flex-col gap-4">
                <div className="grid sm:grid-cols-2 gap-3">
                  <input
                    type="text"
                    placeholder="Full Name"
                    className="border border-blue-200 rounded-md px-4 py-2 focus:ring-2 focus:ring-blue-400 outline-none"
                  />
                  <input
                    type="email"
                    placeholder="Email"
                    className="border border-blue-200 rounded-md px-4 py-2 focus:ring-2 focus:ring-blue-400 outline-none"
                  />
                </div>
                <select className="border border-blue-200 rounded-md px-4 py-2 focus:ring-2 focus:ring-blue-400 outline-none">
                  <option>Select Department</option>
                  <option>Cardiology</option>
                  <option>Dermatology</option>
                  <option>Neurology</option>
                  <option>General Medicine</option>
                </select>
                <input
                  type="text"
                  placeholder="Doctor Name"
                  className="border border-blue-200 rounded-md px-4 py-2 focus:ring-2 focus:ring-blue-400 outline-none"
                />
                <input
                  type="date"
                  className="border border-blue-200 rounded-md px-4 py-2 focus:ring-2 focus:ring-blue-400 outline-none"
                />
                <input
                  type="time"
                  className="border border-blue-200 rounded-md px-4 py-2 focus:ring-2 focus:ring-blue-400 outline-none"
                />
                <textarea
                  rows="3"
                  placeholder="Describe your symptoms or reason for visit"
                  className="border border-blue-200 rounded-md px-4 py-2 focus:ring-2 focus:ring-blue-400 outline-none resize-none"
                ></textarea>
                <button
                  type="submit"
                  className="bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition font-medium"
                >
                  Confirm Appointment
                </button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Case History Report Modal */}
      <AnimatePresence>
        {showReport && (
          <motion.div
            className="fixed inset-0 bg-black/40 flex items-center justify-center z-50"
            onClick={() => setShowReport(null)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              onClick={(e) => e.stopPropagation()}
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-2xl p-6 w-[90%] max-w-lg shadow-lg"
            >
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-xl font-semibold text-blue-700">
                  {showReport.title}
                </h3>
                <X
                  size={22}
                  className="cursor-pointer text-gray-500 hover:text-blue-700"
                  onClick={() => setShowReport(null)}
                />
              </div>

              <p className="text-gray-600 mb-2">
                <strong>Doctor:</strong> {showReport.doctor}
              </p>
              <p className="text-gray-600 mb-2">
                <strong>Department:</strong> {showReport.department}
              </p>
              <p className="text-gray-600 mb-4">
                <strong>Date:</strong> {showReport.date}
              </p>
              <h4 className="font-medium text-blue-700 mb-2">Prescription:</h4>
              <ul className="list-disc ml-5 text-gray-700 mb-4">
                {showReport.prescription.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
              <p className="text-gray-700 text-sm">
                <strong>Doctor’s Notes:</strong> {showReport.notes}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default PatientDashboard;