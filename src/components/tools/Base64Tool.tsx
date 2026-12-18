"use client";

import { useState } from "react";
import { copyTextToClipboard } from "@/lib/tools/clipboard";
import { decodeUtf8Base64, encodeUtf8Base64 } from "@/lib/tools/base64";
import { ToolStatus } from "./ToolStatus";

export function Base64Tool() {
  const [mode, setMode] = useState<"encode" | "decode">("encode");
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [status, setStatus] = useState<
    { kind: "success" | "error" | "neutral"; message: string } | null
  >(null);

  function transform() {
    const result =
      mode === "encode"
        ? encodeUtf8Base64(input)
        : decodeUtf8Base64(input);

    if (!result.ok) {
      setOutput("");
      setStatus({ kind: "error", message: result.message });
      return;
    }

    setOutput(result.value);
    setStatus({
      kind: "success",
      message:
        mode === "encode"
          ? "Text encoded as Base64."
          : "Base64 decoded as UTF-8 text.",
    });
  }

  function switchMode() {
    setMode((current) => (current === "encode" ? "decode" : "encode"));
    setInput(output);
    setOutput("");
    setStatus(null);
  }

  async function copyOutput() {
    try {
      await copyTextToClipboard(output);
      setStatus({ kind: "success", message: "Output copied." });
    } catch (error) {
      setStatus({
        kind: "error",
        message:
          error instanceof Error
            ? error.message
            : "The output could not be copied.",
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
      <div
        role="radiogroup"
        aria-label="Base64 operation"
        className="mb-6 flex flex-wrap gap-2"
      >
        {(["encode", "decode"] as const).map((option) => (
          <button
            key={option}
            type="button"
            role="radio"
            aria-checked={mode === option}
            onClick={() => {
              setMode(option);
              setOutput("");
              setStatus(null);
            }}
            className={`min-h-11 rounded-sm border px-4 text-sm font-semibold ${
              mode === option
                ? "border-primary bg-primary text-white"
                : "border-border bg-surface text-deep-navy"
            }`}
          >
            {option === "encode" ? "Encode text" : "Decode Base64"}
          </button>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div>
          <label
            htmlFor="base64-input"
            className="font-heading text-sm font-semibold text-deep-navy"
          >
            {mode === "encode" ? "Text input" : "Base64 input"}
          </label>
          <textarea
            id="base64-input"
            value={input}
            onChange={(event) => setInput(event.target.value)}
            rows={14}
            className="mt-2 w-full resize-y rounded-sm border border-border bg-surface p-4 font-mono text-sm leading-6 text-foreground"
          />
        </div>
        <div>
          <label
            htmlFor="base64-output"
            className="font-heading text-sm font-semibold text-deep-navy"
          >
            Output
          </label>
          <textarea
            id="base64-output"
            value={output}
            readOnly
            rows={14}
            className="mt-2 w-full resize-y rounded-sm border border-border bg-surface-muted p-4 font-mono text-sm leading-6 text-foreground"
          />
        </div>
      </div>

      <div className="mt-5 flex flex-wrap gap-3">
        <button
          type="button"
          onClick={transform}
          className="min-h-11 rounded-sm bg-primary px-4 text-sm font-semibold text-white"
        >
          {mode === "encode" ? "Encode" : "Decode"}
        </button>
        <button
          type="button"
          onClick={switchMode}
          disabled={!output}
          className="min-h-11 rounded-sm border border-border bg-surface px-4 text-sm font-semibold text-deep-navy disabled:cursor-not-allowed disabled:opacity-50"
        >
          Switch operation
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
