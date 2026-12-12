import { useNavigate } from 'react-router-dom'
import type { ProdutoFormErrors, ProdutoFormValues } from '../types/produto'
import { produtoService } from '../services/produtoService'
import { useToast } from '../context/ToastContext'
import { hojeISO, formatarData } from '../utils/format'
import { parseNumero } from '../utils/validation'
import ProdutoForm, { VALORES_VAZIOS } from '../components/ProdutoForm'

export default function CadastroPage() {
  const navigate = useNavigate()
  const { notificar } = useToast()
  const hoje = hojeISO()

  async function salvar(v: ProdutoFormValues): Promise<ProdutoFormErrors | void> {
    try {
      if (await produtoService.skuExiste(v.sku)) {
        return { sku: 'Já existe um produto cadastrado com este SKU.' }
      }
      await produtoService.cadastrar({
        nome: v.nome.trim(),
        descricao: v.descricao.trim(),
        categoria: v.categoria,
        preco: parseNumero(v.preco),
        quantidade: parseNumero(v.quantidade),
        sku: v.sku.trim().toUpperCase(),
        dataCadastro: hoje,
      })
      notificar('sucesso', 'Produto cadastrado com sucesso.')
      navigate('/')
    } catch (err) {
      notificar('erro', err instanceof Error ? err.message : 'Falha ao cadastrar o produto.')
    }
  }

  return (
    <>
      <h1>Novo produto</h1>
      <ProdutoForm
        valoresIniciais={VALORES_VAZIOS}
        textoBotao="Cadastrar"
        dataCadastro={formatarData(hoje)}
        onSubmit={salvar}
        onCancelar={() => navigate('/')}
      />
    </>
  )
}
