// Auth service mock. Mock role-based login lives here; real auth later.
export const login = async ({ role, username, _password }) => {
  // Simulate network delay
  await new Promise((resolve) => setTimeout(resolve, 500));
  return { role, username, isAuthenticated: true };
};

export const logout = async () => {
  // No-op for mock auth
};
