import { describe, expect, it } from 'vitest';
import { reconcileExcel, reconcileMissing, refreshPlanilhaValues, runConfronto } from '@/lib/confronto-engine';
import type { ConfrontoResult, ExcelNfeData, XmlNfeData } from '@/lib/types';

const CHAVE = '35261162934252000145550020024239081976813481';

const xml = (over: Partial<XmlNfeData> = {}): XmlNfeData => ({
  chNFe: CHAVE,
  nNF: '2423908',
  serie: '2',
  dhEmi: '2026-11-11T12:41:19-03:00',
  cnpjEmitente: '62934252000145',
  cnpjDest: '11696408001308',
  xNome: 'YAMAHA MOTOR DO BRASIL LTDA',
  vNF: 732.83,
  vBC: 709.76,
  vICMS: 28.39,
  vBCST: 0,
  vST: 0,
  vIPI: 23.07,
  vPIS: 15.67,
  vCOFINS: 73.59,
  vProd: 709.76,
  vEscriturado: 732.83,
  cancelada: false,
  ...over,
});

const linha = (over: Partial<ExcelNfeData> = {}): ExcelNfeData => ({
  nNF: '2423908',
  serie: '2',
  dataEntrada: '27/11/2026',
  dataDocumento: '11/11/2026',
  cnpjEmitente: '62934252000145',
  nomeEmitente: 'YAMAHA MOTOR DO BRASIL LTDA',
  chNFe: CHAVE,
  valorContabil: 732.83,
  vBC: 709.76,
  vICMS: 49.68,
  icmsInformado: true,
  vST: 0,
  rowIndex: 183,
  sheetName: 'RFS008',
  cfop: '2102',
  ...over,
});

const resultadoOk = (over: Partial<ConfrontoResult> = {}): ConfrontoResult => ({
  status: 'ok',
  nNF: '2423908',
  serie: '2',
  data: '11/11/2026',
  cnpjEmitente: '62934252000145',
  nomeEmitente: 'YAMAHA MOTOR DO BRASIL LTDA',
  valorPlanilha: 732.83,
  valorXml: 732.83,
  diferenca: 0,
  icmsPlanilha: 49.68,
  icmsXml: 28.39,
  diferencaIcms: null,
  chNFe: CHAVE,
  ...over,
});

describe('divergência de ICMS', () => {
  it('marca a NF 2423908 como divergente mesmo com o total igual', () => {
    const { results, summary } = runConfronto([linha()], [xml()]);
    expect(results).toHaveLength(1);
    expect(results[0]?.status).toBe('divergente');
    expect(results[0]?.diferenca).toBe(0);
    expect(results[0]?.icmsPlanilha).toBe(49.68);
    expect(results[0]?.icmsXml).toBe(28.39);
    expect(results[0]?.diferencaIcms).toBe(21.29);
    expect(summary.ok).toBe(0);
    expect(summary.divergentes).toBe(1);
  });

  it('mantém OK quando total e ICMS são iguais', () => {
    const { results } = runConfronto([linha({ vICMS: 28.39 })], [xml()]);
    expect(results[0]?.status).toBe('ok');
    expect(results[0]?.diferencaIcms).toBe(0);
  });

  it('não trata como zero uma planilha sem coluna de ICMS', () => {
    const { results } = runConfronto([linha({ vICMS: 0, icmsInformado: false })], [xml()]);
    expect(results[0]?.status).toBe('ok');
    expect(results[0]?.icmsPlanilha).toBeNull();
    expect(results[0]?.diferencaIcms).toBeNull();
  });

  it('revisita um OK salvo ao reconciliar com a base', () => {
    const antigo = resultadoOk({ icmsPlanilha: null, icmsXml: null });
    const linhaLegada = linha();
    delete linhaLegada.icmsInformado;
    const { results: atualizados } = refreshPlanilhaValues([antigo], [linhaLegada]);
    const { results } = reconcileMissing(atualizados, [xml()], undefined, { revisitOk: true });
    expect(results[0]?.status).toBe('divergente');
    expect(results[0]?.icmsPlanilha).toBe(49.68);
    expect(results[0]?.diferencaIcms).toBe(21.29);
  });

  it('detecta a diferença ao adicionar uma nova planilha', () => {
    const atual = resultadoOk({ icmsPlanilha: 28.39, diferencaIcms: 0 });
    const { results } = reconcileExcel([atual], [linha()]);
    expect(results[0]?.status).toBe('divergente');
    expect(results[0]?.diferencaIcms).toBe(21.29);
  });
});
