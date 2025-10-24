import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";   // ✅ sirf ./App hona chahiye, .jsx add nahi karna
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
