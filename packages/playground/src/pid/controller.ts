import { Actuator } from './actuator.js'
import { Updatable } from './updatable.abstract.js'

const keyValueOk = '  '
const keyValueHi = '🔺'
const keyValueLo = '🔻'

type Key = typeof keyValueOk | typeof keyValueHi | typeof keyValueLo

type Stats = {
  [K in Key]: number
} & {
  total: number
}

interface ControllerCoefficients {
  readonly kP: number
  readonly kI: number
  readonly kD: number
}

interface ControllerParams extends ControllerCoefficients {
  readonly target: number
  readonly errorTolerance: number
  readonly keyHistoryLength?: number
}

export class Controller {
  constructor(
    protected readonly values: AsyncIterable<number>,
    protected readonly actuator: Actuator,
    protected readonly integral: Updatable<number>,
    protected readonly derivative: Updatable<number>,
    protected readonly params: ControllerParams,
  ) { }

  async run(): Promise<Readonly<Stats>> {
    const { target, errorTolerance, kP, kI, kD } = this.params

    const keyHistory: Key[] = []
    const keyHistoryLength = this.params.keyHistoryLength ?? 50
    const stats: Stats = {
      total: 0,
      [keyValueOk]: 0,
      [keyValueHi]: 0,
      [keyValueLo]: 0,
    }

    for await (const value of this.values) {
      const error = target - value
      const tolerable = Math.abs(error) < errorTolerance
      const key = tolerable ? keyValueOk : error < 0 ? keyValueHi : keyValueLo

      keyHistory.push(key)

      if (keyHistory.length > keyHistoryLength) {
        keyHistory.shift()
      }

      stats.total += 1
      stats[key] += 1

      console.clear()
      console.log(key, value.toFixed(4).padStart(8, '0'), keyHistory.join(''))
      console.table(stats)

      const p = kP * error
      const i = kI * this.integral.update(error).read()
      const d = kD * this.derivative.update(error).read()

      this.actuator.apply(p + i + d)
    }

    return stats
  }
}
