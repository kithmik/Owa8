"use client";

import { useState } from "react";
import { copyTextToClipboard } from "@/lib/tools/clipboard";
import { generateUuidV4 } from "@/lib/tools/uuid";
import { ToolStatus } from "./ToolStatus";

export function UuidTool() {
  const [count, setCount] = useState(1);
  const [uuids, setUuids] = useState<string[]>([]);
  const [status, setStatus] = useState<
    { kind: "success" | "error" | "neutral"; message: string } | null
  >(null);

  function generate() {
    try {
      const boundedCount = Math.min(Math.max(Math.floor(count), 1), 100);
      setUuids(
        Array.from({ length: boundedCount }, () => generateUuidV4()),
      );
      setStatus({
        kind: "success",
        message: `${boundedCount} UUID${boundedCount === 1 ? "" : "s"} generated.`,
      });
    } catch (error) {
      setStatus({
        kind: "error",
        message:
          error instanceof Error
            ? error.message
            : "UUIDs could not be generated.",
      });
    }
  }

  async function copyValue(value: string) {
    try {
      await copyTextToClipboard(value);
      setStatus({ kind: "success", message: "UUID copied." });
    } catch (error) {
      setStatus({
        kind: "error",
        message:
          error instanceof Error
            ? error.message
            : "The UUID could not be copied.",
      });
    }
  }

  async function copyAll() {
    try {
      await copyTextToClipboard(uuids.join("\n"));
      setStatus({ kind: "success", message: "All UUIDs copied." });
    } catch (error) {
      setStatus({
        kind: "error",
        message:
          error instanceof Error
            ? error.message
            : "The UUIDs could not be copied.",
      });
    }
  }

  function clear() {
    setUuids([]);
    setStatus(null);
  }

  return (
    <div>
      <div className="flex flex-wrap items-end gap-3">
        <div>
          <label
            htmlFor="uuid-count"
            className="font-heading text-sm font-semibold text-deep-navy"
          >
            Number of UUIDs
          </label>
          <input
            id="uuid-count"
            type="number"
            min={1}
            max={100}
            value={count}
            onChange={(event) => setCount(Number(event.target.value))}
            className="mt-2 block min-h-11 w-32 rounded-sm border border-border bg-surface px-3"
          />
        </div>
        <button
          type="button"
          onClick={generate}
          className="min-h-11 rounded-sm bg-primary px-4 text-sm font-semibold text-white"
        >
          Generate UUID{count === 1 ? "" : "s"}
        </button>
      </div>

      {uuids.length > 0 ? (
        <div className="mt-8">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4">
            <h2 className="font-heading text-lg font-semibold text-deep-navy">
              Generated UUIDs
            </h2>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={copyAll}
                className="min-h-11 rounded-sm border border-border px-4 text-sm font-semibold text-deep-navy"
              >
                Copy all
              </button>
              <button
                type="button"
                onClick={clear}
                className="min-h-11 rounded-sm px-4 text-sm font-semibold text-muted-foreground"
              >
                Clear
              </button>
            </div>
          </div>
          <ul className="divide-y divide-border">
            {uuids.map((uuid) => (
              <li
                key={uuid}
                className="flex min-h-16 items-center justify-between gap-4 py-3"
              >
                <code className="break-all text-sm text-deep-navy">{uuid}</code>
                <button
                  type="button"
                  onClick={() => copyValue(uuid)}
                  className="min-h-11 shrink-0 rounded-sm border border-border px-3 text-sm font-semibold text-deep-navy"
                >
                  Copy
                </button>
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      <div className="mt-5">
        <ToolStatus status={status} />
      </div>
    </div>
  );
}
