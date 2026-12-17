import { useCallback, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import SeoHead from "../components/seo/SeoHead";
import Container from "../components/ui/Container";
import SectionHeading from "../components/ui/SectionHeading";
import Breadcrumb from "../components/ui/Breadcrumb";
import Spinner from "../components/ui/Spinner";
import ErrorState from "../components/ui/ErrorState";
import YouTubeEmbed from "../components/ui/YouTubeEmbed";
import ImageLightbox from "../admin/components/ImageLightbox";
import { getGallery } from "../api/public";
import { imageUrl } from "../api/client";
import { youtubeId } from "../lib/youtube";

export default function Gallery() {
  const { data, isLoading, isError, refetch } = useQuery({ queryKey: ["gallery"], queryFn: getGallery });
  const [preview, setPreview] = useState(null);
  const closePreview = useCallback(() => setPreview(null), []);

  const photos = (data || []).filter((item) => item.type === "PHOTO" && item.image);
  const videos = (data || [])
    .map((item) => ({ ...item, youtube: item.type === "VIDEO" ? youtubeId(item.videoUrl || "") : null }))
    .filter((item) => item.youtube);

  return (
    <>
      <SeoHead title="Gallery" description="Photos and videos of our uniforms and manufacturing." />

      <section className="bg-brand-900 py-14 text-center text-white">
        <Container>
          <div className="flex justify-center">
            <Breadcrumb dark items={[{ label: "Home", to: "/" }, { label: "Gallery" }]} />
          </div>
          <h1 className="text-3xl font-black leading-tight sm:text-4xl md:text-5xl">Gallery</h1>
        </Container>
      </section>

      {isLoading ? (
        <Spinner />
      ) : isError ? (
        <ErrorState onRetry={refetch} />
      ) : !photos.length && !videos.length ? (
        <p className="py-24 text-center text-gray-500">Photos and videos will appear here soon.</p>
      ) : (
        <>
          {photos.length > 0 && (
            <section className="py-16">
              <Container>
                <SectionHeading title="Photos" />
                <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
                  {photos.map((photo, i) => (
                    <figure key={photo.id}>
                      <button
                        type="button"
                        onClick={() => setPreview({ src: imageUrl(photo.image), alt: photo.title })}
                        className="group block aspect-square w-full overflow-hidden rounded-xl bg-gray-100 shadow-sm"
                        aria-label={`View ${photo.title || `photo ${i + 1}`}`}
                      >
                        <img
                          src={imageUrl(photo.image)}
                          alt={photo.title || ""}
                          loading="lazy"
                          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                      </button>
                      {photo.title && (
                        <figcaption className="mt-2 text-center text-sm font-bold text-gray-800">{photo.title}</figcaption>
                      )}
                    </figure>
                  ))}
                </div>
              </Container>
            </section>
          )}

          {videos.length > 0 && (
            <section className={photos.length ? "bg-gray-50 py-16" : "py-16"}>
              <Container>
                <SectionHeading title="Videos" />
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {videos.map((video) => (
                    <figure key={video.id}>
                      <YouTubeEmbed id={video.youtube} title={video.title} />
                      {video.title && (
                        <figcaption className="mt-3 text-center text-sm font-bold text-gray-800">{video.title}</figcaption>
                      )}
                    </figure>
                  ))}
                </div>
              </Container>
            </section>
          )}
        </>
      )}

      <ImageLightbox src={preview?.src} alt={preview?.alt} onClose={closePreview} />
    </>
  );
}
