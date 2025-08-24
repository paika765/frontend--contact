import { useFormAuth } from "./useForm";
import { validateLoginForm } from "../utils/validation";

export const useAuth = () =>
  useFormAuth({
    type: "login",
    validate: ({ email, password }) =>
      validateLoginForm(email, password),
  });
