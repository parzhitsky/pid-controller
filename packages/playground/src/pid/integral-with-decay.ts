import { Updatable } from './updatable.abstract.js'

export class IntegralWithDecay extends Updatable<number> {
  protected value = 0

  constructor(
    protected readonly decay: number,
    protected readonly readInterval: number,
  ) {
    super()
  }

  protected override doUpdate(item: number): void {
    this.value = this.value * this.decay + item * this.readInterval
  }
}
