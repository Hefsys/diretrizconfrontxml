# Títulos brancos no tema escuro

## O que muda
- No tema escuro, títulos e textos de destaque que hoje usam o azul-escuro da marca passam a aparecer em branco: "Confronto NF-e", "Resultado do Confronto", título do fechamento, nome da empresa, mês selecionado, números dos indicadores, nomes na lista de fechamentos e o botão "Adicionar XML/Excel" da tela de envio.
- Os botões/filtros selecionados (fundo azul-escuro com texto branco) continuam iguais.
- O tema claro não muda.

## Detalhes técnicos
- `src/styles.css`: regra `.dark .text-diretriz-dark { color: var(--foreground) }` (e `hover:text-diretriz-dark`, `border-diretriz-dark/30`, `bg-diretriz-dark/10` com equivalentes claros no `.dark`), sem alterar `--diretriz-dark`, pois `bg-diretriz-dark` dos chips selecionados precisa continuar escuro.
- Conferir no navegador em tema escuro as telas de envio, resultado e fechamento.
