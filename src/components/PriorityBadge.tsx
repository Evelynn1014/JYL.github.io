import type { Priority } from "@/data/siteContent";

const priorityStyles: Record<Priority, string> = {
  P0: "border-[rgba(216,109,76,0.4)] bg-[rgba(216,109,76,0.12)] text-[#ffd4c6]",
  P1: "border-[rgba(200,216,232,0.35)] bg-[rgba(200,216,232,0.1)] text-[#d8e6f5]",
  P2: "border-[rgba(214,177,107,0.35)] bg-[rgba(214,177,107,0.1)] text-[#f0ddae]",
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
