export default async function PostDetail({ params }) {
  const { id } = await params;
  const res = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`);
  const post = await res.json();

  return (
    <main className="p-6">
      <h1 className="text-3xl font-bold mb-4">{post.title}</h1>
      <p className="text-gray-700 mb-4">{post.body}</p>
      <a className="text-blue-500 hover:text-blue-700" href="/posts">
        Voltar para lista
      </a>
    </main>
  );
}
