import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { HomePage } from "@/pages/home/ui/HomePage";

const queryClient = new QueryClient();

const router = createBrowserRouter([{ path: "/", element: <HomePage /> }]);

export const Providers = () => (
  <QueryClientProvider client={queryClient}>
    <RouterProvider router={router} />
  </QueryClientProvider>
);
