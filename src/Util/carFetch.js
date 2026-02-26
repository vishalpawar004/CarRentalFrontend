export const authFetch = async (url, options = {}) => {
    const token = localStorage.getItem("token");

    const headers = {
        Authorization: `Bearer ${token}`,
        ...options.headers,
    };

    if (!(options.body instanceof FormData)) {
        headers["Content-Type"] = "application/json";
    }

    const res = await fetch(`http://localhost:8095${url}`, {
        ...options,
        headers,
    });

    if (!res.ok) {
        throw new Error(`HTTP error! status: ${res.status}`);
    }

    const data = await res.json();   // ← parse JSON
    return data;                     // ← return JSON
};
