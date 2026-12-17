import Container from "../ui/Container";
import SectionHeading from "../ui/SectionHeading";
import { youtubeId } from "../../lib/youtube";

/** YouTube videos added under Admin > Page Content. Hidden while there are none. */
export default function VideoSection({ page }) {
  const videos = (page?.content?.items || [])
    .map((item) => ({ ...item, id: youtubeId(item.url) }))
    .filter((item) => item.id);

  if (!videos.length) return null;

  // One or two videos get wider frames so the row does not look empty.
  const layout =
    videos.length === 1
      ? "mx-auto max-w-3xl grid-cols-1"
      : videos.length === 2
        ? "grid-cols-1 md:grid-cols-2"
        : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3";

  return (
    <section className="pb-16">
      <Container>
        <SectionHeading title={page.title || "Our Videos"} />
        <div className={`grid gap-6 ${layout}`}>
          {videos.map((video, i) => (
            <figure key={`${video.id}-${i}`}>
              <div className="aspect-video overflow-hidden rounded-xl bg-gray-900 shadow-md">
                <iframe
                  src={`https://www.youtube-nocookie.com/embed/${video.id}?rel=0`}
                  title={video.title || `Video ${i + 1}`}
                  loading="lazy"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  referrerPolicy="strict-origin-when-cross-origin"
                  className="h-full w-full border-0"
                />
              </div>
              {video.title && (
                <figcaption className="mt-3 text-center text-sm font-bold text-gray-800">{video.title}</figcaption>
              )}
            </figure>
          ))}
        </div>
      </Container>
    </section>
  );
}
