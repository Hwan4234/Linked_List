import { MyLinkedList } from "./MyLinkedList";

export class MyQueue<T> {
  private list = new MyLinkedList<T>();
  offer(x: T) { this.list.add(x); }
  poll(): T {
    if (this.list.isEmpty()) throw new Error("empty");
    return this.list.removeFirst();
  }
  peek(): T { return this.list.get(0); }
  size() { return this.list.size; }
  isEmpty() { return this.list.isEmpty(); }
}
