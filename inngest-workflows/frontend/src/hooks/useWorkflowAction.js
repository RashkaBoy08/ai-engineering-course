import { useState } from "react";
import { sendWorkflowRequest } from "../services/workflows.js";

export function useWorkflowAction() {
  const [isPending, setIsPending] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  async function run(path, payload) {
    setIsPending(true);
    setResult(null);
    setError("");

    try {
      const response = await sendWorkflowRequest(path, payload);
      setResult(response);
      return response;
    } catch (requestError) {
      setError(requestError.message);
      return null;
    } finally {
      setIsPending(false);
    }
  }

  return { isPending, result, error, run, setResult };
}
