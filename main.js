import { HashMap } from "./hashMap.js";

const map = new HashMap();
console.log(map);

// hash checks: same key twice, different keys, a very long key
console.log(map.hash("apple"), map.hash("apple"));
console.log(map.hash("banana"), map.hash("carrot"));
const longKey = "a".repeat(10000);
console.log(map.hash(longKey), map.hash(longKey) < map.capacity);

// set, get, has checks
// k16, k27, k38 and k49 all hash to the same bucket (a collision)
const store = new HashMap();
store.set("apple", "red");
console.log(store.get("apple"), store.has("apple")); // red true
store.set("apple", "green");
console.log(store.get("apple")); // green (overwritten, not a second entry)
store.set("k16", 1);
store.set("k27", 2);
store.set("k38", 3);
console.log(store.get("k16"), store.get("k27"), store.get("k38")); // 1 2 3
console.log(store.has("k16"), store.has("k27"), store.has("k38")); // true true true
store.set("k27", 20);
console.log(store.get("k16"), store.get("k27"), store.get("k38")); // 1 20 3
console.log(store.get("missing"), store.has("missing")); // undefined false
console.log(store.get("k49"), store.has("k49")); // undefined false (same bucket, absent)
