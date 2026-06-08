import type { Priority } from "@/data/siteContent";

const priorityStyles: Record<Priority, string> = {
  P0: "border-rose-400/30 bg-rose-400/10 text-rose-200",
  P1: "border-cyan-400/30 bg-cyan-400/10 text-cyan-200",
  P2: "border-amber-400/30 bg-amber-400/10 text-amber-200",
};

export default function PriorityBadge({ priority }: { priority: Priority }) {
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-1 text-[11px] font-medium tracking-[0.18em] ${priorityStyles[priority]}`}
    >
      {priority}
    </span>
  );
}
