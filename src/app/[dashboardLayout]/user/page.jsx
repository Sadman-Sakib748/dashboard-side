"use client"

import { useEffect, useState } from "react"
import axios from "axios"
import toast, { Toaster } from "react-hot-toast"

export default function DashboardUsers() {
  const [users, setUsers] = useState([])
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
  })
  const [editingUser, setEditingUser] = useState(null)

  const API_URL = "http://localhost:5000/api/users"

  // Fetch users
  const fetchUsers = async () => {
    try {
      const res = await axios.get(API_URL)
      setUsers(res.data)
    } catch (err) {
      toast.error("Failed to fetch users")
    }
  }

  useEffect(() => {
    fetchUsers()
  }, [])

  // Handle form submit (Create / Update)
  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      if (editingUser) {
        await axios.put(`${API_URL}/${editingUser._id}`, formData)
        toast.success("User updated successfully")
      } else {
        await axios.post(API_URL, formData)
        toast.success("User created successfully")
      }
      setFormData({ fullName: "", email: "", password: "" })
      setEditingUser(null)
      fetchUsers()
    } catch (err) {
      toast.error("Error saving user")
    }
  }

  // Handle edit
  const handleEdit = (user) => {
    setEditingUser(user)
    setFormData({ fullName: user.fullName, email: user.email, password: "" })
  }

  // Handle delete
  const handleDelete = async (id) => {
    if (!confirm("Are you sure you want to delete this user?")) return
    try {
      await axios.delete(`${API_URL}/${id}`)
      toast.success("User deleted successfully")
      fetchUsers()
    } catch (err) {
      toast.error("Failed to delete user")
    }
  }

  return (
    <div className="max-w-4xl mx-auto mt-10 p-6 bg-white rounded-lg shadow-lg">
      <Toaster />

      {/* Form */}
      <h2 className="text-xl font-bold mb-4">
        {editingUser ? "Update User" : "Create User"}
      </h2>
      <form onSubmit={handleSubmit} className="grid gap-4 md:grid-cols-3 mb-6">
        <input
          type="text"
          placeholder="Full Name"
          value={formData.fullName}
          onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
          className="border rounded p-2"
          required
        />
        <input
          type="email"
          placeholder="Email"
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          className="border rounded p-2"
          required
        />
        <input
          type="password"
          placeholder={editingUser ? "New Password (optional)" : "Password"}
          value={formData.password}
          onChange={(e) => setFormData({ ...formData, password: e.target.value })}
          className="border rounded p-2"
          required={!editingUser}
        />
        <button
          type="submit"
          className="bg-blue-600 text-white rounded p-2 col-span-3"
        >
          {editingUser ? "Update User" : "Create User"}
        </button>
      </form>

      {/* Table */}
      <h2 className="text-xl font-bold mb-4">Users</h2>
      <div className="overflow-x-auto">
        <table className="w-full border">
          <thead>
            <tr className="bg-gray-100 text-left">
              <th className="p-2 border">Name</th>
              <th className="p-2 border">Email</th>
              <th className="p-2 border">Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user._id} className="border">
                <td className="p-2 border">{user.fullName}</td>
                <td className="p-2 border">{user.email}</td>
                <td className="p-2 border space-x-2">
                  <button
                    onClick={() => handleEdit(user)}
                    className="bg-yellow-500 text-white px-3 py-1 rounded"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(user._id)}
                    className="bg-red-600 text-white px-3 py-1 rounded"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
            {users.length === 0 && (
              <tr>
                <td colSpan="3" className="text-center p-4 text-gray-500">
                  No users found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}
