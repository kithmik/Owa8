"use client";

import { useState } from "react";
import { copyTextToClipboard } from "@/lib/tools/clipboard";
import { formatJson } from "@/lib/tools/json";
import { ToolStatus } from "./ToolStatus";

export function JsonTool() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [status, setStatus] = useState<
    { kind: "success" | "error" | "neutral"; message: string } | null
  >(null);

  function validate() {
    const result = formatJson(input);
    if (!result.ok) {
      setOutput("");
      const location =
        result.position !== undefined
          ? ` Position ${result.position}${result.line && result.column ? ` (line ${result.line}, column ${result.column})` : ""}.`
          : "";
      setStatus({ kind: "error", message: `${result.message}${location}` });
      return;
    }
    setOutput(input);
    setStatus({ kind: "success", message: "Valid JSON." });
  }

  function format() {
    const result = formatJson(input);
    if (!result.ok) {
      setOutput("");
      const location =
        result.position !== undefined
          ? ` Position ${result.position}${result.line && result.column ? ` (line ${result.line}, column ${result.column})` : ""}.`
          : "";
      setStatus({ kind: "error", message: `${result.message}${location}` });
      return;
    }
    setOutput(result.formatted);
    setStatus({ kind: "success", message: "JSON formatted successfully." });
  }

  async function copyOutput() {
    try {
      await copyTextToClipboard(output);
      setStatus({ kind: "success", message: "Formatted JSON copied." });
    } catch (error) {
      setStatus({
        kind: "error",
        message:
          error instanceof Error
            ? error.message
            : "The formatted JSON could not be copied.",
      });
    }
  }

  function clear() {
    setInput("");
    setOutput("");
    setStatus(null);
  }

  return (
    <div>
      <div className="grid gap-6 lg:grid-cols-2">
        <div>
          <label
            htmlFor="json-input"
            className="font-heading text-sm font-semibold text-deep-navy"
          >
            JSON input
          </label>
          <textarea
            id="json-input"
            value={input}
            onChange={(event) => setInput(event.target.value)}
            spellCheck={false}
            rows={18}
            className="mt-2 w-full resize-y rounded-sm border border-border bg-surface p-4 font-mono text-sm leading-6 text-foreground"
          />
        </div>
        <div>
          <label
            htmlFor="json-output"
            className="font-heading text-sm font-semibold text-deep-navy"
          >
            Output
          </label>
          <textarea
            id="json-output"
            value={output}
            readOnly
            rows={18}
            className="mt-2 w-full resize-y rounded-sm border border-border bg-surface-muted p-4 font-mono text-sm leading-6 text-foreground"
          />
        </div>
      </div>

      <div className="mt-5 flex flex-wrap gap-3">
        <button
          type="button"
          onClick={format}
          className="min-h-11 rounded-sm bg-primary px-4 text-sm font-semibold text-white"
        >
          Format JSON
        </button>
        <button
          type="button"
          onClick={validate}
          className="min-h-11 rounded-sm border border-border bg-surface px-4 text-sm font-semibold text-deep-navy"
        >
          Validate
        </button>
        <button
          type="button"
          onClick={copyOutput}
          disabled={!output}
          className="min-h-11 rounded-sm border border-border bg-surface px-4 text-sm font-semibold text-deep-navy disabled:cursor-not-allowed disabled:opacity-50"
        >
          Copy output
        </button>
        <button
          type="button"
          onClick={clear}
          className="min-h-11 rounded-sm px-4 text-sm font-semibold text-muted-foreground"
        >
          Clear
        </button>
      </div>

      <div className="mt-5">
        <ToolStatus status={status} />
      </div>
    </div>
  );
}
