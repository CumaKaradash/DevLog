import { PostCard } from "@/components/post-card"

interface Post {
  id: string
  title: string
  slug: string
  excerpt: string
  tags: string[]
  createdAt: string
  isDraft: boolean
  isSilent: boolean
}

interface RelatedPostsProps {
  currentPost: Post
}

// Mock data - a real app would find related posts with an algorithm
const mockRelatedPosts = [
  {
    id: "2",
    title: "Type-Safe API Design with TypeScript",
    slug: "typescript-tip-guvenli-api-tasarimi",
    excerpt: "How to design type-safe APIs for both frontend and backend with TypeScript...",
    tags: ["TypeScript", "API", "Backend"],
    createdAt: "2024-01-12",
    isDraft: false,
    isSilent: true,
  },
]

export function RelatedPosts({ currentPost }: RelatedPostsProps) {
  // Find related posts (by shared tags)
  const relatedPosts = mockRelatedPosts.filter(
    (post) => post.id !== currentPost.id && post.tags.some((tag) => currentPost.tags.includes(tag)),
  )

  if (relatedPosts.length === 0) {
    return null
  }

  return (
    <div className="border-t pt-8">
      <h3 className="text-xl font-semibold mb-6">Related Posts</h3>
      <div className="grid gap-4 md:grid-cols-2">
        {relatedPosts.map((post) => (
          <PostCard key={post.id} post={post} />
        ))}
      </div>
    </div>
  )
}
