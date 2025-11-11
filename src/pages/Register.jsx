import React, { useState, useCallback } from "react";
import { useRegisterPatientMutation } from "../redux/patientApi";
import { useNavigate } from "react-router";
import { useDropzone } from "react-dropzone";
import { Upload } from "lucide-react";
import toast from "react-hot-toast";

const Register = () => {
  const [role] = useState("patient");
  const [file, setFile] = useState(null);
  const [registerPatient, { isLoading }] = useRegisterPatientMutation()
  const navigate = useNavigate()

  const onDrop = useCallback((acceptedFiles) => {
    if (acceptedFiles && acceptedFiles[0]) {
      setFile(Object.assign(acceptedFiles[0], { preview: URL.createObjectURL(acceptedFiles[0]) }));
    }
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { "image/*": [] },
    multiple: false,
  });

  const handleSubmit = async (e) => {
    e.preventDefault()
    // gather form values
    const form = e.target
    const fullname = form.fullname.value
    const email = form.email.value
    const phone = form.phone.value
    const age = form.age.value
    const address = form.address.value
    const password = form.password.value
    const confirm = form.confirm.value

    if (password !== confirm) {
      toast.error('Passwords do not match')
      return
    }

    const formData = new FormData()
    formData.append('fullname', fullname)
    formData.append('email', email)
    formData.append('phone', phone)
    formData.append('age', age)
    formData.append('address', address)
    formData.append('password', password)
    formData.append('role', role)
    if (file) formData.append('profileImage', file)

    try {
      const res = await registerPatient(formData).unwrap()
      if (res.success) {
        toast.success('Registration successful! Please log in.')
        setTimeout(() => {
           navigate('/login')
        }, 500);
       
      } else {
        toast.error(res.message || 'Registration failed')
      }
    } catch (err) {
      toast.error(err?.data?.message || err.message || 'Registration failed')
    }
  }

  return (
    <section className="flex items-center py-10 justify-center min-h-screen bg-gradient-to-br from-blue-100 to-white">
      <div className="w-full max-w-lg bg-white rounded-2xl shadow-lg p-8 border border-blue-100">
        <h1 className="text-3xl font-semibold text-center text-blue-700 mb-4">
          Clinic Management System
        </h1>
        <h2 className="text-xl font-medium text-center text-gray-700 mb-8">
          Create an Account
        </h2>

  <form onSubmit={handleSubmit} className="flex flex-col gap-5" name="registerForm">
          {/* Full Name */}
          <div>
            <label className="block text-gray-600 text-sm mb-2 font-medium">
              Full Name
            </label>
            <input
              name="fullname"
              type="text"
              placeholder="Enter your full name"
              required
              className="w-full px-4 py-2 border border-blue-200 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
            />
          </div>

          {/* Email */}
          <div>
            <label className="block text-gray-600 text-sm mb-2 font-medium">
              Email Address
            </label>
            <input
              name="email"
              type="email"
              placeholder="Enter your email"
              required
              className="w-full px-4 py-2 border border-blue-200 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
            />
          </div>

          {/* Phone & Age */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-gray-600 text-sm mb-2 font-medium">
                Phone
              </label>
              <input
                name="phone"
                type="text"
                placeholder="Enter phone number"
                required
                className="w-full px-4 py-2 border border-blue-200 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
              />
            </div>
            <div>
              <label className="block text-gray-600 text-sm mb-2 font-medium">
                Age
              </label>
              <input
                name="age"
                type="number"
                placeholder="Enter age"
                required
                className="w-full px-4 py-2 border border-blue-200 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
              />
            </div>
          </div>

          {/* Address */}
          <div>
            <label className="block text-gray-600 text-sm mb-2 font-medium">
              Address
            </label>
            <textarea
              name="address"
              placeholder="Enter your address"
              required
              rows="2"
              className="w-full px-4 py-2 border border-blue-200 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400 transition resize-none"
            ></textarea>
          </div>

          {/* Passwords */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-gray-600 text-sm mb-2 font-medium">
                Password
              </label>
              <input
                name="password"
                type="password"
                placeholder="Enter password"
                required
                className="w-full px-4 py-2 border border-blue-200 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
              />
            </div>
            <div>
              <label className="block text-gray-600 text-sm mb-2 font-medium">
                Confirm Password
              </label>
              <input
                name="confirm"
                type="password"
                placeholder="Confirm password"
                required
                className="w-full px-4 py-2 border border-blue-200 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
              />
            </div>
          </div>

          {/* Image Upload */}
          <div>
            <label className="block text-gray-600 text-sm mb-2 font-medium">
              Upload Profile Image
            </label>
              <div
              {...getRootProps()}
              className={`border-2 border-dashed rounded-lg p-6 text-center cursor-pointer transition 
              ${isDragActive ? "border-blue-500 bg-blue-50" : "border-blue-200 bg-blue-100/30 hover:bg-blue-50"}`}
            >
              <input {...getInputProps()} />
              {file ? (
                <div className="flex flex-col items-center">
                  <img
                    src={file.preview}
                    alt="Preview"
                    className="h-24 w-24 rounded-full object-cover mb-2"
                  />
                  <p className="text-sm text-gray-600">{file.name}</p>
                </div>
              ) : (
                <div className="flex flex-col items-center text-blue-600">
                  <Upload size={24} />
                  <p className="text-sm mt-2">Drag & drop or click to upload</p>
                </div>
              )}
            </div>
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-2 mt-2 cursor-pointer bg-blue-600 hover:bg-blue-700 transition text-white font-semibold rounded-md shadow-md"
          >
            {isLoading ? 'Registering...' : 'Register'}
          </button>
        </form>

        <p className="text-center text-gray-600 text-sm mt-6">
          Already have an account?{" "}
          <a
            href="/login"
            className="text-blue-600 hover:text-blue-800 font-medium"
          >
            Log in
          </a>
        </p>
      </div>
    </section>
  );
};

export default Register;
