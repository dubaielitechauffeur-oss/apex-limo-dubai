/**
 * Turns an admin-entered video link into something the public site can play
 * safely. Only https links are accepted; anything else resolves to null so a
 * bad value in the CMS simply hides the Play button instead of breaking a page.
 *
 *  - YouTube (watch / youtu.be / shorts / embed) -> privacy-enhanced embed
 *  - Vimeo                                      -> player.vimeo.com embed
 *  - Direct .mp4 / .webm / .mov / .m4v          -> native <video>
 */
export type VideoSource =
  | { kind: "embed"; src: string }
  | { kind: "file"; src: string };

const FILE_EXT = /\.(mp4|webm|mov|m4v)(\?.*)?$/i;
const YT_ID = /^[\w-]{11}$/;

export function parseVideoUrl(raw: string | null | undefined): VideoSource | null {
  const value = (raw ?? "").trim();
  if (!value) return null;

  let url: URL;
  try {
    url = new URL(value);
  } catch {
    return null;
  }
  if (url.protocol !== "https:") return null;

  const host = url.hostname.replace(/^www\.|^m\./, "").toLowerCase();

  if (host === "youtu.be") {
    const id = url.pathname.split("/")[1] ?? "";
    return YT_ID.test(id) ? { kind: "embed", src: youtubeEmbed(id) } : null;
  }

  if (host === "youtube.com" || host === "youtube-nocookie.com") {
    const parts = url.pathname.split("/").filter(Boolean);
    let id: string | null = null;
    if (parts[0] === "watch") id = url.searchParams.get("v");
    else if (["shorts", "embed", "live", "v"].includes(parts[0] ?? "")) id = parts[1] ?? null;
    return id && YT_ID.test(id) ? { kind: "embed", src: youtubeEmbed(id) } : null;
  }

  if (host === "vimeo.com" || host === "player.vimeo.com") {
    const id = url.pathname.split("/").filter(Boolean).find((p) => /^\d+$/.test(p));
    return id ? { kind: "embed", src: `https://player.vimeo.com/video/${id}?autoplay=1&dnt=1` } : null;
  }

  if (FILE_EXT.test(url.pathname + url.search)) return { kind: "file", src: url.toString() };

  return null;
}

function youtubeEmbed(id: string): string {
  return `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&playsinline=1`;
}
