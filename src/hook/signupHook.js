import { useFormAuth } from "./useForm";
import { validateSignupForm } from "../utils/validation";

export const useSignup = () =>
  useFormAuth({
    type: "signup",
    validate: ({ name, email, password }) =>
      validateSignupForm(name, email, password),
  });