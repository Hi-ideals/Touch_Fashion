// Gets the video id out of any usual YouTube link (watch, youtu.be, Shorts,
// live or embed). Returns null when the link is not a YouTube video.
export function youtubeId(link = "") {
  const text = link.trim();
  if (!text) return null;

  try {
    const url = new URL(/^https?:\/\//i.test(text) ? text : `https://${text}`);
    const host = url.hostname.replace(/^(www\.|m\.)/, "");
    let id = null;

    if (host === "youtu.be") {
      id = url.pathname.split("/")[1];
    } else if (host === "youtube.com" || host === "youtube-nocookie.com") {
      const [, kind, value] = url.pathname.split("/");
      if (kind === "watch") id = url.searchParams.get("v");
      else if (["shorts", "live", "embed"].includes(kind)) id = value;
    }

    return /^[\w-]{11}$/.test(id || "") ? id : null;
  } catch {
    return null;
  }
}
