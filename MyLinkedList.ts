type Node<T> = {
  data: T;
  next: Node<T> | null;
};

export class MyLinkedList<T> implements Iterable<T> {
  private head: Node<T> | null = null;
  private tail: Node<T> | null = null;
  private _size = 0;

  get size(): number { return this._size; }
  isEmpty(): boolean { return this._size === 0; }

  add(data: T): void {
    const node: Node<T> = { data, next: null };
    if (!this.head) {
      this.head = this.tail = node;
    } else {
      this.tail!.next = node;
      this.tail = node;
    }
    this._size++;
  }

  get(index: number): T {
    this.checkIndex(index);
    return this.nodeAt(index)!.data;
  }

  delete(index: number): T {
    this.checkIndex(index);

    if (index === 0) {
      const val = this.head!.data;
      this.head = this.head!.next;
      if (!this.head) this.tail = null;
      this._size--;
      return val;
    }

    const prev = this.nodeAt(index - 1)!;
    const target = prev.next!;
    prev.next = target.next;
    if (target === this.tail) this.tail = prev;
    this._size--;
    return target.data;
  }

  addFirst(data: T): void {
    const node: Node<T> = { data, next: this.head };
    this.head = node;
    if (!this.tail) this.tail = node;
    this._size++;
  }

  removeFirst(): T {
    if (this.isEmpty()) throw new Error("empty");
    const val = this.head!.data;
    this.head = this.head!.next;
    if (!this.head) this.tail = null;
    this._size--;
    return val;
  }

  [Symbol.iterator](): Iterator<T> {
    let cur = this.head;
    return {
      next: (): IteratorResult<T> => {
        if (!cur) return { done: true, value: undefined as any };
        const v = cur.data;
        cur = cur.next;
        return { done: false, value: v };
      },
    };
  }

  private nodeAt(index: number): Node<T> | null {
    let cur = this.head;
    for (let i = 0; i < index; i++) cur = cur!.next;
    return cur;
  }
  private checkIndex(index: number) {
    if (index < 0 || index >= this._size)
      throw new RangeError(`index=${index}, size=${this._size}`);
  }
}
