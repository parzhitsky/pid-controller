import { DataStream } from './data-stream.type.js'

export class Actuator {
  private readonly capacityNeg = -this.capacity

  constructor(
    protected readonly dataStream: DataStream,
    protected readonly capacity = Infinity,
  ) { }

  apply(delta: number): void {
    const deltaClamped = Math.min(this.capacity, Math.max(this.capacityNeg, delta))

    this.dataStream.update(deltaClamped)
  }
}
