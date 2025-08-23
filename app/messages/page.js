import { unstable_noStore } from "next/cache";
import Messages from "@/components/messages";

// by exporting a constant named 'revalidate' NextJS can use it to allow the cache to refresh every 5 seconds
// don't need to include it in the fetch variables like you did with "headers"
// export const revalidate = 5;

export default async function MessagesPage() {
  unstable_noStore();
  const response = await fetch("http://localhost:8080/messages", {
    headers: {
      "X-ID": "page",
    },
  });
  const messages = await response.json();

  if (!messages || messages.length === 0) {
    return <p>No messages found</p>;
  }

  return <Messages messages={messages} />;
}
