import Link from "next/link";

export default async function PostsPage() {
  const res = await fetch("https://jsonplaceholder.typicode.com/posts");
  const posts = await res.json();
  return (
    <main className="p-6">
      <h1 className="text-3xl font-bold mb-4">Lista de Posts</h1>

      <ul className="space-y-4">
        {posts.slice(0, 10).map((post) => (
          <li key={post.id} className="p-4 border rounded bg-white">
            <Link
              href={`/posts/${post.id}`}
              className="text-blue-600 hover:text-blue-800 font-medium"
            >
              {post.title}
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
