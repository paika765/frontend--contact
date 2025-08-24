// src/auth/useFormAuth.js
import { useState } from "react";
import { useUserStore } from "../store/storeUser";

export const useFormAuth = ({ type, validate }) => {
  const [formData, setFormData] = useState(
    type === "signup"
      ? { name: "", email: "", password: "" }
      : { email: "", password: "" }
  );
  const [validationErrors, setValidationErrors] = useState({});

  const { signup, login, error: storeError, loading, clearError } = useUserStore();

  const handleChange = ({ target: { name, value } }) => {
    setFormData(prev => ({ ...prev, [name]: value }));
    if (validationErrors[name]) setValidationErrors(prev => ({ ...prev, [name]: "" }));
    if (storeError) clearError();
  };

  const handleSubmit = async (e, onSuccess) => {
    e.preventDefault();

    const { isValid, errors } = validate(formData);
    if (!isValid) {
      setValidationErrors(errors);
      return;
    }
    setValidationErrors({});

    const action = type === "signup" ? signup : login;
    const result = await action(formData);

    if (result.success && onSuccess) onSuccess();

    return result;
  };

  return {
    [type === "signup" ? "user" : "credentials"]: formData,
    validationErrors,
    storeError,
    loading,
    handleChange,
    handleSubmit
  };
};
