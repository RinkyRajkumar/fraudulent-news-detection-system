const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8000";

export async function analyzeArticle(payload) {
  const controller = new AbortController();
  const timeoutId = window.setTimeout(() => controller.abort(), 45_000);

  try {
    const response = await fetch(`${API_URL}/analyze`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });

    const data = await response.json().catch(() => null);

    if (!response.ok) {
      throw new Error(
        data?.detail || "The analysis could not be completed. Please try again.",
      );
    }

    return data;
  } catch (error) {
    if (error.name === "AbortError") {
      throw new Error("The analysis timed out. Please try again.");
    }
    if (error instanceof TypeError) {
      throw new Error(
        "Could not reach the TruthLens API. Make sure the backend is running.",
      );
    }
    throw error;
  } finally {
    window.clearTimeout(timeoutId);
  }
}

