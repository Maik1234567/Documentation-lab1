export interface IOutputStrategy {
  output(data: Record<string, unknown>[]): Promise<void>;
}
