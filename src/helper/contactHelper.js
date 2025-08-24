import { contactAPI } from "../services/contactApi";

export const contactHelpers = {
  fetchContacts: async () => {
    const response = await contactAPI.getContacts();
    return response.data?.contacts || [];
  },

  addContact: async (contact) => {
    const response = await contactAPI.addContact(contact);
    return response.data?.addContact;
  },

  updateContact: async ({ id, contact }) => {
    const response = await contactAPI.updateContact(id, contact);
    return response.data?.updateContact;
  },

  deleteContact: async (id) => {
    const response = await contactAPI.deleteContact(id);
    return response.data?.deleteContact;
  },
};
