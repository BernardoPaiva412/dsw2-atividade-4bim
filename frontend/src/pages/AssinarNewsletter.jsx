import { Link } from 'react-router'
import { useForm } from 'react-hook-form'
export default function AssinarNewsletter() {
  const { register, handleSubmit } = useForm()
  function enviar(dados) {
    console.log(dados)
  } 
  return (
    <form onSubmit={handleSubmit(enviar)} className="p-6 max-w-md mx-auto">
      <Link to="/"
        className="mb-4 inline-block rounded-md border border-slate-300 bg-white px-4 py-2 font-medium text-slate-700 shadow-sm hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2"
      >
        Voltar ao início
      </Link>
      <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Newsletter</h1>
      <p className="mt-3 text-slate-500">Receba as novidades da loja no seu email.</p>
      <label className="mt-6 block">
        <span className="text-sm font-medium text-slate-700">E-mail</span>
        <input type="email"
          placeholder="seuemail@exemplo.com"
          {...register('email')}
          className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2
text-slate-900 outline-none focus:ring-2 focus:ring-indigo-500" />
      </label>
      <button type="submit"
        className="mt-6 w-full rounded-md bg-indigo-600 px-4 py-2 font-medium
text-white shadow-sm hover:bg-indigo-700 focus-visible:outline-none
focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2">
        Assinar
      </button>
    </form>
  )
}