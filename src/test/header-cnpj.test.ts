import { describe, it, expect } from 'vitest';
import * as XLSX from 'xlsx';
import { extractHeaderCnpj } from '@/lib/excel-parser';

function wb(rows: unknown[][]) {
  const w = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(w, XLSX.utils.aoa_to_sheet(rows), 'S');
  return w;
}

describe('extractHeaderCnpj', () => {
  it('lê o CNPJ do cabeçalho RFS008', () => {
    const w = wb([[], [null, 'Firma:', 'YAMAHA MATRIZ'], [null, 'Inscr.', null, 'CNPJ:', null, '11.696.408/0001-66']]);
    expect(extractHeaderCnpj(w, 'S')).toBe('11696408000166');
  });
  it('retorna null sem CNPJ no cabeçalho', () => {
    expect(extractHeaderCnpj(wb([['NF', 123]]), 'S')).toBeNull();
  });
});
