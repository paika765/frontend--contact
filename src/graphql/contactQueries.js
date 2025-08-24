export const GET_CONTACTS = `
  query {
    contacts {
      id
      name
      email
      phone
    }
  }
`;

export const ADD_CONTACT = `
  mutation($name: String!, $email: String!, $phone: String!) {
    addContact(name: $name, email: $email, phone: $phone) {
      id
      name
      email
      phone
    }
  }
`;

export const UPDATE_CONTACT = `
  mutation($id: Int!, $name: String, $email: String, $phone: String) {
    updateContact(id: $id, name: $name, email: $email, phone: $phone) {
      id
      name
      email
      phone
    }
  }
`;

export const DELETE_CONTACT = `
  mutation($id: Int!) {
    deleteContact(id: $id)
  }
`;
