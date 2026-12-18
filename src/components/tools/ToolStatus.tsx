export function ToolStatus({
  status,
}: {
  status: { kind: "success" | "error" | "neutral"; message: string } | null;
}) {
  if (!status) {
    return null;
  }

  return (
    <p
      role={status.kind === "error" ? "alert" : "status"}
      aria-live="polite"
      className={`rounded-sm border px-3 py-2 text-sm ${
        status.kind === "error"
          ? "border-error bg-white text-error"
          : status.kind === "success"
            ? "border-success bg-surface text-success"
            : "border-border bg-surface text-muted-foreground"
      }`}
    >
      {status.message}
    </p>
  );
}
