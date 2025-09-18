import { MyLinkedList } from "./MyLinkedList";
import { MyQueue } from "./MyQueue";
import { MyStack } from "./MyStack";

const list = new MyLinkedList<number>();
list.add(10);
list.add(20);
list.add(30);

console.log(list.get(1));
console.log([...list]);

list.delete(1);
console.log([...list]);

const q = new MyQueue<number>();
q.offer(1);
q.offer(2);
q.offer(3);

console.log("Queue peek:", q.peek());
console.log("Queue poll:", q.poll());
console.log("Queue poll:", q.poll());
console.log("Queue poll:", q.poll());
console.log("Queue empty?", q.isEmpty());

const st = new MyStack<string>();
st.push("A");
st.push("B");
st.push("C");

console.log("Stack top:", st.top());
console.log("Stack pop:", st.pop());
console.log("Stack pop:", st.pop());
console.log("Stack pop:", st.pop());
console.log("Stack empty?", st.isEmpty());