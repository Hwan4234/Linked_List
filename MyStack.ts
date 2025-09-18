import { MyLinkedList } from "./MyLinkedList";

export class MyStack<T> {
  private list = new MyLinkedList<T>();
  push(x: T) { this.list.addFirst(x); }
  pop(): T {
    if (this.list.isEmpty()) throw new Error("empty");
    return this.list.removeFirst();
  }
  top(): T { return this.list.get(0); }
  size() { return this.list.size; }
  isEmpty() { return this.list.isEmpty(); }
}
