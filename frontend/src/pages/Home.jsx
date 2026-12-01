import { Link } from 'react-router'

export default function Home() {
  return (
    <div className="p-6 max-w-md mx-auto">
      <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Sistema</h1>
      <p className="mt-3 text-slate-500">Escolha uma opção abaixo:</p>
      <nav className="mt-6 space-y-3">
        <Link
          to="/assinar-newsletter"
          className="block w-full rounded-md bg-indigo-600 px-4 py-2 font-medium text-white shadow-sm hover:bg-indigo-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2"
        >
          Assinar Newsletter
        </Link>
        <Link
          to="/cadastrar-produto"
          className="block w-full rounded-md bg-indigo-600 px-4 py-2 font-medium text-white shadow-sm hover:bg-indigo-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2"
        >
          Cadastrar Produto
        </Link>
      </nav>
    </div>
  )
}
