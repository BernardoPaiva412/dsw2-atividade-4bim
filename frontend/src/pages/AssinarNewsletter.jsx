import { useForm } from 'react-hook-form'
export default function AssinarNewsletter() {
  const { register, handleSubmit } = useForm()
  function enviar(dados) {
    console.log(dados)
  } 
  return (
    <form onSubmit={handleSubmit(enviar)}>
      <h1 className="text-2xl font-bold text-slate-900">Newsletter</h1>
      <p className="mt-2 text-slate-600">Receba as novidades da loja no seu email.</p>
      <label className="mt-6 block">
        <span className="text-sm font-medium text-slate-700">E-mail</span>
        <input type="email"
          placeholder="seuemail@exemplo.com"
          {...register('email')}
          className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2
outline-none focus:ring-2 focus:ring-indigo-200" />
      </label>
      <button type="submit"
        className="mt-6 w-full rounded-md bg-indigo-600 px-4 py-2 font-medium
text-white hover:bg-indigo-700">
        Assinar
      </button>
    </form>
  )
}