import { StrictMode } from "react";
import ReactDOM from "react-dom/client";
import { RouterProvider, createRouter } from "@tanstack/react-router";
import { ThemeProvider } from "@/shared/components/theme/theme-provider";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import "@/index.css";
import { Toaster } from "react-hot-toast";
// Import the generated route tree
import { routeTree } from "@/routeTree.gen";
import { registerSessionExpiredHandler } from "@/features/auth/lib/session-expired-handler";
export const queryClient = new QueryClient();
// Create a new router instance
const router = createRouter({ routeTree, context: { queryClient } });

// What to do when a 401 can't be recovered by refreshing the session
registerSessionExpiredHandler(router, queryClient);

// Register the router instance for type safety
declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

// Render the app
const rootElement = document.getElementById("root")!;
if (!rootElement.innerHTML) {
  const root = ReactDOM.createRoot(rootElement);
  root.render(
    <StrictMode>
      <QueryClientProvider client={queryClient}>
        <ThemeProvider>
          <RouterProvider router={router} />
          <Toaster position="top-center" reverseOrder={false} />
        </ThemeProvider>
      </QueryClientProvider>
    </StrictMode>,
  );
}
