# Detectar divergência de ICMS no confronto

## Diagnóstico confirmado
- NF 2423908, da COBARSA MOTOS LTDA _ POTENGI: planilha e XML têm valor total de R$ 732,83 e a análise está como OK.
- O ICMS do XML é R$ 28,39, mas o ICMS escriturado no Dealernet e gravado da planilha é R$ 49,68: diferença de R$ 21,29.
- O motor já lê o ICMS dos dois lados, mas decide OK/Divergente apenas pelo valor total. Por isso a nota passou.

## Ajustes
1. Incluir o ICMS na validação: quando a planilha informar esse campo e ele divergir do XML por mais de R$ 0,01, a nota fica Divergente mesmo com o total igual.
2. Manter inalteradas as regras de casamento, valores comparáveis, IPI, PIS/COFINS, empresas e competências. Relatórios sem coluna de ICMS não serão tratados como ICMS zero.
3. Aplicar a mesma regra no confronto novo, em Adicionar XMLs/Excel e em Reconciliar com a base, incluindo análises salvas reprocessadas.
4. Guardar no resultado o ICMS da planilha, o ICMS do XML e a diferença. Quando só o ICMS divergir, mostrar essa diferença na célula existente de Diferença e incluir os campos na exportação, sem mudar o layout da tabela.
5. Corrigir somente a Análise Nov/2026 da COBARSA MOTOS LTDA _ POTENGI: a NF 2423908 passará de OK para Divergente, com diferença de ICMS de R$ 21,29 e indicadores recalculados. Não alterar as demais empresas ou análises.

## Validação
- Teste automatizado com os valores desta NF: total igual e ICMS diferente deve resultar em Divergente.
- Testes dos casos com ICMS igual e de planilha sem coluna de ICMS, que devem continuar sem divergência de ICMS.
- Teste da reconciliação para garantir que a mesma regra vale ao acrescentar documentos.
- Rodar os testes existentes, verificar o build e conferir a análise salva após a correção.

## Detalhes técnicos
- `src/lib/excel-parser.ts` e `src/lib/types.ts`: identificar se a coluna de ICMS existe no relatório; o indicador seguirá no `row_data`, sem migração de tabela.
- `src/lib/confronto-engine.ts`: centralizar a comparação de ICMS e usá-la em `runConfronto`, `reconcileMissing`, `reconcileExcel` e na atualização dos valores da planilha.
- `src/components/ResultsSection.tsx` e `src/lib/export-excel.ts`: apresentar/exportar a diferença de ICMS sem criar uma nova seção.
- Novos testes em `src/test/`, mantendo os testes atuais de IPI, CNPJ do cabeçalho e reconciliação.
