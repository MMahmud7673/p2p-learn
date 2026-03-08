import Sidebar from "./Sidebar";
import Topbar from "./Topbar";

export default function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar />
      <main className="flex-1 flex min-w-0 flex-col overflow-hidden">
        <Topbar />
        <div className="flex-1 overflow-y-auto custom-scrollbar">
          <div className="p-6 md:p-10">{children}</div>
        </div>
      </main>
    </div>
  );
}