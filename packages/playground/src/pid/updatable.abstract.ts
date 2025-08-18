export abstract class Updatable<Value> {
  protected abstract value: Value

  protected abstract doUpdate(item: Value): void

  update(item: Value): this {
    this.doUpdate(item)

    return this
  }

  read(): Value {
    return this.value
  }
}
