import { ADD_USER, LOGIN_USER } from "../graphql/userQueries";
import { fetchGraphQL } from "../utils/graphqlClient";

export const apiService = {
  signup: (userData) => fetchGraphQL(ADD_USER, userData),
  login: (credentials) => fetchGraphQL(LOGIN_USER, credentials),
};