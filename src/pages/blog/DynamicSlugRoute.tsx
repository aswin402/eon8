import { useEffect } from 'react';
import { Navigate, useParams } from 'react-router-dom';
import { useBlogCmsStore } from '@/lib/cms/blogStore';
import { BlogPostPage } from './BlogPostPage';
import { NotFoundPage } from '@/pages/NotFoundPage';

interface DynamicSlugRouteProps {
  datedMode?: boolean;
  feedMode?: boolean;
}

export function DynamicSlugRoute({ datedMode = false, feedMode = false }: DynamicSlugRouteProps) {
  const { slug, year, month, day } = useParams();
  const publicReady = useBlogCmsStore((s) => s.publicReady);
  const publishedBySlug = useBlogCmsStore((s) => s.publishedBySlug);
  const slugRedirects = useBlogCmsStore((s) => s.slugRedirects);
  const initPublic = useBlogCmsStore((s) => s.initPublic);

  useEffect(() => {
    void initPublic();
  }, [initPublic]);

  if (datedMode) {
    const validDate =
      Boolean(year && /^\d{4}$/.test(year)) &&
      Boolean(month && /^\d{2}$/.test(month)) &&
      Boolean(day && /^\d{2}$/.test(day));
    if (!validDate) return <NotFoundPage />;
    if (slug && slugRedirects[slug]) {
      return <Navigate to={`/blog/${slugRedirects[slug]}`} replace />;
    }
    if (slug && publishedBySlug[slug]) {
      return <Navigate to={`/blog/${slug}`} replace />;
    }
    if (!publicReady) return null;
    return <NotFoundPage />;
  }

  if (feedMode) {
    if (slug && slugRedirects[slug]) {
      return <Navigate to={`/blog/${slugRedirects[slug]}`} replace />;
    }
    if (slug && publishedBySlug[slug]) {
      return <Navigate to={`/blog/${slug}`} replace />;
    }
    if (!publicReady) return null;
    return <Navigate to="/blog" replace />;
  }

  if (slug && slugRedirects[slug]) {
    return <Navigate to={`/blog/${slugRedirects[slug]}`} replace />;
  }
  if (slug && publishedBySlug[slug]) {
    return <BlogPostPage slug={slug} />;
  }
  if (slug && slug.startsWith('blog-')) {
    const bare = slug.slice(5);
    if (slugRedirects[bare]) {
      return <Navigate to={`/blog/${slugRedirects[bare]}`} replace />;
    }
    if (publishedBySlug[bare]) {
      return <Navigate to={`/blog/${bare}`} replace />;
    }
  }
  if (!publicReady) {
    return null;
  }
  return <NotFoundPage />;
}

export default DynamicSlugRoute;
