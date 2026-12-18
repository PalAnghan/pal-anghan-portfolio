import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import { ArrowDown, FileText } from 'lucide-react';
import { CONTACT_LINKS } from '../data/portfolio';

interface ResumeDownloadLinkProps {
  className?: string;
  compact?: boolean;
  label?: string;
}

export function ResumeDownloadLink({
  className = '',
  compact = false,
  label = 'Resume',
}: ResumeDownloadLinkProps) {
  const [notice, setNotice] = useState(false);

  const handleClick = async (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    try {
      const res = await fetch(CONTACT_LINKS.resumePath, { method: 'HEAD' });
      const contentType = res.headers.get('content-type') || '';
      if (res.ok && contentType.includes('pdf')) {
        const link = document.createElement('a');
        link.href = CONTACT_LINKS.resumePath;
        link.download = 'Pal_Anghan_Resume.pdf';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        return;
      }
    } catch {
      // Fall through to helpful toast notice
    }

    setNotice(true);
    setTimeout(() => setNotice(false), 3200);
  };

  const toastNode =
    notice && typeof document !== 'undefined'
      ? createPortal(
          <div
            role="status"
            aria-live="polite"
            className="theme-sync fixed bottom-6 right-6 z-[1000] rounded-full px-4 py-2.5 bg-[#111215] text-[#F4F4F5] border border-[var(--accent)]/60 font-mono-label text-xs tracking-[0.08em] shadow-2xl flex items-center gap-2"
          >
            <FileText className="theme-sync w-3.5 h-3.5 text-[var(--accent)] shrink-0" />
            <span>Resume PDF available via {CONTACT_LINKS.email}</span>
          </div>,
          document.body
        )
      : null;

  return (
    <>
      <a
        href={CONTACT_LINKS.resumePath}
        download="Pal_Anghan_Resume.pdf"
        onClick={handleClick}
        title="Download Resume PDF (/Pal_Anghan_Resume.pdf)"
        className={`group ${className}`}
      >
        <span>{label}</span>
        <ArrowDown
          className={
            compact
              ? 'theme-sync w-3.5 h-3.5 text-[var(--accent)] group-hover:text-current group-hover:translate-y-0.5 transition-transform duration-200'
              : 'theme-sync w-4 h-4 text-[var(--accent)] group-hover:text-current group-hover:translate-y-0.5 transition-transform duration-200'
          }
        />
      </a>
      {toastNode}
    </>
  );
}
