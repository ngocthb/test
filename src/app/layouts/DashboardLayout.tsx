// src/app/layouts/DashboardLayout.tsx
import { Outlet } from "react-router-dom";
import { Header } from "@/widgets/header/ui/Header";
import { Sidebar } from "@/widgets/sidebar/ui/Sidebar";

export const DashboardLayout = () => (
  <div className="h-screen flex flex-col">
    <Header />
    <div className="flex flex-1 overflow-hidden">
      <Sidebar />
      <main className="flex-1 overflow-y-auto">
        <Outlet />
      </main>
    </div>
  </div>
);
