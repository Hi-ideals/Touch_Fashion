import { Link } from "react-router-dom";
import SeoHead from "../components/seo/SeoHead";
import Container from "../components/ui/Container";
import Spinner from "../components/ui/Spinner";
import ErrorState from "../components/ui/ErrorState";
import Breadcrumb from "../components/ui/Breadcrumb";
import { useBlogPosts } from "../hooks/usePublicData";
import { imageUrl } from "../api/client";

export default function BlogList() {
  const { data: posts, isLoading, isError, refetch } = useBlogPosts();

  return (
    <>
      <SeoHead title="Blog" description="Guides and tips on uniforms, fabrics and bulk ordering." />

      <section className="bg-brand-900 py-14 text-center text-white">
        <Container>
          <div className="flex justify-center">
            <Breadcrumb dark items={[{ label: "Home", to: "/" }, { label: "Blog" }]} />
          </div>
          <h1 className="text-3xl font-black leading-tight sm:text-4xl md:text-5xl">Blog</h1>
        </Container>
      </section>

      <Container className="py-16">
        {isLoading && <Spinner />}
        {isError && <ErrorState message="Could not load blog posts." onRetry={refetch} />}
        {posts?.length === 0 && <p className="text-center text-gray-500">No articles published yet.</p>}

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {posts?.map((post) => (
            <Link
              key={post.id}
              to={`/blog/${post.slug}`}
              className="group overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm transition-shadow hover:shadow-lg"
            >
              {post.coverImage && (
                <div className="aspect-video w-full overflow-hidden bg-gray-100">
                  <img
                    src={imageUrl(post.coverImage)}
                    alt={post.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
              )}
              <div className="p-4">
                <h3 className="mb-2 line-clamp-2 text-base font-extrabold text-gray-900">{post.title}</h3>
                {post.excerpt && <p className="line-clamp-2 text-sm text-gray-600">{post.excerpt}</p>}
                <p className="mt-3 text-xs font-bold uppercase tracking-wide text-gray-400">
                  {post.author ? `${post.author} · ` : ""}
                  {new Date(post.publishedAt).toLocaleDateString()}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </Container>
    </>
  );
}
