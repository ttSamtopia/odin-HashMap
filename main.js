import { HashMap } from "./hashMap.js";

const map = new HashMap();
console.log(map);

// hash checks: same key twice, different keys, a very long key
console.log(map.hash("apple"), map.hash("apple"));
console.log(map.hash("banana"), map.hash("carrot"));
const longKey = "a".repeat(10000);
console.log(map.hash(longKey), map.hash(longKey) < map.capacity);
