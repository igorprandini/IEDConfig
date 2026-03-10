import React from "react";
import ReactDOM from "react-dom/client";
import StoreProvider from "@/provider/StoreProvider";
import ThemeProvider from "@/provider/ThemeProvider";
import App from "@/app";

ReactDOM.createRoot(document.getElementById("root") as HTMLElement).render(
  <React.StrictMode>
    <StoreProvider>
			<ThemeProvider>
				<App />
			</ThemeProvider>
		</StoreProvider>
  </React.StrictMode>,
);
