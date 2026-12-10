const BASE = import.meta.env.VITE_API_URL || "http://localhost:3000";

export async function api(path, method = "GET", body) {
  const token = JSON.parse(localStorage.getItem("auth") || "null")?.token;
  const response = await fetch(BASE + path, {
    method,
    headers: {
      "Content-Type": "application/json",
      ...(token && { Authorization: `Bearer ${token}` }),
    },
    body: body && JSON.stringify(body),
  });
  const data = await response.json();
  if (!response.ok) throw new Error(data.error || "Request failed");
  return data;
}
