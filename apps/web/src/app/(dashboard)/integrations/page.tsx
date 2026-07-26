export default function IntegrationsPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Integrations</h1>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {['Apple Health', 'Oura Ring', 'Google Fit', 'Notion', 'Slack'].map((integration) => (
          <div key={integration} className="rounded-xl border bg-card text-card-foreground shadow p-6 flex flex-col justify-between h-40">
            <div>
              <h3 className="font-semibold text-lg">{integration}</h3>
              <p className="text-sm text-muted-foreground mt-1">Connect your {integration} data for better predictions.</p>
            </div>
            <button className="self-start text-sm bg-primary/10 text-primary px-3 py-1 rounded-md font-medium hover:bg-primary/20 transition-colors">
              Connect
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
