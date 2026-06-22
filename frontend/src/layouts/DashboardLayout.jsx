import Sidebar from "../components/layout/Sidebar";

function DashboardLayout({ children }) {
  return (
    <div className="flex bg-slate-50 min-h-screen">

      <Sidebar />

      <main className="ml-72 flex-1 p-8">
        {children}
      </main>

    </div>
  );
}

export default DashboardLayout;