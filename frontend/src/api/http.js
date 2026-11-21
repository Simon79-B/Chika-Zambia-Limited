const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? "http://localhost/Chika-zambia-limited/backend/public";

export async function apiRequest(path, options = {}) {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    headers: {
      "Content-Type": "application/json",
      ...(options.headers ?? {})
    },
    ...options
  });

  let data;
  try {
    data = await response.json();
  } catch {
    data = null;
  }

  if (!response.ok) {
    const errorMsg = data?.error || `API request failed with status ${response.status}`;
    throw new Error(errorMsg);
  }

  return data;
}

