/** A 16:9 YouTube player for a video id. */
export default function YouTubeEmbed({ id, title }) {
  return (
    <div className="aspect-video overflow-hidden rounded-xl bg-gray-900 shadow-md">
      <iframe
        src={`https://www.youtube-nocookie.com/embed/${id}?rel=0`}
        title={title || "Video"}
        loading="lazy"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowFullScreen
        referrerPolicy="strict-origin-when-cross-origin"
        className="h-full w-full border-0"
      />
    </div>
  );
}
