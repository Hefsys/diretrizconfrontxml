# IPI na NF 512127 e vermelho do tema escuro

## O que encontrei
- NF 512127 (Disnove): XML tem vNF R$ 1.282,56 com IPI R$ 154,27. A planilha traz R$ 1.128,29, que é exatamente vNF − IPI. A diferença (−R$ 154,27) é o IPI.
- A comparação hoje só testa: valor escriturado, vNF − PIS/COFINS ST e vNF. Não testa vNF sem IPI.

## O que vou fazer
1. Na comparação, aceitar também "vNF − IPI" (e "vNF − IPI − PIS/COFINS ST") quando bater exatamente com a planilha. Nota com IPI cujo valor não bate por nenhuma dessas formas continua divergente.
2. Recalcular o último fechamento salvo para que a NF 512127 e outras no mesmo caso passem a OK.
3. Tema escuro: clarear o vermelho de destaque e os textos vermelhos/laranja (diferenças, selos "Divergente", "Ausente") para ficarem legíveis no fundo azul-escuro. O tema claro não muda.

## Detalhes técnicos
- `src/lib/confronto-engine.ts` → `valorXmlComparavel`: novos candidatos `vNF - vIPI` e `vNF - vIPI - vPIS - vCOFINS` (tolerância 0,01). Teste unitário com os valores da NF 512127.
- `src/styles.css` `.dark`: `--primary`/`--accent`/`--destructive`/`--ring` para ~oklch(0.72 0.19 25); classes `dark:` nos selos e textos de diferença em `ResultsSection.tsx`.
- Script de recálculo do fechamento mais recente (resultados + resumo).
