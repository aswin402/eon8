import { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useBlogCmsStore } from '@/lib/cms/blogStore';
import { BlogPostPage } from './BlogPostPage';
import { NotFoundPage } from '@/pages/NotFoundPage';

interface DynamicSlugRouteProps {
  datedMode?: boolean;
}

export function DynamicSlugRoute({ datedMode = false }: DynamicSlugRouteProps) {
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
    const resolved = (slug && slugRedirects[slug]) || slug;
    if (resolved && publishedBySlug[resolved]) {
      return <BlogPostPage slug={resolved} />;
    }
    if (!publicReady) return null;
    return <NotFoundPage />;
  }

  if (slug) {
    const directResolved = slugRedirects[slug] || slug;
    if (publishedBySlug[directResolved]) {
      return <BlogPostPage slug={directResolved} />;
    }
    if (slug.startsWith('blog-')) {
      const bare = slug.slice(5);
      const bareResolved = slugRedirects[bare] || bare;
      if (publishedBySlug[bareResolved]) {
        return <BlogPostPage slug={bareResolved} />;
      }
    }
  }

  if (!publicReady) {
    return null;
  }
  return <NotFoundPage />;
}

export default DynamicSlugRoute;
