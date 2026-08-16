import { ChatClient } from "@/components/dashboard/chat-client";

export default function CoachPage() {
  return (
    <div className="space-y-6 max-w-4xl mx-auto h-full">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">AI Carbon Coach</h1>
        <p className="text-muted-foreground">Ask questions, get insights, and receive personalized recommendations.</p>
      </div>
      
      <ChatClient />
    </div>
  );
}
