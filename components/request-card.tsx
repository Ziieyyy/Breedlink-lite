import { RequestBadge } from "@/components/status-badge";
import { SubmitButton } from "@/components/submit-button";
import { respondToRequest, dismissRequest } from "@/lib/requests/actions";
import type { Cat, MatchRequest } from "@/lib/types";

export type RequestCat = Pick<Cat, "id" | "name" | "breed" | "sex" | "photo_url">;

type RequestCardProps = {
  request: MatchRequest;
  fromCat: RequestCat | null;
  toCat: RequestCat | null;
  viewerId: string;
};

export async function ContactDetails({ requestId }: { requestId: string }) {
  const { createClient } = await import("@/lib/supabase/server");
  const supabase = await createClient();
  const { data } = await supabase.rpc("get_match_contact", { p_request_id: requestId });

  if (!data || data.length === 0) {
    return (
      <p className="text-xs text-[#8a929c]">
        Contact details appear here once both sides accept.
      </p>
    );
  }

  const contact = data[0];
  return (
    <div className="rounded-lg bg-[#d1fae5]/60 p-3 text-sm">
      <p className="font-medium text-[#06603a]">Contact details unlocked</p>
      <p className="mt-1 text-[#1f2933]">{contact.full_name}</p>
      <p className="text-[#4b5563]">{contact.phone}</p>
      <p className="text-[#4b5563]">{contact.email}</p>
    </div>
  );
}

export function RequestCard({ request, fromCat, toCat, viewerId }: RequestCardProps) {
  const isRecipient = request.to_owner_id === viewerId;
  const isSender = request.from_owner_id === viewerId;

  return (
    <div className="rounded-xl border border-[#e3ddd3] bg-white p-4">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <p className="text-sm font-semibold text-[#1f2933]">
            {fromCat?.name ?? "A cat"} → {toCat?.name ?? "another cat"}
          </p>
          <p className="text-xs text-[#6b7480]">
            {fromCat?.breed} · {toCat?.breed} —{" "}
            {isRecipient ? "sent to you" : "sent by you"}
          </p>
        </div>
        <RequestBadge status={request.status} />
      </div>

      {request.message ? (
        <p className="mt-3 rounded-lg bg-[#f6f3ec] px-3 py-2 text-sm text-[#4b5563]">
          “{request.message}”
        </p>
      ) : null}

      {request.status === "pending" && isRecipient ? (
        <div className="mt-3 flex gap-2">
          <form action={respondToRequest}>
            <input type="hidden" name="request_id" value={request.id} />
            <input type="hidden" name="decision" value="accepted" />
            <SubmitButton
              pendingLabel="Accepting…"
              className="rounded-lg bg-[#06603a] px-4 py-1.5 text-sm font-medium text-white hover:bg-[#05492e] disabled:opacity-60"
            >
              Accept
            </SubmitButton>
          </form>
          <form action={respondToRequest}>
            <input type="hidden" name="request_id" value={request.id} />
            <input type="hidden" name="decision" value="declined" />
            <SubmitButton
              pendingLabel="Declining…"
              className="rounded-lg border border-[#d6cfc3] bg-white px-4 py-1.5 text-sm font-medium text-[#991b1b] hover:bg-[#fdf6f6] disabled:opacity-60"
            >
              Decline
            </SubmitButton>
          </form>
        </div>
      ) : null}

      {request.status === "pending" && isSender ? (
        <form action={respondToRequest} className="mt-3">
          <input type="hidden" name="request_id" value={request.id} />
          <input type="hidden" name="decision" value="cancelled" />
          <SubmitButton
            pendingLabel="Cancelling…"
            className="rounded-lg border border-[#d6cfc3] bg-white px-4 py-1.5 text-sm font-medium text-[#5b6470] hover:bg-[#f6f3ec] disabled:opacity-60"
          >
            Cancel request
          </SubmitButton>
        </form>
      ) : null}

      {request.status === "accepted" ? (
        <div className="mt-3">
          <ContactDetails requestId={request.id} />
        </div>
      ) : null}

      {request.status !== "pending" ? (
        <form action={dismissRequest} className="mt-3">
          <input type="hidden" name="request_id" value={request.id} />
          <input type="hidden" name="role" value={isSender ? "sender" : "recipient"} />
          <SubmitButton
            pendingLabel="Removing…"
            className="rounded-lg border border-transparent px-3 py-1.5 text-xs font-medium text-[#8a929c] hover:bg-[#f6f3ec] hover:text-[#5b6470] disabled:opacity-60"
          >
            Remove from list
          </SubmitButton>
        </form>
      ) : null}
    </div>
  );
}
