export const handleAuth = async (apiCall, successKey, payload, set) => {
  set({ loading: true, error: null });

  try {
    const result = await apiCall(payload);
    console.log("GraphQL result:", result);

    // Check if GraphQL returned errors
    if (result.errors && result.errors.length > 0) {
      const errorMessage = result.errors[0].message || "Something went wrong";
      throw new Error(errorMessage);
    }

    if (!result.data || !result.data[successKey]) {
      throw new Error("No data returned from server");
    }

    const { user, token } = result.data[successKey];
    set({ user, token, error: null });
    localStorage.setItem("token", token);

    return { success: true, message: `${successKey} successful!`, user };
  } catch (err) {
    console.error(`${successKey} error:`, err);
    const errorMessage = err.message || "Something went wrong. Please try again.";
    set({ error: errorMessage });
    return { success: false, message: errorMessage };
  } finally {
    set({ loading: false });
  }
};
