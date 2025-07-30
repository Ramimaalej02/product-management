

import ReactDOM from "react-dom/client";
import App from "./App";
import ThemeProvider from "./Contexts/themes";
import { AuthProvider } from "./Contexts/AuthContext";

ReactDOM.createRoot(document.getElementById("root")).render(
    <ThemeProvider>
      <AuthProvider>
        <App />
      </AuthProvider>
</ThemeProvider>

);
