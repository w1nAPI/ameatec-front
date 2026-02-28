 
export const getAuthHeaders = (token?: string | null) => {
  const t = token;
  if (!t) return {};
  return { Authorization: `Bearer ${t}` };
};
export const getToken = (token?: string): string | undefined => {
  return token ?? getAdmin() ?? undefined;
};

export const getAdmin = () => {
  return localStorage.getItem("admin_token");
};
