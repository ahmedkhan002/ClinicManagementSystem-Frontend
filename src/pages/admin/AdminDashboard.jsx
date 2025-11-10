import React, { useState } from "react";
import {
  Users,
  CalendarDays,
  Stethoscope,
  Plus,
  FileText,
  X,
  Trash2,
  BarChart3,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useRegisterDoctorMutation, useRegisterAdminMutation } from "../../redux/apiSlice";

const AdminDashboard = () => {
  const [showAddDoctor, setShowAddDoctor] = useState(false);
  const [showAddAdmin, setShowAddAdmin] = useState(false);
  const [selectedDoctor, setSelectedDoctor] = useState(null);

  const [doctors, setDoctors] = useState([
    { id: 1, name: "Dr. Sarah Johnson", specialization: "Cardiology", email: "sarah.johnson@clinic.com" },
    { id: 2, name: "Dr. Emily Clark", specialization: "Dermatology", email: "emily.clark@clinic.com" },
  ]);

  const [registerDoctor, { isLoading: registeringDoctor }] = useRegisterDoctorMutation()
  const [registerAdmin, { isLoading: registeringAdmin }] = useRegisterAdminMutation()

  const [patients] = useState([
    { id: 1, name: "John Doe", age: 32, disease: "Flu" },
    { id: 2, name: "Emma Watson", age: 25, disease: "Allergy" },
    { id: 3, name: "Mark Lee", age: 41, disease: "Diabetes" },
  ]);

  const [appointments] = useState([
    { id: 1, doctor: "Dr. Sarah Johnson", patient: "John Doe", date: "Nov 10, 2025", time: "10:30 AM", status: "Confirmed" },
    { id: 2, doctor: "Dr. Emily Clark", patient: "Emma Watson", date: "Nov 10, 2025", time: "11:45 AM", status: "Pending" },
  ]);

  const fadeUp = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  const handleAddDoctor = async (e) => {
    e.preventDefault();
    const formEl = e.target;
    const formData = new FormData(formEl);
    formData.set('role', 'doctor')
    try {
      const res = await registerDoctor(formData).unwrap()
      if (res.success) {
        const newDoc = {
          id: Date.now(),
          name: formData.get('fullname') || formData.get('name'),
          specialization: formData.get('specialization'),
          email: formData.get('email'),
        }
        setDoctors((d) => [...d, newDoc])
        setShowAddDoctor(false)
      } else {
        alert(res.message || 'Failed to add doctor')
      }
    } catch (err) {
      alert(err?.data?.message || err.message || 'Registration failed')
    }
  };

  const handleAddAdmin = async (e) => {
    e.preventDefault();
    const formEl = e.target;
    const formData = new FormData(formEl);
    formData.set('role', 'admin')
    try {
      const res = await registerAdmin(formData).unwrap()
      if (res.success) {
        setShowAddAdmin(false)
        alert('Admin created successfully')
      } else {
        alert(res.message || 'Failed to add admin')
      }
    } catch (err) {
      alert(err?.data?.message || err.message || 'Registration failed')
    }
  }

  const handleRemoveDoctor = (id) => {
    if (window.confirm("Are you sure you want to remove this doctor?")) {
      setDoctors(doctors.filter((d) => d.id !== id));
    }
  };

  return (
    <section className="min-h-screen bg-gradient-to-b from-blue-50 to-white flex justify-center px-4 py-10">
      <motion.div
        initial="hidden"
        animate="visible"
        variants={fadeUp}
        className="w-full max-w-7xl flex flex-col gap-10"
      >
        {/* Add Doctor Modal */}
        <AnimatePresence>
          {showAddDoctor && (
            <motion.div
              className="fixed inset-0 bg-black/40 flex items-center justify-center z-50"
              onClick={() => setShowAddDoctor(false)}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <motion.div
                onClick={(e) => e.stopPropagation()}
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: 50, opacity: 0 }}
                className="bg-white rounded-2xl p-6 w-[90%] max-w-md shadow-lg"
              >
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-xl font-semibold text-blue-700">Add New Doctor</h3>
                  <X size={22} className="cursor-pointer text-gray-500 hover:text-blue-700" onClick={() => setShowAddDoctor(false)} />
                </div>

                <form onSubmit={handleAddDoctor} className="flex flex-col gap-4" encType="multipart/form-data">
                  <input type="text" name="fullname" placeholder="Full Name" required className="border border-blue-200 rounded-md px-4 py-2 focus:ring-2 focus:ring-blue-400 outline-none" />
                  <input type="email" name="email" placeholder="Email" required className="border border-blue-200 rounded-md px-4 py-2 focus:ring-2 focus:ring-blue-400 outline-none" />
                  <input type="text" name="specialization" placeholder="Specialization" required className="border border-blue-200 rounded-md px-4 py-2 focus:ring-2 focus:ring-blue-400 outline-none" />
                  <input type="text" name="phone" placeholder="Phone" required className="border border-blue-200 rounded-md px-4 py-2 focus:ring-2 focus:ring-blue-400 outline-none" />
                  <input type="text" name="address" placeholder="Address" required className="border border-blue-200 rounded-md px-4 py-2 focus:ring-2 focus:ring-blue-400 outline-none" />
                  <input type="text" name="Degree" placeholder="Degree" required className="border border-blue-200 rounded-md px-4 py-2 focus:ring-2 focus:ring-blue-400 outline-none" />
                  <input type="number" name="age" placeholder="Age" required className="border border-blue-200 rounded-md px-4 py-2 focus:ring-2 focus:ring-blue-400 outline-none" />
                  <input type="text" name="schedule" placeholder="Schedule" required className="border border-blue-200 rounded-md px-4 py-2 focus:ring-2 focus:ring-blue-400 outline-none" />
                  <input type="password" name="password" placeholder="Password" required className="border border-blue-200 rounded-md px-4 py-2 focus:ring-2 focus:ring-blue-400 outline-none" />
                  <input type="file" name="profileImage" />
                  <button type="submit" className="bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition font-medium">Add Doctor</button>
                </form>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Add Admin Modal */}
        <AnimatePresence>
          {showAddAdmin && (
            <motion.div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50" onClick={() => setShowAddAdmin(false)} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <motion.div onClick={(e) => e.stopPropagation()} initial={{ y: 50, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 50, opacity: 0 }} className="bg-white rounded-2xl p-6 w-[90%] max-w-md shadow-lg">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-xl font-semibold text-blue-700">Add New Admin</h3>
                  <X size={22} className="cursor-pointer text-gray-500 hover:text-blue-700" onClick={() => setShowAddAdmin(false)} />
                </div>
                <form onSubmit={handleAddAdmin} className="flex flex-col gap-4" encType="multipart/form-data">
                  <input type="text" name="fullname" placeholder="Full Name" required className="border border-blue-200 rounded-md px-4 py-2 focus:ring-2 focus:ring-blue-400 outline-none" />
                  <input type="email" name="email" placeholder="Email" required className="border border-blue-200 rounded-md px-4 py-2 focus:ring-2 focus:ring-blue-400 outline-none" />
                  <input type="text" name="phone" placeholder="Phone" required className="border border-blue-200 rounded-md px-4 py-2 focus:ring-2 focus:ring-blue-400 outline-none" />
                  <input type="text" name="address" placeholder="Address" required className="border border-blue-200 rounded-md px-4 py-2 focus:ring-2 focus:ring-blue-400 outline-none" />
                  <input type="number" name="age" placeholder="Age" required className="border border-blue-200 rounded-md px-4 py-2 focus:ring-2 focus:ring-blue-400 outline-none" />
                  <input type="password" name="password" placeholder="Password" required className="border border-blue-200 rounded-md px-4 py-2 focus:ring-2 focus:ring-blue-400 outline-none" />
                  <input type="file" name="profileImage" />
                  <button type="submit" className="bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition font-medium">Add Admin</button>
                </form>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
          <div className="flex justify-between items-center mb-3">
            <h3 className="font-semibold text-blue-700 text-lg flex items-center gap-2">
              <Stethoscope className="text-blue-500" size={20} /> Manage Doctors
            </h3>
            <button
              onClick={() => setShowAddDoctor(true)}
              className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition flex items-center gap-1"
            >
              <Plus size={18} /> Add Doctor
            </button>
            <button
              onClick={() => setShowAddAdmin(true)}
              className="ml-3 bg-gray-700 text-white px-4 py-2 rounded-md hover:bg-gray-800 transition flex items-center gap-1"
            >
              Add Admin
            </button>
          </div>

          {doctors.length === 0 ? (
            <p className="text-gray-500 text-sm text-center py-6">
              No doctors registered yet.
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left text-gray-700">
                <thead className="bg-blue-50 text-blue-700 font-semibold">
                  <tr>
                    <th className="px-4 py-2">Name</th>
                    <th className="px-4 py-2">Specialization</th>
                    <th className="px-4 py-2">Email</th>
                    <th className="px-4 py-2 text-center">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {doctors.map((doc) => (
                    <tr
                      key={doc.id}
                      className="border-t border-blue-100 hover:bg-blue-50 transition"
                    >
                      <td className="px-4 py-2 font-medium text-gray-800">{doc.name}</td>
                      <td className="px-4 py-2">{doc.specialization}</td>
                      <td className="px-4 py-2 text-gray-600">{doc.email}</td>
                      <td className="px-4 py-2 text-center">
                        <button
                          onClick={() => handleRemoveDoctor(doc.id)}
                          className="text-red-500 hover:text-red-700"
                        >
                          <Trash2 size={18} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </motion.div>

        {/* Appointment Overview */}
        <motion.div
          variants={fadeUp}
          className="bg-white border border-blue-100 rounded-2xl p-6 shadow-sm hover:shadow-md transition"
        >
          <div className="flex items-center gap-2 mb-3">
            <FileText className="text-blue-500" size={20} />
            <h3 className="font-semibold text-blue-700 text-lg">
              Appointment Overview
            </h3>
          </div>

          {appointments.length === 0 ? (
            <p className="text-gray-500 text-center py-6 text-sm">
              No appointments today.
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left text-gray-700">
                <thead className="bg-blue-50 text-blue-700 font-semibold">
                  <tr>
                    <th className="px-4 py-2">Doctor</th>
                    <th className="px-4 py-2">Patient</th>
                    <th className="px-4 py-2">Date</th>
                    <th className="px-4 py-2">Time</th>
                    <th className="px-4 py-2">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {appointments.map((a) => (
                    <tr
                      key={a.id}
                      className="border-t border-blue-100 hover:bg-blue-50 transition"
                    >
                      <td className="px-4 py-2 text-gray-800">{a.doctor}</td>
                      <td className="px-4 py-2">{a.patient}</td>
                      <td className="px-4 py-2">{a.date}</td>
                      <td className="px-4 py-2">{a.time}</td>
                      <td className="px-4 py-2">
                        <span
                          className={`px-2 py-1 rounded-full text-xs font-medium ${
                            a.status === "Confirmed"
                              ? "bg-green-100 text-green-700"
                              : "bg-yellow-100 text-yellow-700"
                          }`}
                        >
                          {a.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
      </motion.div>

      
    </section>
  );
};

export default AdminDashboard;
