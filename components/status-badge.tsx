import type { VerificationStatus, RequestStatus } from "@/lib/types";
import { CheckIcon } from "@/components/icons";

const VERIFICATION_STYLES: Record<VerificationStatus, { label: string; className: string }> = {
  pending: { label: "Pending", className: "bg-warning-bg text-warning" },
  verified: { label: "Verified", className: "bg-success-bg text-success" },
  rejected: { label: "Rejected", className: "bg-danger-bg text-danger" },
};

const REQUEST_STYLES: Record<RequestStatus, { label: string; className: string }> = {
  pending: { label: "Pending", className: "bg-warning-bg text-warning" },
  accepted: { label: "Accepted", className: "bg-success-bg text-success" },
  declined: { label: "Declined", className: "bg-danger-bg text-danger" },
  cancelled: { label: "Cancelled", className: "bg-chip text-muted" },
};

export function VerificationBadge({ status }: { status: VerificationStatus }) {
  const style = VERIFICATION_STYLES[status];
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-xs font-medium ${style.className}`}
    >
      {status === "verified" ? <CheckIcon className="h-3 w-3" /> : null}
      {style.label}
    </span>
  );
}

export function RequestBadge({ status }: { status: RequestStatus }) {
  const style = REQUEST_STYLES[status];
  return (
    <span
      className={`inline-flex items-center rounded-md px-2 py-0.5 text-xs font-medium ${style.className}`}
    >
      {style.label}
    </span>
  );
}
