import React from 'react'
import { AiComposer } from './AiComposer'

export function AiPanelFrame({
  title,
  actions,
  leading,
  className,
  children,
  ...props
}: Omit<React.ComponentProps<'aside'>, 'title'> & {
  title: string
  actions?: React.ReactNode
  leading?: React.ReactNode
}) {
  return (
    <aside {...props} className={`ai-panel${className ? ` ${className}` : ''}`}>
      {leading}
      <div className="ai-panel-header">
        <span className="ai-panel-title">
          <AiMark size={22} />
          {title}
        </span>
        <div className="ai-panel-header-actions">{actions}</div>
      </div>
      {children}
    </aside>
  )
}

export function AiChatLog(props: Omit<React.ComponentProps<'div'>, 'className'>) {
  return <div {...props} className="ai-chat" />
}

export function AiEmptyState({
  title,
  body,
  prompts,
}: {
  title: string
  body: React.ReactNode
  prompts: readonly { label: string; onSelect(): void }[]
}) {
  return (
    <div className="ai-chat-empty">
      <div className="ai-chat-empty-title">{title}</div>
      <div className="ai-chat-empty-body">{body}</div>
      <div className="ai-starter-list">
        {prompts.map(({ label, onSelect }) => (
          <button key={label} type="button" className="ai-starter" onClick={onSelect}>
            {label}
          </button>
        ))}
      </div>
    </div>
  )
}

export function AiComposerCompact(
  props: Omit<
    React.ComponentProps<typeof AiComposer>,
    'iconOnly' | 'sendIconEnabled' | 'sendIconDisabled' | 'stopIcon'
  >,
) {
  return <AiComposer {...props} iconOnly />
}

export function AiRetryIcon() {
  return (
    // 17px: the round glyph then draws level with the 18px copy glyph beside it; stroke 1.58
    // on the 24 canvas paints 1.12px, that glyph's line weight at 18px
    <svg
      style={{ width: 17, height: 17 }}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.58"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M3.68881 9.85339C4.1791 8.0054 5.28205 6.30704 6.9459 5.09101C10.8046 2.27085 16.2188 3.11279 19.0389 6.97147C19.7242 7.90904 20.1932 8.93842 20.4553 10.0001" />
      <path d="M2.00452 8.46411L2.87229 10.7059C2.96814 10.9535 3.24658 11.0765 3.4942 10.9807L5.73594 10.1129" />
      <path d="M20.3308 14.4908C19.8405 16.3388 18.7376 18.0372 17.0738 19.2532C13.215 22.0734 7.80083 21.2314 4.98071 17.3728C4.22167 16.3342 3.72792 15.183 3.48686 13.9999" />
      <path d="M22.0151 15.8801L21.1474 13.6384C21.0515 13.3908 20.7731 13.2677 20.5255 13.3636L18.2837 14.2314" />
    </svg>
  )
}

/** Neutral assistant mark: a filled four-point spark on a 36 canvas. */
export function AiMark({ size = 30 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 36 36"
      fill="currentColor"
      style={{ flexShrink: 0 }}
      aria-hidden
    >
      <path d="M18 0C18.8368 0 19.5855 0.520875 19.876 1.30566L21.0547 4.49219L21.6152 5.99805C22.8298 9.23015 23.4371 10.5642 24.4365 11.5635C25.436 12.5628 26.77 13.1703 30.002 14.3848L31.5078 14.9453L34.6943 16.124C35.4791 16.4145 36 17.1632 36 18C36 18.8368 35.4791 19.5855 34.6943 19.876L31.5078 21.0547C27.1581 22.6642 25.5787 23.2945 24.4365 24.4365C23.4371 25.4358 22.8298 26.7699 21.6152 30.002L21.0547 31.5078L19.876 34.6943C19.5855 35.4791 18.8368 36 18 36C17.1632 36 16.4145 35.4791 16.124 34.6943L14.9453 31.5078C13.3357 27.1579 12.7056 25.5785 11.5635 24.4365C10.4213 23.2945 8.84193 22.6642 4.49219 21.0547L1.30566 19.876C0.520872 19.5855 0 18.8368 0 18C0 17.1632 0.520872 16.4145 1.30566 16.124L4.49219 14.9453L5.99805 14.3848C9.23005 13.1703 10.564 12.5628 11.5635 11.5635C12.7056 10.4215 13.3357 8.84206 14.9453 4.49219L16.124 1.30566L16.1836 1.16211C16.5081 0.45797 17.2153 0 18 0Z" />
    </svg>
  )
}

export function IconSidebarCollapse({ size = 20 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.248"
      strokeLinecap="round"
      aria-hidden
    >
      <rect x="1.5" y="2.5" width="13" height="11" rx="1" />
      <path d="M5.5 2.5v11" />
      <path d="M12.5 8H8.1M9.8 5.9 7.7 8l2.1 2.1" strokeWidth="1.248" strokeLinejoin="round" />
    </svg>
  )
}

export function IconNewChat({ size = 20 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth={((size >= 20 ? 1.5 : size >= 13 ? 1.25 : 1.1) * 16) / size}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path
        d="M12.68 7.32V4.33A1 1 0 0 0 11.68 3.33H4.33A1 1 0 0 0 3.33 4.33V10.4A1 1 0 0 0 4.33 11.4H5.71V13.1L7.92 11.4H9.03"
        strokeLinejoin="round"
      />
      <path d="M 11.57 9.19 v 3.4 M 9.87 10.89 h 3.4" />
    </svg>
  )
}
