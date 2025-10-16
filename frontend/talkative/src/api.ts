const BASE_URL = "http://127.0.0.1:8000/api";

async function apiRequest(endpoint: string, method = "GET", token?: string, body?: any) {
  const headers: any = {};
  if (!(body instanceof FormData)) {
    headers["Content-Type"] = "application/json";
  }
  if (token) headers["Authorization"] = `Bearer ${token}`;

  const response = await fetch(`${BASE_URL}${endpoint}`, {
    method,
    headers,
    body: body ? (body instanceof FormData ? body : JSON.stringify(body)) : undefined,
  });

  // Handle 401 once (avoid infinite loop)
  if (response.status === 401 && endpoint !== "/users/token/refresh/") {
    const newToken = await refreshAccessToken();
    if (newToken) {
      return apiRequest(endpoint, method, newToken, body);
    } else {
      throw new Error("Unauthorized – please log in again.");
    }
  }

  if (!response.ok) {
    const text = await response.text();
    throw new Error(text || "API error");
  }

  return await response.json();
}

export async function loginUser(username: string, password: string) {
  const res = await fetch(`${BASE_URL}/users/login/`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password }),
  });
  const data = await res.json();
  if (res.ok) {
    localStorage.setItem("access", data.access);
    localStorage.setItem("refresh", data.refresh);
  }
  return data;
}

export async function refreshAccessToken() {
  const refresh = localStorage.getItem("refresh");
  if (!refresh) return null;

  const res = await fetch(`${BASE_URL}/users/token/refresh/`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ refresh }),
  });

  if (!res.ok) {
    localStorage.removeItem("access");
    localStorage.removeItem("refresh");
    return null;
  }

  const data = await res.json();
  localStorage.setItem("access", data.access);
  return data.access;
}

export async function getContacts(token: string) {
  return apiRequest("/contacts/", "GET", token);
}

export async function getCallHistory(token: string) {
  return apiRequest("/call-history/", "GET", token);
}

export async function registerUser(username: string, email: string, password: string) {
  const res = await fetch(`${BASE_URL}/users/register/`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, email, password }),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.detail || "Registration failed");
  return data;
}

export async function addCallRecord(token: string, contactId: number, duration: number) {
  const body = { contact: contactId, duration };

  const res = await fetch(`${BASE_URL}/call-history/`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(body),
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(text || "Failed to save call record");
  }

  return await res.json();
}

export async function createContact(
  token: string,
  contactData: {
    name: string;
    phone?: string;
    profile_picture?: File | null;
    prerecorded_video?: File | null;
  }
) {
  const formData = new FormData();
  formData.append("name", contactData.name);
  if (contactData.phone) formData.append("phone", contactData.phone);
  if (contactData.profile_picture)
    formData.append("profile_picture", contactData.profile_picture);
  if (contactData.prerecorded_video)
    formData.append("prerecorded_video", contactData.prerecorded_video);

  const res = await fetch(`${BASE_URL}/contacts/`, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}` },
    body: formData,
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(text || "Failed to create contact");
  }

  return await res.json();
}
