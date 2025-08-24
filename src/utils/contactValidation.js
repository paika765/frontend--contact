import * as Yup from "yup";

export const contactValidation = Yup.object().shape({
  name: Yup.string()
    .min(3, "Name must be at least 3 characters")
    .required("Name is required"),

  email: Yup.string()
    .email("Invalid email format")
    .required("Email is required"),

  phone: Yup.string()
    .matches(/^[0-9]+$/, "Phone must contain only numbers")
    .min(8, "Phone must be at least 8 digits")
    .required("Phone is required"),
});