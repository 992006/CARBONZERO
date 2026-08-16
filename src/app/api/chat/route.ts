import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

export async function POST(req: Request) {
  const session = await getServerSession(authOptions);
  
  if (!session?.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { message } = await req.json();
  const lowerMsg = message.toLowerCase();

  // Mock AI Logic for Hackathon
  let reply = "I'm your AI Carbon Coach. That's a great question. Based on your data, reducing transportation emissions is the most effective step you can take right now.";

  if (lowerMsg.includes("increase") || lowerMsg.includes("high")) {
    reply = "Your footprint increased mainly because your transportation emissions rose. You took 4 car trips this week. Substituting short drives with walking or cycling can lower this impact significantly.";
  } else if (lowerMsg.includes("reduce") || lowerMsg.includes("what can i do") || lowerMsg.includes("help")) {
    reply = "Try replacing two short car journeys with public transport or cycling. Also, consider reducing meat consumption by adopting a vegetarian diet for 2 days a week—it can cut your food emissions by 20%!";
  } else if (lowerMsg.includes("goal")) {
    reply = "A realistic next goal for you is a 10% reduction over the next 30 days. You can easily achieve this by targeting your biggest emission source: daily commute.";
  } else if (lowerMsg.includes("electricity") || lowerMsg.includes("energy")) {
    reply = "Your energy consumption is slightly above average. Simple actions like unplugging unused devices and switching to LED bulbs can save both carbon and money.";
  }

  // Simulate network delay
  await new Promise((resolve) => setTimeout(resolve, 800));

  return NextResponse.json({ reply });
}
