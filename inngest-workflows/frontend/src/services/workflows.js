export async function sendWorkflowRequest(path, payload = {}) {
  const response = await fetch(`/api/workflows/${path}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  const result = await response.json();
  if (!response.ok) {
    throw new Error(result.error || "The workflow request failed.");
  }

  return result;
}
