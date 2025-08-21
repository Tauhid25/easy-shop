export default function DashboardLayout({ children }) {
  return (
    <div className="container mx-auto px-6 py-8">
      <h1 className="text-2xl font-bold mb-6">Dashboard</h1>
      {children}
    </div>
  );
}
