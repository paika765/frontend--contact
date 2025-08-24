import React, { useState, useEffect } from "react";
import { useContacts } from "../../hook/userContact";

const AddContact = ({ editingContact = null, onCancel }) => {
  const { addContact, updateContact, error, success } = useContacts();
  const [form, setForm] = useState({ name: "", email: "", phone: "" });

  // Pre-fill form if editing
  useEffect(() => {
    if (editingContact) {
      setForm({
        name: editingContact.name,
        email: editingContact.email,
        phone: editingContact.phone,
      });
    }
  }, [editingContact]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingContact) {
        // Update existing contact
        await updateContact(editingContact.id, form);
      } else {
        // Add new contact
        await addContact(form);
      }
      setForm({ name: "", email: "", phone: "" });
      if (onCancel) onCancel(); // Close edit mode if applicable
    } catch (err) {
      console.error("Failed to save contact:", err.message);
    }
  };

  return (
    <div className="max-w-md mx-auto p-6 bg-white rounded-xl shadow-lg my-8">
      <h2 className="text-2xl font-bold text-center text-gray-800 mb-6">
        {editingContact ? "Edit Contact" : "Add Contact"}
      </h2>

      {error && (
        <p className="p-3 mb-4 rounded-md bg-red-100 text-red-700 border border-red-200">
          {error}
        </p>
      )}

      {success && (
        <p className="p-3 mb-4 rounded-md bg-green-100 text-green-700 border border-green-200">
          {success}
        </p>
      )}

      <form
        className="space-y-4 p-6 border border-gray-200 rounded-lg shadow-sm bg-gray-50"
        onSubmit={handleSubmit}
      >
        <input
          className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          placeholder="Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          required
        />
        <input
          className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          placeholder="Email"
          type="email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          required
        />
        <input
          className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          placeholder="Phone"
          value={form.phone}
          onChange={(e) => setForm({ ...form, phone: e.target.value })}
          required
        />
        <button
          type="submit"
          className="w-full py-2 px-4 bg-blue-600 hover:bg-blue-700 rounded-md text-white font-medium transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
        >
          {editingContact ? "Update Contact" : "Add Contact"}
        </button>

        {editingContact && (
          <button
            type="button"
            onClick={onCancel}
            className="w-full py-2 px-4 mt-2 bg-gray-400 hover:bg-gray-500 rounded-md text-white font-medium transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-400"
          >
            Cancel
          </button>
        )}
      </form>
    </div>
  );
};

export default AddContact;
