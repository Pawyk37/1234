import { apiRequest } from "./queryClient";

export type User = {
  id: string;
  username: string;
};

export async function register(username: string, password: string): Promise<User> {
  const res = await apiRequest("POST", "/api/auth/register", { username, password });
  return res.json();
}

export async function login(username: string, password: string): Promise<User> {
  const res = await apiRequest("POST", "/api/auth/login", { username, password });
  return res.json();
}

export async function logout(): Promise<void> {
  await apiRequest("POST", "/api/auth/logout");
}

export async function checkSession(): Promise<User> {
  const res = await apiRequest("GET", "/api/auth/session");
  return res.json();
}
