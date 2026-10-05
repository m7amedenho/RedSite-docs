import type { HTMLAttributes, ReactNode } from "react"

export interface SafariProps extends HTMLAttributes<HTMLDivElement> {
  url?: string
  imageSrc?: string
  videoSrc?: string
  alt?: string
  children?: ReactNode
}

export function Safari({
  imageSrc,
  videoSrc,
  alt = "نظام RedERP",
  url = "redtch.com",
  className,
  style,
  children,
  ...props
}: SafariProps) {
  const hasVideo = !!videoSrc

  return (
    <div
      className={`safari-browser-frame ${className ?? ""}`}
      style={{
        position: "relative",
        width: "100%",
        borderRadius: "10px",
        overflow: "hidden",
        backgroundColor: "#ffffff",
        border: "1px solid #cfd3d6",
        boxShadow:
          "0 18px 45px rgba(22, 24, 26, 0.08), 0 2px 6px rgba(22, 24, 26, 0.04)",
        ...style,
      }}
      {...props}
    >
      {/* macOS Safari Window Header */}
      <div
        className="safari-header"
        style={{
          display: "flex",
          alignItems: "center",
          height: "36px",
          padding: "0 12px",
          backgroundColor: "#f1f3f4",
          borderBottom: "1px solid #dcdee0",
          gap: "10px",
          userSelect: "none",
          direction: "ltr",
        }}
      >
        {/* macOS Traffic Light Buttons */}
        <div className="safari-dots" style={{ display: "flex", alignItems: "center", gap: "6px", flexShrink: 0 }}>
          <span
            style={{
              width: "10px",
              height: "10px",
              borderRadius: "50%",
              backgroundColor: "#FF5F56",
              border: "1px solid #E0443E",
              display: "inline-block",
            }}
          />
          <span
            style={{
              width: "10px",
              height: "10px",
              borderRadius: "50%",
              backgroundColor: "#FFBD2E",
              border: "1px solid #DEA123",
              display: "inline-block",
            }}
          />
          <span
            style={{
              width: "10px",
              height: "10px",
              borderRadius: "50%",
              backgroundColor: "#27C93F",
              border: "1px solid #1AAB29",
              display: "inline-block",
            }}
          />
        </div>

        {/* Navigation chevrons (hidden on small screens via CSS) */}
        <div
          className="safari-nav-arrows"
          style={{
            display: "flex",
            alignItems: "center",
            gap: "5px",
            color: "#8a8f94",
            flexShrink: 0,
          }}
        >
          <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="15 18 9 12 15 6" />
          </svg>
          <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="9 18 15 12 9 6" />
          </svg>
        </div>

        {/* Centered URL Address Bar */}
        <div
          className="safari-url-bar"
          style={{
            flex: 1,
            maxWidth: "500px",
            margin: "0 auto",
            height: "22px",
            backgroundColor: "#ffffff",
            borderRadius: "5px",
            border: "1px solid #d3d6d8",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "6px",
            fontSize: "11px",
            fontWeight: 500,
            color: "#5b6065",
            fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
            padding: "0 8px",
            overflow: "hidden",
            textOverflow: "ellipsis",
            whiteSpace: "nowrap",
          }}
        >
          <svg
            width="10"
            height="10"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{ flexShrink: 0, color: "#8a8f94" }}
          >
            <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
            <path d="M7 11V7a5 5 0 0 1 10 0v4" />
          </svg>
          <span style={{ direction: "ltr" }}>{url}</span>
        </div>

        {/* Right spacing balance */}
        <div className="safari-right-spacer" style={{ width: "36px", flexShrink: 0 }} />
      </div>

      {/* Screen Body with 100% full uncropped image */}
      <div
        className="safari-screen-body"
        style={{
          position: "relative",
          width: "100%",
          aspectRatio: "1917 / 920",
          backgroundColor: "#ffffff",
          lineHeight: 0,
          overflow: "hidden",
        }}
      >
        {hasVideo ? (
          <video
            src={videoSrc}
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            style={{
              display: "block",
              width: "100%",
              height: "100%",
              objectFit: "contain",
            }}
          />
        ) : imageSrc ? (
          <img
            src={imageSrc}
            alt={alt}
            loading="eager"
            decoding="sync"
            style={{
              display: "block",
              width: "100%",
              height: "100%",
              objectFit: "contain",
              backgroundColor: "#ffffff",
            }}
          />
        ) : (
          children
        )}
      </div>
    </div>
  )
}
