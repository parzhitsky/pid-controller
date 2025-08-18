export interface DataStream {
  start(): AsyncIterable<number>
  stop(): void
  update(delta: number): void
}
