"use client";

import { useCallback, useEffect, useState } from "react";
import { CONTACT_TEMPLATES, composeLinks, type ContactDraft, type ContactKind } from "@/models/contact.model";
import { Modal } from "./ui";

const OPEN_EVENT = "open-contact";
interface Request { kind: ContactKind; draft?: ContactDraft }

/** Opens the "how do you want to reach me?" popup from anywhere on the page. */
export const openContact = (kind: ContactKind, draft?: ContactDraft) => window.dispatchEvent(new CustomEvent<Request>(OPEN_EVENT, { detail: { kind, draft } }));

export default function ContactModal({ email }: { email: string }) {
  const [{ kind, draft }, setRequest] = useState<Request>({ kind: "hello" });
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    const show = (e: Event) => {
      setCopied(false);
      setRequest((e as CustomEvent<Request>).detail);
      setOpen(true);
    };
    window.addEventListener(OPEN_EVENT, show);
    return () => window.removeEventListener(OPEN_EVENT, show);
  }, []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  const links = composeLinks(email, kind, draft);
  return (
    <Modal open={open} onClose={close} title={CONTACT_TEMPLATES[kind].title} width="max-w-md">
      <p className="text-2xl leading-tight font-bold tracking-[-0.03em]">{draft ? "Your message is ready" : "How do you want to reach me?"}</p>
      <p className="soft mt-2">{draft ? "Pick where to send it from. It opens filled in, and you press send." : "The subject and a short template are filled in for you."}</p>
      <div className="mt-6 grid gap-2.5">
        <a href={links.gmail} target="_blank" rel="noopener noreferrer" className="btn btn-ink" onClick={close}>Open in Gmail</a>
        <a href={links.outlook} target="_blank" rel="noopener noreferrer" className="btn btn-line" onClick={close}>Open in Outlook</a>
        <a href={links.mailto} className="btn btn-line" onClick={close}>Use my email app</a>
      </div>
      <button onClick={copy} className="rule mt-6 flex w-full cursor-pointer items-center justify-between gap-3 border-t pt-4 text-left">
        <span className="break-all">{email}</span>
        <span className="font-semibold underline underline-offset-4">{copied ? "Copied" : "Copy"}</span>
      </button>
    </Modal>
  );
}
