export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Dashboard</h1>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl border bg-card text-card-foreground shadow p-6">
          <div className="flex flex-row items-center justify-between space-y-0 pb-2">
            <h3 className="tracking-tight text-sm font-medium">Energy Level</h3>
          </div>
          <div className="text-2xl font-bold text-energy-high">82%</div>
        </div>
        <div className="rounded-xl border bg-card text-card-foreground shadow p-6">
          <div className="flex flex-row items-center justify-between space-y-0 pb-2">
            <h3 className="tracking-tight text-sm font-medium">Burnout Risk</h3>
          </div>
          <div className="text-2xl font-bold text-green-500">Low</div>
        </div>
      </div>
      <div className="rounded-xl border bg-card text-card-foreground shadow p-6 h-96 flex items-center justify-center">
        <p className="text-muted-foreground">Prediction Timeline Placeholder</p>
      </div>
    </div>
  );
}
