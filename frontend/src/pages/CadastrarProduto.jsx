import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import AreaDeTexto from '../components/AreaDeTexto.jsx'
import Campo from '../components/Campo.jsx'
import { useCadastrarProduto } from '../hooks/useCadastrarProduto.js'
import { produtoSchema } from '../schemas/produtoSchema.js'
export default function CadastrarProduto() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({ resolver: zodResolver(produtoSchema) })
  const { mutate, data, isPending, isSuccess, isError } = useCadastrarProduto()
  function enviar(dados) {
    mutate(dados, {
      onSuccess() {
        reset()
      },
    })
  }
  return (
    <form onSubmit={handleSubmit(enviar)} noValidate>
      <h1 className="text-2xl font-bold text-slate-900">Cadastrar Produto</h1>
      <div className="mt-6 grid grid-cols-2 gap-4">
        <div className="col-span-2">
          <Campo rotulo="Nome" {...register('nome')} erro={errors.nome} />
        </div>
        <div className="col-span-2">
          <Campo rotulo="Slug"
            placeholder="camisa-palmeiras-2026"
            {...register('slug')}
            erro={errors.slug} />
        </div>
        <Campo rotulo="Preço (R$)"
          type="number"
          step="0.01"
          {...register('preco', { valueAsNumber: true })}
          erro={errors.preco} />
        <Campo rotulo="Quantidade em estoque"
          type="number"
          {...register('estoque', { valueAsNumber: true })}
          erro={errors.estoque} />
        <Campo rotulo="Marca (opcional)"
          {...register('marca')}
          erro={errors.marca} />
        <Campo rotulo="Modelo (opcional)"
          {...register('modelo')}
          erro={errors.modelo} />
        <div className="col-span-2">
          <Campo rotulo="Endereço da foto de capa (opcional)"
            type="url"
            placeholder="https://"
            {...register('capa')}
            erro={errors.capa} />
        </div>
        <div className="col-span-2">
          <AreaDeTexto rotulo="Descrição (opcional)"
            {...register('descricao')}
            erro={errors.descricao} />
        </div>
      </div>
      <button type="submit"
        disabled={isPending}
        className="mt-6 rounded-md bg-indigo-600 px-6 py-2 font-medium text-white
hover:bg-indigo-700 disabled:opacity-60">
        {isPending ? 'Salvando...' : 'Cadastrar'}
      </button>
      {isSuccess && (
        <p className="mt-4 rounded-md bg-green-50 p-3 text-sm text-green-700">
          Produto cadastrado com o id {data.id}.
        </p>
      )}
      {isError && (
        <p className="mt-4 rounded-md bg-red-50 p-3 text-sm text-red-700">
          Não foi possível cadastrar o produto. Tente novamente.
        </p>
      )}
    </form>
  )
}