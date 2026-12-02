# Tema escuro para todos os colaboradores

## O que muda para o usuário
- Novo botão (ícone de sol/lua) no topo de todas as páginas, ao lado do botão "Sair".
- Cada colaborador escolhe entre tema claro e escuro; a escolha fica salva no navegador dele e vale em todas as páginas.
- O tema claro continua sendo o padrão; nada muda para quem não clicar.
- Tema escuro com a identidade Diretriz: fundo azul-escuro profundo (#10143D e tons próximos), textos claros e o vermelho #ED3237 como destaque.

## Detalhes técnicos
- `src/styles.css`: preencher o bloco `.dark` (hoje igual ao claro) com tokens escuros em oklch (background, card, popover, muted, border, input, secondary, sidebar).
- Novo `src/hooks/useTheme.tsx` + `src/components/ThemeToggle.tsx`: alterna a classe `dark` em `<html>` e grava em `localStorage` ("diretriz-theme").
- `__root.tsx`: pequeno script inline no head que aplica a classe antes da renderização (evita piscar branco); `suppressHydrationWarning` no `<html>`.
- Inserir `<ThemeToggle />` nos cabeçalhos de index, empresas, xmls, fechamentos e detalhe do fechamento, e na tela de login.
- Revisar as cores fixas (`bg-white`, `text-black`, `bg-[#...]`) em ResultsSection, UploadSection, ExcelBaseSection e rotas, trocando por tokens para que tabelas, badges de status e cards fiquem legíveis no escuro. Os textos brancos do cabeçalho (fundo já escuro) permanecem.
- Atualizar memória: tema claro padrão com opção de escuro.
