export const fetchGraphQL = async (query, variables = {}) => {
  try {
    const response = await fetch("http://localhost:4000/graphql", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ query, variables }),
    });

    const result = await response.json();

    if (result.errors) {
      throw new Error(result.errors[0].message || "GraphQL request failed");
    }

    return result;
  } catch (error) {
    console.error("GraphQL Error:", error.message);
    throw error;
  }
};
