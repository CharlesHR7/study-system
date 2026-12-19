import type { NewsLike } from '@/lib/news-public';

/** Corpo do artigo + Deep dive colapsável — partilhado público/app. */
export function NewsArticleBody({ post }: { post: NewsLike }) {
  return (
    <>
      {post.imageUrl && (
        <figure className="mt-3">
          <img
            src={post.imageUrl}
            alt={post.imageCaption ?? post.title}
            className="w-full rounded-2xl border border-[#d7dee8] object-cover"
          />
          {post.imageCaption && (
            <figcaption className="mt-2 text-xs leading-relaxed text-[#64748b]">{post.imageCaption}</figcaption>
          )}
        </figure>
      )}
      <div className="mt-2 space-y-3 text-[15px] leading-relaxed text-[#334155]">
        {post.body.split(/\n\s*\n/).map((para, i) => (
          <p key={i}>{para}</p>
        ))}
      </div>
      {post.deepDive && (
        <details className="group mt-4 rounded-2xl border border-[#d7dee8] bg-[#f7f8fa] px-4 py-3">
          <summary className="cursor-pointer list-none text-sm font-bold text-[#0d213f]">
            Deep dive — study this story
            <span className="ml-2 text-xs font-semibold text-[#d97706] group-open:hidden">Open</span>
            <span className="ml-2 hidden text-xs font-semibold text-[#d97706] group-open:inline">Close</span>
          </summary>
          <div className="mt-3 space-y-3 text-[15px] leading-relaxed text-[#334155]">
            {post.deepDive.split(/\n\s*\n/).map((para, i) =>
              para.startsWith('## ') ? (
                <h3 key={i} className="pt-2 font-display text-base font-bold text-[#0d213f]">
                  {para.slice(3)}
                </h3>
              ) : (
                <p key={i}>{para}</p>
              ),
            )}
          </div>
        </details>
      )}
    </>
  );
}
