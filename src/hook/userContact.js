import { useEffect } from "react";
import { useContactStore } from "../store/contactStore";

export const useContacts = () => {
  const { contacts, handleAction, loading, error, success } = useContactStore();

  // Fetch contacts once on mount
  useEffect(() => {
    (async () => {
      try {
        await handleAction("fetchContacts", null, (state, data) => ({
          ...state,
          contacts: data,
        }));
      } catch (err) {
        useContactStore.setState({ error: err.message }); // Set error if fetch fails
        console.error("Failed to fetch contacts:", err.message);
        setTimeout(() => useContactStore.setState({ error: null }), 3000);
      }
    })();
  }, [handleAction]);

  const showAlert = (callback, successMsg) => async (...args) => {
    try {
      const result = await callback(...args);
      useContactStore.setState({ success: successMsg, error: null });
      setTimeout(() => useContactStore.setState({ success: null }), 3000);
      return result;
    } catch (err) {
      // Set error message
      useContactStore.setState({ error: err.message || "Action failed", success: null });
      setTimeout(() => useContactStore.setState({ error: null }), 3000);
      throw err;
    }
  };

  const addContact = showAlert(
    (contact) =>
      handleAction("addContact", contact, (state, data) => ({
        ...state,
        contacts: [...state.contacts, data],
      })),
    "Contact added successfully!"
  );

  const updateContact = showAlert(
    (id, contact) =>
      handleAction("updateContact", { id, contact }, (state, data) => ({
        ...state,
        contacts: state.contacts.map((c) => (c.id === id ? data : c)),
      })),
    "Contact updated successfully!"
  );

  const deleteContact = showAlert(
    (id) =>
      handleAction("deleteContact", id, (state) => ({
        ...state,
        contacts: state.contacts.filter((c) => c.id !== id),
      })),
    "Contact deleted successfully!"
  );

  return { contacts, addContact, updateContact, deleteContact, loading, error, success };
};
