export function createPageUrl(path) {
  if (!path || path === 'Home') return '/'
  const map = {
    SolicitarOrcamento: '/solicitar-orcamento',
    Profissionais: '/profissionais',
    Dashboard: '/dashboard',
    BuscarProjetos: '/buscar-projetos',
    Contato: '/contato',
    Suporte: '/suporte',
    SejaVerificado: '/seja-verificado',
    Loja: '/loja',
    MeusProdutos: '/meus-produtos',
    DetalhesOrcamento: '/detalhes-orcamento',
    CriarProposta: '/criar-proposta',
    Pagamento: '/pagamento',
  }
  return map[path] || '/'
}
