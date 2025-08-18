import { setTimeout as sleep } from 'timers/promises'
import { DataStream } from './data-stream.type.js'
import { Updatable } from './updatable.abstract.js'

export interface MockDataStreamParams {
  readonly drift?: number
  readonly noise?: number
}

export class MockDataStream extends Updatable<number> implements DataStream {
  protected readonly defaultReadInterval = 100
  protected readonly drift: number
  protected readonly noise: number
  protected value = 0
  protected stopped = false
  protected nextValueDelta = 0

  constructor({
    drift = 0,
    noise = 1,
  }: MockDataStreamParams = {}) {
    super()

    this.drift = drift
    this.noise = noise
  }

  protected validateReadInterval(readInterval: number): void {
    clearInterval(setInterval(Function.prototype, readInterval))
  }

  async *start(readInterval = this.defaultReadInterval): AsyncIterable<number> {
    this.validateReadInterval(readInterval)

    while (true) {
      if (this.stopped) {
        break
      }

      const noise = this.noise * (Math.random() - 0.5) * 2

      this.value += this.drift + this.nextValueDelta + noise
      this.nextValueDelta = 0

      yield this.value

      await sleep(readInterval)
    }
  }

  stop(): void {
    this.stopped = true
  }

  protected doUpdate(valueDelta: number): void {
    this.nextValueDelta += valueDelta
  }
}
