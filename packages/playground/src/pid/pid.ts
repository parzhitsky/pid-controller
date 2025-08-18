import { Actuator } from './actuator.js'
import { Controller } from './controller.js'
import { IntegralWithDecay } from './integral-with-decay.js'
import { MockDataStream } from './mock-data-stream.js'
import { RunningDerivative } from './running-derivative.js'

const TARGET = 100
const dataStream = new MockDataStream({ drift: .05, noise: 1 })
  .update(TARGET * (1 + (Math.random() - 0.5)))

const readInterval = 50
const controller = new Controller(
  dataStream.start(readInterval),
  new Actuator(dataStream, 1),
  new IntegralWithDecay(.5, readInterval),
  new RunningDerivative(readInterval),
  {
    target: TARGET,
    errorTolerance: 1,
    kP: .1,
    kI: .2,
    kD: .3,
  },
)

setTimeout(() => dataStream.stop(), 10_000)

await controller.run()
