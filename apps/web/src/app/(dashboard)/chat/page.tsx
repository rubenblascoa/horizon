export default function ChatPage() {
  return (
    <div className="flex h-[calc(100vh-4rem)] flex-col space-y-4">
      <h1 className="text-3xl font-bold">AI Insights</h1>
      <div className="flex-1 rounded-xl border bg-card text-card-foreground shadow p-6 flex flex-col">
        <div className="flex-1 overflow-y-auto space-y-4">
          <div className="flex items-start gap-4">
            <div className="h-8 w-8 rounded-full bg-primary/20 flex items-center justify-center">AI</div>
            <div className="bg-muted p-3 rounded-lg text-sm rounded-tl-none">
              Hello! Based on your recent HRV and sleep data, your burnout risk is currently low. Keep up the good work!
            </div>
          </div>
        </div>
        <div className="mt-4 flex gap-2">
          <input className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2" placeholder="Ask about your energy patterns..." />
          <button className="inline-flex h-10 items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90">Send</button>
        </div>
      </div>
    </div>
  );
}
