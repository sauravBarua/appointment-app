import { jwtDecode } from "jwt-decode";

export const decodedToken = (token: string) => {
  return jwtDecode(token);
};

export const getRoleFromToken = (token: string): string | undefined => {
  const decoded = decodedToken(token) as { role?: string };
  return decoded.role;
};
