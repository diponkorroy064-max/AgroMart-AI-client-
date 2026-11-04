import { AIShoppingResponse, AISuggestionPrompt } from "@/types/ai";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

/**
 * Send user query to AI Shopping Assistant
 */
export const sendAIChatMessage = async (
  message: string,
  history: Array<{ role: string; content: string }> = [],
  tokenParam?: string
): Promise<AIShoppingResponse> => {
  const token =
    tokenParam ||
    (typeof window !== "undefined" ? localStorage.getItem("token") : null);

  const headers: Record<string, string> = {
    "Content-Type": "application/json",
  };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(`${API_URL}/ai/chat`, {
    method: "POST",
    headers,
    body: JSON.stringify({
      message,
      history,
    }),
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.message || "এআই অ্যাসিস্ট্যান্টের সাথে সংযোগ ব্যর্থ হয়েছে");
  }

  return data;
};

/**
 * Get contextual prompt suggestions
 */
export const getAISuggestions = async (
  tokenParam?: string
): Promise<AISuggestionPrompt[]> => {
  const token =
    tokenParam ||
    (typeof window !== "undefined" ? localStorage.getItem("token") : null);

  const headers: Record<string, string> = {};
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  try {
    const response = await fetch(`${API_URL}/ai/suggestions`, { headers });
    if (!response.ok) return [];
    const data = await response.json();
    return Array.isArray(data.suggestions) ? data.suggestions : [];
  } catch {
    return [];
  }
};

/**
 * Check AI service health & provider
 */
export const getAIHealth = async () => {
  try {
    const response = await fetch(`${API_URL}/ai/health`);
    if (!response.ok) return null;
    return await response.json();
  } catch {
    return null;
  }
};
