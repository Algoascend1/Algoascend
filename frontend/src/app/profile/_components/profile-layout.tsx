import { useState } from "react";
import Sidebar from "./sidebar";

export default function ProfileLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [activeTab, setActiveTab] = useState("profile");

  return (
    <div className="flex bg-[#0F1115] min-h-screen w-full">
      <Sidebar
        role="student"
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />

      <main className="flex-1 px-8 py-10">
        {children}
      </main>
    </div>
  );
}