import React, { useState } from 'react';
import {
  Users,
  CalendarDays,
  Stethoscope,
  Plus,
  FileText,
  X,
  Trash2,
  UserPlus,
  Shield,
} from 'lucide-react';
import { useLogoutMutation, useGetCurrentUserQuery } from '../../redux/authApi'
import { useDispatch } from 'react-redux'
import { clearCredentials } from '../../redux/authSlice'
import { useNavigate } from 'react-router'
import toast from 'react-hot-toast';
import {
  useRegisterAdminMutation,
  useGetDataQuery,
  useDeleteDoctorMutation,
  useDeletePatientMutation,
} from '../../redux/adminApi';
import { useRegisterDoctorMutation } from '../../redux/doctorApi';

const AdminDashboard = () => {
  const [showAddDoctor, setShowAddDoctor] = useState(false);
  const [showAddAdmin, setShowAddAdmin] = useState(false);

  const { data, isLoading, refetch } = useGetDataQuery();
  const [registerDoctor, { isLoading: registeringDoctor }] = useRegisterDoctorMutation();
  const [registerAdmin, { isLoading: registeringAdmin }] = useRegisterAdminMutation();
  const [deleteDoctor] = useDeleteDoctorMutation();
  const [deletePatient] = useDeletePatientMutation();

  const doctors = data?.Doctors || data?.doctors || [];
  const patients = data?.Patients || data?.patients || [];
  const appointmentsFromApi = data?.appointments || [];
  const profileImg = data?.profileImg;
  const name = data?.name || 'Admin Dashboard';
  const [logout, { isLoading: isLoggingOut }] = useLogoutMutation()
  const dispatch = useDispatch()
  const navigate = useNavigate()

  //  Handle adding a doctor
  const handleAddDoctor = async (e) => {
    e.preventDefault();
    const formEl = e.target;
    const formData = new FormData(formEl);
    formData.set('role', 'doctor');

    try {
      const res = await registerDoctor(formData).unwrap();
      if (res.success) {
        toast.success('Doctor added successfully');
        refetch();
        setShowAddDoctor(false);
      } else {
        toast.error(res.message || 'Failed to add doctor');
      }
    } catch (err) {
      toast.error(err?.data?.message || err.message || 'Registration failed');
    }
  };

  //  Handle adding an admin
  const handleAddAdmin = async (e) => {
    e.preventDefault();
    const formEl = e.target;
    const formData = new FormData(formEl);
    formData.set('role', 'admin');
    try {
      const res = await registerAdmin(formData).unwrap();
      if (res.success) {
        toast.success('Admin created successfully');
        setShowAddAdmin(false);
      } else {
        toast.error(res.message || 'Failed to add admin');
      }
    } catch (err) {
      toast.error(err?.data?.message || err.message || 'Registration failed');
    }
  };

  //  Handle deleting doctor / patient
  const handleRemoveDoctor = async (id) => {
    if (!window.confirm('Are you sure you want to remove this doctor?')) return;
    try {
      await deleteDoctor(id).unwrap();
      toast.success('Doctor deleted');
      refetch();
    } catch (err) {
      toast.error(err?.data?.message || err.message || 'Delete failed');
    }
  };

  const handleRemovePatient = async (id) => {
    if (!window.confirm('Are you sure you want to remove this patient?')) return;
    try {
      await deletePatient(id).unwrap();
      toast.success('Patient deleted');
      refetch();
    } catch (err) {
      toast.error(err?.data?.message || err.message || 'Delete failed');
    }
  };

  // ✅ Loading state
  if (isLoading)
    return (
      <div className="min-h-screen flex items-center justify-center text-gray-600">
        Loading Admin Dashboard...
      </div>
    );

  const statsCards = [
    {
      title: 'Total Doctors',
      value: doctors.length,
      icon: Stethoscope,
      bgGradient: 'from-blue-500 to-blue-600',
    },
    {
      title: 'Total Patients',
      value: patients.length,
      icon: Users,
      bgGradient: 'from-green-500 to-green-600',
    },
    {
      title: 'Appointments',
      value: appointmentsFromApi.length,
      icon: CalendarDays,
      bgGradient: 'from-purple-500 to-purple-600',
    },
  ];

  return (
    <section className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 px-4 py-8 md:px-8 lg:px-12">
      <div className="max-w-7xl mx-auto">

        {/* Add Doctor Modal */}
        {showAddDoctor && (
          <div
            className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4"
            onClick={() => setShowAddDoctor(false)}
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-3xl p-8 w-full max-w-2xl shadow-2xl max-h-[95vh]"
            >
              <div className="flex justify-between items-center mb-6">
                <div className="flex items-center gap-3">
                  <div className="p-3 bg-blue-100 rounded-xl">
                    <UserPlus className="text-blue-600" size={24} />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-800">Add New Doctor</h3>
                </div>
                <button
                  onClick={() => setShowAddDoctor(false)}
                  className="p-2 hover:bg-gray-100 rounded-lg transition hover:rotate-90 duration-300"
                >
                  <X size={24} className="text-gray-500" />
                </button>
              </div>

              <form onSubmit={handleAddDoctor} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <input type="text" name="fullname" placeholder="Full Name" required className="border-2 border-gray-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition" />
                  <input type="email" name="email" placeholder="Email" required className="border-2 border-gray-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition" />
                  <input type="text" name="specialization" placeholder="Specialization" required className="border-2 border-gray-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition" />
                  <input type="text" name="phone" placeholder="Phone" required className="border-2 border-gray-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition" />
                  <input type="text" name="address" placeholder="Address" required className="border-2 border-gray-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition md:col-span-2" />
                  <input type="text" name="Degree" placeholder="Degree" required className="border-2 border-gray-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition" />
                  <input type="number" name="age" placeholder="Age" required className="border-2 border-gray-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition" />
                  <input type="text" name="schedule" placeholder="Schedule" required className="border-2 border-gray-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition" />
                  <input type="password" name="password" placeholder="Password" required className="border-2 border-gray-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition" />
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-2">Profile Image</label>
                    <input type="file" name="profileImage" className="w-full border-2 border-dashed border-gray-300 rounded-xl px-4 py-3 hover:border-blue-500 transition" />
                  </div>
                </div>
                <button
                  className="w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white py-3 rounded-xl hover:shadow-lg transition-all duration-300 font-semibold hover:scale-105 active:scale-95"
                >
                  {registeringDoctor ? 'Adding Doctor...' : 'Add Doctor'}
                </button>
              </form>
            </div>
          </div>
        )}

        {/* Add Admin Modal */}
        {showAddAdmin && (
          <div
            className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4"
            onClick={() => setShowAddAdmin(false)}
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-3xl p-8 w-full max-w-xl max-h-[90vh] shadow-2xl"
            >
              <div className="flex justify-between items-center mb-6">
                <div className="flex items-center gap-3">
                  <div className="p-3 bg-gray-100 rounded-xl">
                    <Shield className="text-gray-700" size={24} />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-800">Add New Admin</h3>
                </div>
                <button
                  onClick={() => setShowAddAdmin(false)}
                  className="p-2 hover:bg-gray-100 rounded-lg transition hover:rotate-90 duration-300"
                >
                  <X size={24} className="text-gray-500" />
                </button>
              </div>

              <form onSubmit={handleAddAdmin} className="flex flex-wrap justify-center w-full gap-4">
                <input type="text" name="fullname" placeholder="Full Name" required className="border-2 border-gray-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-gray-500 focus:border-gray-500 outline-none transition" />
                <input type="email" name="email" placeholder="Email" required className="border-2 border-gray-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-gray-500 focus:border-gray-500 outline-none transition" />
                <input type="text" name="phone" placeholder="Phone" required className="border-2 border-gray-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-gray-500 focus:border-gray-500 outline-none transition" />
                <input type="text" name="address" placeholder="Address" required className="border-2 border-gray-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-gray-500 focus:border-gray-500 outline-none transition" />
                <input type="number" name="age" placeholder="Age" required className="border-2 border-gray-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-gray-500 focus:border-gray-500 outline-none transition" />
                <input type="password" name="password" placeholder="Password" required className="border-2 border-gray-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-gray-500 focus:border-gray-500 outline-none transition" />
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Profile Image</label>
                  <input type="file" name="profileImage" className="w-full border-2 border-dashed border-gray-300 rounded-xl px-4 py-3 hover:border-gray-500 transition" />
                </div>
                <button
                  className="bg-gradient-to-r from-gray-700 block w-full to-gray-800 text-white py-3 rounded-xl hover:shadow-lg transition-all duration-300 font-semibold hover:scale-105 active:scale-95"
                >
                  {registeringAdmin ? 'Adding Admin...' : 'Add Admin'}
                </button>
              </form>
            </div>
          </div>
        )}


        {/* Header */}
        <div className="mb-8">
          <div className="bg-white rounded-3xl shadow-xl p-6 md:p-8 border border-blue-100 flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-4">
              <div className="relative">
                <div className="w-16 h-16 rounded-2xl overflow-hidden bg-gradient-to-br from-blue-500 to-blue-600 shadow-lg ring-4 ring-blue-100">
                  {profileImg ? (
                    <img src={profileImg} alt="admin" className="w-full h-full object-cover" />
                  ) : (
                    <div className="flex items-center justify-center h-full">
                      <Shield className="text-white" size={32} />
                    </div>
                  )}
                </div>
                <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-green-500 rounded-full border-2 border-white"></div>
              </div>
              <div>
                <h1 className="text-2xl md:text-3xl font-bold text-gray-800 mb-1">{name}</h1>
                <p className="text-sm text-gray-500 flex items-center gap-2">
                  <Shield size={14} />
                  Administrator Access
                </p>
              </div>
            </div>
            <div className="flex flex-wrap max-sm:justify-center max-sm:mt-5 gap-3">
              <button
                onClick={() => setShowAddDoctor(true)}
                className="bg-gradient-to-r from-blue-600 to-blue-700 text-white px-6 py-3 rounded-xl hover:shadow-lg transition-all duration-300 flex items-center gap-2 font-medium hover:scale-105 active:scale-95"
              >
                <UserPlus size={18} />
                Add Doctor
              </button>
              <button
                onClick={() => setShowAddAdmin(true)}
                className="bg-gradient-to-r from-gray-700 to-gray-800 text-white px-6 py-3 rounded-xl hover:shadow-lg transition-all duration-300 flex items-center gap-2 font-medium hover:scale-105 active:scale-95"
              >
                <Shield size={18} />
                Add Admin
              </button>
              <button
                onClick={async () => {
                  try {
                    await logout().unwrap()
                  } catch (err) {
                    console.log('Logout error:', err)
                  }
                  dispatch(clearCredentials())
                  toast.success('Logged out successfully')
                  setTimeout(() => {
                    window.location.reload()
                  }, 1000);
                  
                }}
                disabled={isLoggingOut}
                className="bg-red-500 text-white px-4 py-2 rounded-xl hover:bg-red-600 transition font-medium"
              >
                {isLoggingOut ? 'Logging out...' : 'Logout'}
              </button>
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {statsCards.map((stat, i) => {
            const Icon = stat.icon;
            return (
              <div
                key={i}
                className={`bg-gradient-to-br ${stat.bgGradient} rounded-2xl p-6 shadow-lg text-white relative overflow-hidden hover:scale-105 transition-transform duration-300`}
              >
                <div className="absolute top-0 right-0 opacity-10">
                  <Icon size={120} />
                </div>
                <div className="relative z-10">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="p-2 bg-white/20 rounded-lg backdrop-blur-sm">
                      <Icon size={24} />
                    </div>
                    <h3 className="font-semibold text-white/90">{stat.title}</h3>
                  </div>
                  <p className="text-4xl font-bold mt-2">{stat.value}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Doctors List */}
        <div className="bg-white rounded-3xl p-6 shadow-xl border border-blue-100 mb-8">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-blue-100 rounded-xl">
                <Stethoscope className="text-blue-600" size={24} />
              </div>
              <h3 className="text-2xl font-bold text-gray-800">Doctors</h3>
            </div>
            <span className="px-4 py-2 bg-blue-50 text-blue-700 rounded-full text-sm font-semibold">
              {doctors.length} Total
            </span>
          </div>

          <div className="overflow-x-auto rounded-xl border border-gray-200">
            <table className="w-full text-sm">
              {doctors.length === 0 ? (
                <tbody>
                  <tr>
                    <td colSpan="4" className="text-center py-12 text-gray-500">
                      No doctors found.
                    </td>
                  </tr>
                </tbody>
              ) : (
                <tbody>
                  {doctors.map((doc) => (
                    <tr key={doc._id} className="border-t border-gray-100 hover:bg-gray-50 transition">
                      <td className="px-6 py-4 font-medium text-gray-800">{doc.fullname}</td>
                      <td className="px-6 py-4 text-gray-600">{doc.specialization}</td>
                      <td className="px-6 py-4 text-gray-600">{doc.email}</td>
                      <td className="px-6 py-4 text-center">
                        <button
                          onClick={() => handleRemoveDoctor(doc._id)}
                          className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition"
                        >
                          <Trash2 size={18} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              )}
            </table>
          </div>
        </div>

        {/* Patients List */}
        <div className="bg-white rounded-3xl p-6 shadow-xl border border-blue-100 mb-8">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-green-100 rounded-xl">
                <Users className="text-green-600" size={24} />
              </div>
              <h3 className="text-2xl font-bold text-gray-800">Patients</h3>
            </div>
            <span className="px-4 py-2 bg-green-50 text-green-700 rounded-full text-sm font-semibold">
              {patients.length} Total
            </span>
          </div>

          <div className="overflow-x-auto rounded-xl border border-gray-200">
            <table className="w-full text-sm">
              {patients.length === 0 ? (
                <tbody>
                  <tr>
                    <td colSpan="4" className="text-center py-12 text-gray-500">
                      No patients found.
                    </td>
                  </tr>
                </tbody>
              ) : (
                <tbody>
                  {patients.map((p) => (
                    <tr key={p._id} className="border-t border-gray-100 hover:bg-gray-50 transition">
                      <td className="px-6 py-4 font-medium text-gray-800">{p.fullname}</td>
                      <td className="px-6 py-4 text-gray-600">{p.email}</td>
                      <td className="px-6 py-4 text-gray-600">{p.age}</td>
                      <td className="px-6 py-4 text-center">
                        <button
                          onClick={() => handleRemovePatient(p._id)}
                          className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition"
                        >
                          <Trash2 size={18} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              )}
            </table>
          </div>
        </div>

        {/* Appointment Overview */}
        <div className="bg-white rounded-3xl p-6 shadow-xl border border-blue-100">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-purple-100 rounded-xl">
                <CalendarDays className="text-purple-600" size={24} />
              </div>
              <h3 className="text-2xl font-bold text-gray-800">Appointment Overview</h3>
            </div>
            <span className="px-4 py-2 bg-purple-50 text-purple-700 rounded-full text-sm font-semibold">
              {appointmentsFromApi.length} Total
            </span>
          </div>

          <div className="overflow-x-auto rounded-xl border border-gray-200">
            <table className="w-full text-sm">
              {appointmentsFromApi.length === 0 ? (
                <tbody>
                  <tr>
                    <td colSpan="5" className="text-center py-12 text-gray-500">
                      No appointments scheduled.
                    </td>
                  </tr>
                </tbody>
              ) : (
                <tbody>
                  {appointmentsFromApi.map((a) => (
                    <tr key={a._id} className="border-t border-gray-100 hover:bg-gray-50 transition">
                      <td className="px-6 py-4 text-gray-800 font-medium">{a.doctor}</td>
                      <td className="px-6 py-4 text-gray-600">{a.patient}</td>
                      <td className="px-6 py-4 text-gray-600">{a.date || a.createdAt}</td>
                      <td className="px-6 py-4 text-gray-600">{a.startTime || a.time}</td>
                      <td className="px-6 py-4">
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-semibold ${a.status === 'Booked' || a.status === 'Confirmed'
                            ? 'bg-green-100 text-green-700'
                            : 'bg-yellow-100 text-yellow-700'
                            }`}
                        >
                          {a.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              )}
            </table>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AdminDashboard;
