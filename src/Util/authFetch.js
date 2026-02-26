export const authFetch = async (url, options = {}) => {
    const token = localStorage.getItem("token");
    // console.log("TOKEN:", token); // 🔥 ADD THIS

    const headers = {
        Authorization: `Bearer ${token}`,
        ...options.headers
    };

    if (!(options.body instanceof FormData)) {
        headers["Content-Type"] = "application/json";
    }

    return fetch(`http://localhost:8095${url}`, {
        ...options,
        headers
    });
};
