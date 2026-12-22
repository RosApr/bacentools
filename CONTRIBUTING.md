# Como contribuir

Contribuições são bem-vindas: correções, novas ferramentas para quem trabalha com Pix e com o Banco Central, melhorias nos testes e na documentação.

O BacenTools foi criado por **[Bruno Vieira](https://github.com/vieiraes)**. Ao contribuir, você concorda que sua contribuição será licenciada sob a [Apache 2.0](LICENSE). Quem redistribuir o projeto ou fizer uma versão derivada precisa manter o arquivo [NOTICE](NOTICE), com o crédito ao criador.

## Antes de começar
- **Dúvidas e conversa:** use as [Discussions](https://github.com/vieiraes/bacentools/discussions).
- **Ideias e bugs:** abra uma [issue](https://github.com/vieiraes/bacentools/issues/new/choose).
- **Ferramenta nova:** comece por uma issue de ideia, para alinhar o escopo antes do código.
- **Regras do Pix:** toda informação sobre o Pix precisa de **fonte oficial** (documento do BCB, com versão e seção). Veja como fizemos em [docs/pesquisa/erros-pix.md](docs/pesquisa/erros-pix.md). O que não estiver na fonte entra marcado como dedução, ou fica de fora.

## Sua primeira contribuição
O jeito mais rápido de começar é manter os **documentos oficiais em dia**. O BCB troca arquivos de lugar quando publica versão nova, e o link antigo quebra.

1. Veja as issues com o rótulo [good first issue](https://github.com/vieiraes/bacentools/labels/good%20first%20issue). Toda segunda-feira uma verificação automática abre a issue **"Links oficiais quebrados"** com o que caiu.
2. Ache a versão nova no site do BCB.
3. Troque o endereço e a versão em `src/lib/links.ts` (Pix) ou `src/lib/links-spb.ts` (SPB e TED) e preencha `conferidoEm` com a data em que você conferiu (AAAA-MM-DD). Essa data aparece no site, ao lado do documento.
4. Rode `npm run test -- tests/unit/links.test.ts` e abra o PR.

Também vale abrir a issue **"Documento do BCB desatualizado"** só com o aviso, sem código.

## Reconhecimento
Toda contribuição aceita ganha crédito:
- na página de **[Novidades](https://bacentools.web.app/novidades/)** do site, com o seu @ do GitHub e o link do PR ou da issue;
- na seção **Quem já contribuiu** do [README](README.md#-quem-já-contribuiu).

Avisos também contam: se a sua issue virou correção, o crédito é seu. E, se a sua mudança entrar por outro commit (por exemplo, quando o PR ficou em conflito), ela leva você como coautor (`Co-authored-by`), para o GitHub contar a contribuição no seu perfil.

O mural de fotos do README é atualizado a cada contribuição aceita, no mesmo PR ou logo depois.

## Rodando localmente
```bash
npm ci
npm run dev        # http://localhost:3000
npm run lint && npm run typecheck
npm run coverage   # testes unitários com cobertura mínima
npm run e2e        # build estático + Playwright (desktop e celular)
```

## Padrões do projeto
- **Regras de negócio** ficam em `src/lib/domain`, como funções puras, com teste unitário.
- **Dados de fontes externas** passam por um schema zod em `src/lib/sources/schemas.ts` e ganham fixture real em `tests/fixtures`.
- **Toda tela nova** entra no teste de acessibilidade (`tests/e2e/qualidade.spec.ts`, WCAG 2.2 AA) e precisa funcionar no celular sem rolagem lateral.
- **E2E** não dependem da internet: use `mockSources` e as fixtures.
- **Textos da interface** são em português do Brasil, simples e diretos.

## Pull requests
A `main` é protegida: tudo entra por pull request, com a CI verde e a aprovação de quem mantém o projeto. Não há branch de staging; abra o PR direto contra a `main`.

1. Faça um fork e crie uma branch a partir da `main`.
2. Mantenha o PR pequeno e com um objetivo só.
3. A CI precisa passar: lint, tipos, testes unitários (cobertura mínima) e E2E.
4. Descreva o que muda e como foi testado; o modelo do PR já traz os itens.

## Conduta
Respeito acima de tudo. Seguimos o [Código de Conduta](CODE_OF_CONDUCT.md).
