import apiClient from "./client.js";
import { USE_MOCK, MOCK_DELAY_MS } from "../config.js";
import { mockConversations } from "../data/mockData.js";

let conversations = [...mockConversations];
const delay = (v) => new Promise((res) => setTimeout(() => res(v), MOCK_DELAY_MS));

// GET /conversations
export async function getConversations() {
  if (USE_MOCK) return delay(conversations);
  const { data } = await apiClient.get("/conversations");
  return data;
}

// GET /conversations/:id/messages
export async function getMessages(conversationId) {
  if (USE_MOCK) {
    const convo = conversations.find((c) => c.id === conversationId);
    return delay(convo ? convo.messages : []);
  }
  const { data } = await apiClient.get(`/conversations/${conversationId}/messages`);
  return data;
}

// POST /conversations/:id/messages  body: { from: "customer" | "ai", text }
// In production this is what triggers the OpenAI/LangChain reply via the
// backend's n8n workflow. In mock mode it just echoes a canned AI reply.
export async function sendMessage(conversationId, text) {
  if (USE_MOCK) {
    const convo = conversations.find((c) => c.id === conversationId);
    if (!convo) return delay(null);
    const time = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    convo.messages.push({ from: "customer", text, time });
    convo.messages.push({
      from: "ai",
      text: "Thanks for your message! Our team (or AI assistant) will follow up right away.",
      time,
    });
    convo.lastMessage = text;
    convo.updatedAt = new Date().toLocaleString();
    return delay(convo.messages);
  }
  const { data } = await apiClient.post(`/conversations/${conversationId}/messages`, { from: "customer", text });
  return data;
}
