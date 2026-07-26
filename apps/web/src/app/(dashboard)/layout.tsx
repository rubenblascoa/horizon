export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen">
      <aside className="w-64 border-r border-border bg-card hidden md:block">
        <div className="h-full flex flex-col p-4">
          <div className="font-bold text-xl mb-8">Horizon</div>
          <nav className="space-y-2 flex-1">
            <a href="/" className="block px-3 py-2 rounded-md hover:bg-accent text-accent-foreground font-medium">Dashboard</a>
            <a href="/integrations" className="block px-3 py-2 rounded-md hover:bg-accent text-accent-foreground">Integrations</a>
            <a href="/chat" className="block px-3 py-2 rounded-md hover:bg-accent text-accent-foreground">Insights</a>
          </nav>
        </div>
      </aside>
      <main className="flex-1 bg-background p-8">{children}</main>
    </div>
  );
}
