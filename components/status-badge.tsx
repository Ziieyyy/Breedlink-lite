import type { VerificationStatus, RequestStatus } from "@/lib/types";

const VERIFICATION_STYLES: Record<VerificationStatus, { label: string; className: string }> = {
  pending: { label: "Pending", className: "bg-[#fef3c7] text-[#92600a]" },
  verified: { label: "Verified", className: "bg-[#d1fae5] text-[#06603a]" },
  rejected: { label: "Rejected", className: "bg-[#fee2e2] text-[#991b1b]" },
};

const REQUEST_STYLES: Record<RequestStatus, { label: string; className: string }> = {
  pending: { label: "Pending", className: "bg-[#fef3c7] text-[#92600a]" },
  accepted: { label: "Accepted", className: "bg-[#d1fae5] text-[#06603a]" },
  declined: { label: "Declined", className: "bg-[#fee2e2] text-[#991b1b]" },
  cancelled: { label: "Cancelled", className: "bg-[#ece7de] text-[#5b6470]" },
};

export function VerificationBadge({ status }: { status: VerificationStatus }) {
  const style = VERIFICATION_STYLES[status];
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${style.className}`}
    >
      {style.label}
    </span>
  );
}

export function RequestBadge({ status }: { status: RequestStatus }) {
  const style = REQUEST_STYLES[status];
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${style.className}`}
    >
      {style.label}
    </span>
  );
}
