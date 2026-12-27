"use client";

import { useCallback, useEffect, useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Modal } from "./ui";

const OPEN_EVENT = "open-build-info";
export const openBuildInfo = () => window.dispatchEvent(new Event(OPEN_EVENT));

/** "How I built this": renders the repo README and links to the source on GitHub. */
export default function BuildInfo({ readme, repoUrl }: { readme: string; repoUrl: string }) {
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    const show = () => setOpen(true);
    window.addEventListener(OPEN_EVENT, show);
    return () => window.removeEventListener(OPEN_EVENT, show);
  }, []);

  return (
    <Modal
      open={open}
      onClose={close}
      title="How I built this"
      footer={
        <>
          <a href={repoUrl} target="_blank" rel="noopener noreferrer" className="btn btn-ink">View the code on GitHub</a>
          <a href={`${repoUrl}#readme`} target="_blank" rel="noopener noreferrer" className="btn btn-line">Open README on GitHub</a>
        </>
      }
    >
      <article className="readme"><ReactMarkdown remarkPlugins={[remarkGfm]}>{readme}</ReactMarkdown></article>
    </Modal>
  );
}
