import { fetchGraphQL } from "../utils/graphqlClient";
import {
  GET_CONTACTS,
  ADD_CONTACT,
  UPDATE_CONTACT,
  DELETE_CONTACT,
} from "../graphql/contactQueries";

export const contactAPI = {
  getContacts: async () => fetchGraphQL(GET_CONTACTS),
  addContact: async (contact) =>
    fetchGraphQL(ADD_CONTACT, { ...contact }),
  updateContact: async (id, contact) =>
    fetchGraphQL(UPDATE_CONTACT, { id: Number(id), ...contact }),
  deleteContact: async (id) =>
    fetchGraphQL(DELETE_CONTACT, { id: Number(id) }),
};
