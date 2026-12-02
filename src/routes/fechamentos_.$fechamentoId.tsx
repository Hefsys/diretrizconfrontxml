import { createFileRoute, useNavigate, Link, ErrorComponent } from '@tanstack/react-router';
import { ThemeToggle } from "@/components/ThemeToggle";
import { useEffect, useState } from 'react';
import { toast } from 'sonner';
import { useAuth } from '@/hooks/useAuth';
import { supabase } from '@/integrations/supabase/client';
import { ResultsSection } from '@/components/ResultsSection';
import { atualizarFechamento } from '@/lib/fechamentos';
import { sanitizeLegacyResults } from '@/lib/confronto-engine';
import type { ConfrontoResult, ConfrontoSummary, FechamentoMensal } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { LogOut, ArrowLeft } from 'lucide-react';
import logoDiretriz from '@/assets/logo-diretriz-vertical.png';

export const Route = createFileRoute('/fechamentos_/$fechamentoId')({
  head: () => ({
    meta: [
      { title: 'Detalhe do Fechamento — Diretriz Contabilidade' },
      { name: 'description', content: 'Visualização detalhada de um fechamento mensal congelado.' },
    ],
  }),
  component: FechamentoDetailPage,
  errorComponent: ({ error }) => <ErrorComponent error={error} />,
  notFoundComponent: () => (
    <div className="min-h-screen flex flex-col items-center justify-center gap-4 bg-background">
      <h1 className="text-2xl font-semibold">Fechamento não encontrado</h1>
      <Link to="/fechamentos" className="text-diretriz-red hover:underline">Voltar para Fechamentos</Link>
    </div>
  ),
});

const MONTH_NAMES_PT = [
  'Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho',
  'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro',
];

function formatMonthLabel(key: string): string {
  const [year, month] = key.split('-');
  const idx = parseInt(month, 10) - 1;
  if (idx < 0 || idx > 11) return key;
  return `${MONTH_NAMES_PT[idx]} / ${year}`;
}

function FechamentoDetailPage() {
  const { fechamentoId } = Route.useParams();
  const { user, loading: authLoading, signOut } = useAuth();
  const navigate = useNavigate();
  const [fechamento, setFechamento] = useState<FechamentoMensal | null>(null);
  const [empresaNome, setEmpresaNome] = useState<string>('');
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [reloadKey, setReloadKey] = useState(0);
  const [canUpdateFechamento, setCanUpdateFechamento] = useState(false);
  const [pendingFix, setPendingFix] = useState<{ results: ConfrontoResult[]; summary: ConfrontoSummary; changed: number } | null>(null);
  const [savingFix, setSavingFix] = useState(false);

  useEffect(() => {
    if (!authLoading && !user) navigate({ to: '/auth' });
  }, [user, authLoading, navigate]);

  useEffect(() => {
    if (!user) return;
    let cancelled = false;
    setLoading(true);
    setNotFound(false);
    setLoadError(null);
    setCanUpdateFechamento(false);

    (async () => {
      const { data, error } = await supabase
        .from('fechamentos_mensais')
        .select('*')
        .eq('id', fechamentoId)
        .maybeSingle();
      if (cancelled) return;
      if (error) {
        setLoadError(error.message);
        setLoading(false);
        return;
      }
      if (!data) {
        setNotFound(true);
        setLoading(false);
        return;
      }
      const f = data as unknown as FechamentoMensal;
      const sane = sanitizeLegacyResults(f.resultados);
      if (sane.changed > 0) {
        setFechamento({ ...f, resultados: sane.results, resumo: sane.summary });
        setPendingFix(sane);
      } else {
        setFechamento(f);
      }
      setCanUpdateFechamento(true);
      setLoading(false);

      // Nome da empresa carrega em paralelo, sem bloquear a tela
      const { data: emp } = await supabase
        .from('empresas')
        .select('razao_social')
        .eq('id', f.empresa_id)
        .maybeSingle();
      if (!cancelled && emp) setEmpresaNome(emp.razao_social);
    })();

    return () => { cancelled = true; };
  }, [user, fechamentoId, reloadKey]);

  if (authLoading || !user || loading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-3 bg-background">
        <span className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
        <p className="text-sm text-muted-foreground">Carregando análise…</p>
      </div>
    );
  }

  if (loadError) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4 bg-background p-6 text-center">
        <h1 className="text-xl font-semibold">Não foi possível carregar a análise</h1>
        <p className="max-w-md text-sm text-muted-foreground">{loadError}</p>
        <div className="flex gap-2">
          <Button onClick={() => setReloadKey((k) => k + 1)}>Tentar novamente</Button>
          <Button variant="outline" onClick={() => navigate({ to: '/fechamentos' })}>Voltar</Button>
        </div>
      </div>
    );
  }

  if (notFound || !fechamento) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4 bg-background">
        <h1 className="text-2xl font-semibold">Fechamento não encontrado</h1>
        <Link to="/fechamentos" className="text-diretriz-red hover:underline">Voltar para Fechamentos</Link>
      </div>
    );
  }


  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-sidebar backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto flex items-center justify-between h-20 px-4">
          <div className="flex items-center gap-6">
            <img src={logoDiretriz} alt="Diretriz Contabilidade" className="h-16" />
            <nav className="flex items-center gap-4 text-sm">
              <Link to="/" className="text-white/70 hover:text-white transition-colors">Confronto</Link>
              <Link to="/empresas" className="text-white/70 hover:text-white transition-colors">Empresas</Link>
              <Link to="/xmls" className="text-white/70 hover:text-white transition-colors">XMLs</Link>
              <Link to="/fechamentos" className="text-white font-medium">Fechamentos</Link>
            </nav>
          </div>
          <div className="flex items-center gap-3">
          <ThemeToggle />
            <span className="text-xs text-white/70 hidden sm:inline">{user.email}</span>
            <Button variant="ghost" size="icon" className="h-8 w-8 text-white/70 hover:text-white hover:bg-white/10" onClick={() => signOut()} title="Sair">
              <LogOut className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </header>

      <main className="p-6 space-y-4">
        <div className="mx-auto max-w-7xl">
          <Link
            to="/fechamentos"
            className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-diretriz-dark transition-colors"
          >
            <ArrowLeft className="h-4 w-4" /> Voltar para Fechamentos
          </Link>
          {fechamento.titulo && (
            <h1 className="mt-1 text-2xl font-semibold text-diretriz-dark">{fechamento.titulo}</h1>
          )}
          <div className="mt-2 text-sm text-muted-foreground">
            <span className="font-medium text-diretriz-dark">{empresaNome || '—'}</span>
            {' · '}
            <span>Competência {formatMonthLabel(fechamento.competencia)}</span>
            {' · '}
            <span>Salvo em {new Date(fechamento.fechado_em).toLocaleString('pt-BR')}</span>
          </div>
        </div>

        {pendingFix && pendingFix.changed > 0 && (
          <div className="mx-auto max-w-7xl rounded-md border border-amber-300 dark:border-amber-800 bg-amber-50 dark:bg-amber-950/60 p-3 text-sm text-amber-900 dark:text-amber-200 flex items-center justify-between gap-3">
            <span>
              {pendingFix.changed} linha(s) reclassificada(s) automaticamente como <strong>OK</strong> (CPF de pessoa física ou CT-e/Frete). As alterações estão sendo exibidas, mas ainda não foram salvas no banco.
            </span>
            <Button
              size="sm"
              disabled={savingFix}
              onClick={async () => {
                setSavingFix(true);
                const res = await atualizarFechamento({
                  id: fechamento.id,
                  resumo: pendingFix.summary,
                  resultados: pendingFix.results,
                });
                setSavingFix(false);
                if (!res.ok) {
                  toast.error('Falha ao salvar correções', { description: res.error });
                  return;
                }
                setPendingFix(null);
                toast.success('Correções salvas');
              }}
            >
              {savingFix ? 'Salvando…' : 'Salvar correções'}
            </Button>
          </div>
        )}

        <ResultsSection
          results={fechamento.resultados}
          summary={fechamento.resumo}
          empresaId={fechamento.empresa_id}
          readOnly
          resetLabel="Voltar"
          onReset={() => navigate({ to: '/fechamentos' })}
          onUpdate={
            canUpdateFechamento
              ? async (newResults: ConfrontoResult[], newSummary: ConfrontoSummary) => {
                  const res = await atualizarFechamento({
                    id: fechamento.id,
                    resumo: newSummary,
                    resultados: newResults,
                  });
                  if (!res.ok) {
                    toast.error('Falha ao atualizar análise', { description: res.error });
                    return;
                  }
                  setFechamento({ ...fechamento, resultados: newResults, resumo: newSummary });
                  toast.success('Análise atualizada');
                }
              : undefined
          }
        />
      </main>
    </div>
  );
}
