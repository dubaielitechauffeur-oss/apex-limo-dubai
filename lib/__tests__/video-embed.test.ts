import { describe, expect, it } from "vitest";
import { parseVideoUrl } from "@/lib/video-embed";

describe("parseVideoUrl", () => {
  it("handles YouTube forms", () => {
    for (const u of [
      "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
      "https://youtu.be/dQw4w9WgXcQ",
      "https://www.youtube.com/shorts/dQw4w9WgXcQ",
    ]) {
      expect(parseVideoUrl(u)).toEqual({
        kind: "embed",
        src: "https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ?autoplay=1&rel=0&playsinline=1",
      });
    }
  });
  it("handles Vimeo and direct files", () => {
    expect(parseVideoUrl("https://vimeo.com/123456")?.kind).toBe("embed");
    expect(parseVideoUrl("https://x.public.blob.vercel-storage.com/a.mp4")?.kind).toBe("file");
  });
  it("rejects unsafe or unknown values", () => {
    for (const u of ["", null, undefined, "http://youtu.be/dQw4w9WgXcQ", "javascript:alert(1)", "https://evil.com/page", "https://youtube.com/watch?v=x"]) {
      expect(parseVideoUrl(u)).toBeNull();
    }
  });
});
