import Link from "next/link";

export default function HomePage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-gray-100 p-6">
      <h1 className="text-4xl font-bold text-blue-600 mb-4">
        Bem-vindo ao Next.js com App Router e Tailwind
      </h1>
      <p className="text-lg text-gray-700 mb-6">
        Vamos estilizar de forma rápida com utilitários Tailwind.
      </p>{" "}
      <Link href="/sobre" className="text-blue-500 hover:text-blue-700">
        Sobre
      </Link>
      <br />
      <Link href="/contato" className="text-blue-500 hover:text-blue-700 mt-2">
        Contato
      </Link>
    </main>
  );
}
