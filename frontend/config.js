// After deploying the backend, replace the second URL with your Render URL.
const API_URL =
  ["", "localhost", "127.0.0.1"].includes(window.location.hostname)
    ? "http://localhost:5001"
    : "https://YOUR-BACKEND-NAME.onrender.com";
