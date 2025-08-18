import { Updatable } from './updatable.abstract.js'

export class RunningDerivative extends Updatable<number> {
  protected prevItem = 0
  protected value = NaN

  constructor(protected readonly readInterval: number) {
    super()
  }

  protected override doUpdate(item: number): void {
    this.value = (item - this.prevItem) / this.readInterval
    this.prevItem = item
  }
}
