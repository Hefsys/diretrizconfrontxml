import { describe, it, expect } from 'vitest';
import { reconcileMissing } from '@/lib/confronto-engine';
import type { ConfrontoResult, XmlNfeData } from '@/lib/types';

const ausente = (over: Partial<ConfrontoResult> = {}): ConfrontoResult => ({
  status: 'ausente_xml', nNF: '501528', serie: '0', data: '25/06/2026',
  cnpjEmitente: '22029168000162', nomeEmitente: 'Cliente', valorPlanilha: 54.85,
  valorXml: null, diferenca: null, chNFe: '', ...over,
} as ConfrontoResult);
const xml = (over: Partial<XmlNfeData> = {}): XmlNfeData => ({
  chNFe: '2'.repeat(44), nNF: '501528', serie: '0', dhEmi: '2026-06-25T15:50:00-03:00',
  cnpjEmitente: '11811189000119', cnpjDest: undefined, xNome: 'Disnove', vNF: 54.85,
  vIPI: 0, cancelada: false, ...over,
} as XmlNfeData);

describe('reconciliação de ausentes', () => {
  it('casa nota emitida pela empresa sem destinatário gravado (nº + série + valor)', () => {
    const { results, summary } = reconcileMissing([ausente()], [xml()]);
    expect(results).toHaveLength(1);
    expect(results[0].status).toBe('ok');
    expect(summary.ausentes).toBe(0);
  });
  it('não casa documento de outro emitente com valor diferente', () => {
    const { results } = reconcileMissing([ausente()], [xml({ vNF: 30169.37 })]);
    expect(results.find((r) => r.valorPlanilha != null)?.status).toBe('ausente_xml');
  });
  it('não casa quando o destinatário gravado é outro CNPJ', () => {
    const { results } = reconcileMissing([ausente()], [xml({ cnpjDest: '99999999000199' })]);
    expect(results.find((r) => r.valorPlanilha != null)?.status).toBe('ausente_xml');
  });
});
