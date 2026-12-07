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
      <p className="text-xs text-muted-2">
        Contact details appear here once both sides accept.
      </p>
    );
  }

  const contact = data[0];
  return (
    <div className="rounded-md border border-success/20 bg-success-bg p-3 text-sm">
      <p className="font-medium text-success">Contact details unlocked</p>
      <p className="mt-1 text-ink">{contact.full_name}</p>
      <p className="text-muted">{contact.phone}</p>
      <p className="text-muted">{contact.email}</p>
    </div>
  );
}

export function RequestCard({ request, fromCat, toCat, viewerId }: RequestCardProps) {
  const isRecipient = request.to_owner_id === viewerId;
  const isSender = request.from_owner_id === viewerId;

  return (
    <div className="rounded-lg border border-border bg-surface p-4">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <p className="font-serif text-base font-medium text-ink">
            {fromCat?.name ?? "A cat"} → {toCat?.name ?? "another cat"}
          </p>
          <p className="text-xs text-muted">
            {fromCat?.breed} · {toCat?.breed} —{" "}
            {isRecipient ? "sent to you" : "sent by you"}
          </p>
        </div>
        <RequestBadge status={request.status} />
      </div>

      {request.message ? (
        <p className="mt-3 rounded-md bg-surface-alt px-3 py-2 text-sm text-muted">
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
              className="rounded-lg bg-success px-4 py-1.5 text-sm font-medium text-white hover:opacity-90 disabled:opacity-60"
            >
              Accept
            </SubmitButton>
          </form>
          <form action={respondToRequest}>
            <input type="hidden" name="request_id" value={request.id} />
            <input type="hidden" name="decision" value="declined" />
            <SubmitButton
              pendingLabel="Declining…"
              className="rounded-lg border border border-danger/30 bg-surface px-4 py-1.5 text-sm font-medium text-danger hover:bg-danger-bg disabled:opacity-60"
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
            className="rounded-md border border-border-strong bg-surface px-4 py-1.5 text-sm font-medium text-muted hover:bg-surface-alt disabled:opacity-60"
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
            className="rounded-md border border-transparent px-3 py-1.5 text-xs font-medium text-muted-2 hover:bg-surface-alt hover:text-muted disabled:opacity-60"
          >
            Remove from list
          </SubmitButton>
        </form>
      ) : null}
    </div>
  );
}
