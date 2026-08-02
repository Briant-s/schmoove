import { createRoot } from "react-dom/client";
import { MantineProvider } from "@mantine/core";
import { BrowserRouter } from "react-router";
import { QueryClientProvider } from "@tanstack/react-query";
import { queryClient } from "./utils/query/queryClient.ts";
import { AuthProvider } from "./utils/context/AuthProvider.tsx";
import "@mantine/core/styles.css";
import App from "./App.tsx";
import mainTheme from "./themes/main.ts";
import "./fonts.css";

createRoot(document.getElementById("root")!).render(
  <BrowserRouter>
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <MantineProvider theme={mainTheme}>
          <App />
        </MantineProvider>
      </AuthProvider>
    </QueryClientProvider>
  </BrowserRouter>,
);
