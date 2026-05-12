import { IOutputStrategy } from '../interfaces/output-strategy.interface';

export class ConsoleStrategy implements IOutputStrategy {
  async output(data: Record<string, unknown>[]): Promise<void> {
    console.log('\n💰 === Budget Data Output (Console) ===\n');
    for (const row of data) {
      console.log(
        `[Budget] BFY: ${row.bfy} | Fund: ${row.ftyp} (${row.fundtype}) | Dept: ${row.department} | Source: ${row.revsource} | Budget: $${row.budcurr} | Revenue: $${row.revbfy}`,
      );
    }
    console.log(
      `\n✅ Processed ${data.length} budget records via Console Strategy\n`,
    );
  }
}
