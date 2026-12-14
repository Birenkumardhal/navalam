// Plays a YouTube/Vimeo link in an embed, or an uploaded MP4/WebM in a <video>.
export function embedUrl(url) {
  if (!url) return "";
  try {
    const parsed = new URL(url, window.location.origin);
    const host = parsed.hostname.replace(/^www\./, "");
    if (host === "youtu.be") return `https://www.youtube-nocookie.com/embed/${parsed.pathname.slice(1)}`;
    if (host.endsWith("youtube.com")) {
      const id = parsed.searchParams.get("v") || parsed.pathname.split("/").filter(Boolean).pop();
      return id ? `https://www.youtube-nocookie.com/embed/${id}` : "";
    }
    if (host === "vimeo.com") return `https://player.vimeo.com/video/${parsed.pathname.split("/").filter(Boolean).pop()}`;
    if (host === "player.vimeo.com") return url;
  } catch {
    return "";
  }
  return "";
}

export function VideoEmbed({ url, title, poster, autoPlay = false, className = "" }) {
  const embed = embedUrl(url);
  if (embed) {
    return (
      <div className={`relative aspect-video w-full overflow-hidden rounded-3xl bg-black ${className}`}>
        <iframe
          src={`${embed}${autoPlay ? "?autoplay=1" : ""}`}
          title={title || "Video"}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="absolute inset-0 h-full w-full"
        />
      </div>
    );
  }
  return (
    <video
      src={url}
      poster={poster || undefined}
      controls
      autoPlay={autoPlay}
      playsInline
      className={`aspect-video w-full rounded-3xl bg-black ${className}`}
    >
      <track kind="captions" />
    </video>
  );
}
