import { useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import SeoHead from "../components/seo/SeoHead";
import Container from "../components/ui/Container";
import Spinner from "../components/ui/Spinner";
import ErrorState from "../components/ui/ErrorState";
import Breadcrumb from "../components/ui/Breadcrumb";
import { getBlogPost } from "../api/public";
import { imageUrl } from "../api/client";

export default function BlogPost() {
  const { slug } = useParams();
  const { data: post, isLoading, isError, refetch } = useQuery({
    queryKey: ["blog", slug],
    queryFn: () => getBlogPost(slug),
  });

  if (isLoading) return <Spinner />;
  if (isError) return <ErrorState message="Could not load this article." onRetry={refetch} />;

  return (
    <>
      <SeoHead title={post.title} description={post.excerpt} />

      <Container className="max-w-3xl py-10">
        <Breadcrumb items={[{ label: "Blog", to: "/blog" }, { label: post.title }]} />

        <h1 className="text-2xl font-black leading-tight text-gray-900 sm:text-3xl md:text-4xl">{post.title}</h1>
        <p className="mt-2 text-sm font-bold uppercase tracking-wide text-gray-400">
          {post.author ? `${post.author} · ` : ""}
          {new Date(post.publishedAt).toLocaleDateString()}
        </p>

        {post.coverImage && (
          <div className="my-6 aspect-video w-full overflow-hidden rounded-xl bg-gray-100">
            <img src={imageUrl(post.coverImage)} alt={post.title} className="h-full w-full object-cover" />
          </div>
        )}

        <div className="prose-sm space-y-4 text-sm leading-relaxed text-gray-700 sm:text-base">
          {post.content.split("\n\n").map((para, i) => (
            <p key={i}>{para}</p>
          ))}
        </div>
      </Container>
    </>
  );
}
