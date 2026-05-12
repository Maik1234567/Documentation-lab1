import * as fs from 'fs';
import parse from 'csv-parser';

export class CsvReader {
  async readBudgetData(filePath: string): Promise<Record<string, unknown>[]> {
    return new Promise((resolve, reject) => {
      const records: Record<string, unknown>[] = [];
      const stream = fs.createReadStream(filePath);
      stream.on('error', reject);

      stream
        .pipe(parse({ mapHeaders: ({ header }) => header.trim() }))
        .on('data', (row: Record<string, string>) => {
          records.push({
            bfy: row.bfy || '',
            ftyp: row.ftyp || '',
            fundtype: row.fundtype || '',
            department: row.department || '',
            rsrc: row.rsrc || '',
            revsource: row.revsource || '',
            budcurr: row.budcurr || '0',
            revbfy: row.revbfy || '0',
          });
        })
        .on('end', () => resolve(records))
        .on('error', reject);
    });
  }
}


