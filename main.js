import { HashMap } from "./hashMap.js";
import { HashSet } from "./hashSet.js";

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

// length and clear checks
console.log(store.length()); // 4 (apple, k16, k27, k38; overwrites did not count)
store.clear();
console.log(store.length(), store.get("apple"), store.has("k16")); // 0 undefined false
console.log(new HashMap().length()); // 0 (empty map)

// remove checks on one chain (k16, k27, k38, k49 share a bucket)
const chain = new HashMap();
chain.set("k16", 1);
chain.set("k27", 2);
chain.set("k38", 3);
chain.set("k49", 4);
console.log(chain.remove("k49"), chain.length(), chain.has("k49")); // true 3 false (tail)
console.log(chain.remove("k27"), chain.length(), chain.get("k38")); // true 2 3 (middle)
console.log(chain.remove("k16"), chain.length(), chain.get("k38")); // true 1 3 (head, one left)
console.log(chain.remove("k38"), chain.length(), chain.has("k38")); // true 0 false (only entry)
console.log(chain.remove("k38"), chain.length()); // false 0 (second remove)
console.log(chain.remove("missing"), chain.length()); // false 0 (missing key)
chain.set("k16", 5);
console.log(chain.get("k16"), chain.length()); // 5 1 (bucket usable again)

// keys, values, entries checks
const empty = new HashMap();
console.log(empty.keys(), empty.values(), empty.entries()); // [] [] []
const small = new HashMap();
small.set("apple", "red");
small.set("banana", "yellow");
small.set("carrot", "orange");
console.log(small.keys().length, small.values().length, small.entries().length); // 3 3 3 (order may differ)
console.log(JSON.stringify(small.entries())); // three [key, value] pairs, e.g. ["apple","red"]
const crowd = new HashMap();
crowd.set("k16", 1);
crowd.set("k27", 2);
crowd.set("k38", 3);
crowd.set("k49", 4);
console.log(crowd.keys(), crowd.values()); // [ 'k16', 'k27', 'k38', 'k49' ] [ 1, 2, 3, 4 ] (one bucket, chain order)
console.log(JSON.stringify(crowd.entries())); // [["k16",1],["k27",2],["k38",3],["k49",4]]
crowd.remove("k27");
crowd.set("k49", 40);
console.log(crowd.keys(), crowd.values()); // [ 'k16', 'k38', 'k49' ] [ 1, 3, 40 ] (removed gone, overwrite shown)
console.log(crowd.keys().length === crowd.length()); // true

// full test: fill to the load factor, overwrite, grow, overwrite, then every method
const test = new HashMap();
test.set("apple", "red");
test.set("banana", "yellow");
test.set("carrot", "orange");
test.set("dog", "brown");
test.set("elephant", "gray");
test.set("frog", "green");
test.set("grape", "purple");
test.set("hat", "black");
test.set("ice cream", "white");
test.set("jacket", "blue");
test.set("kite", "pink");
test.set("lion", "golden");
console.log(test.length(), test.capacity, test.length() / test.capacity); // 12 16 0.75
test.set("apple", "pink");
test.set("dog", "white");
test.set("lion", "silver");
console.log(test.length(), test.capacity); // 12 16 (overwrites only)
console.log(test.get("apple"), test.get("dog"), test.get("lion")); // pink white silver
test.set("moon", "silver");
console.log(test.length(), test.capacity, test.length() / test.capacity); // 13 32 0.40625
test.set("banana", "green");
test.set("frog", "red");
test.set("moon", "gold");
console.log(test.length(), test.capacity); // 13 32 (overwrites only)
console.log(test.get("banana"), test.get("frog"), test.get("moon")); // green red gold
console.log(test.get("apple"), test.get("ice cream"), test.get("missing")); // pink white undefined
console.log(test.has("kite"), test.has("missing")); // true false
console.log(test.remove("kite"), test.has("kite"), test.length()); // true false 12
console.log(test.remove("kite"), test.length()); // false 12
console.log(test.keys().length, test.values().length, test.entries().length); // 12 12 12
console.log(JSON.stringify(test.entries())); // 12 [key, value] pairs
test.clear();
console.log(test.length(), test.keys(), test.get("apple")); // 0 [] undefined

// HashSet: same key twice keeps one, missing remove is harmless, growth keeps every key
const set = new HashSet();
set.set("apple");
set.set("apple");
console.log(set.length(), set.has("apple"), set.has("pear")); // 1 true false
console.log(set.remove("pear"), set.length()); // false 1
set.set("k16");
set.set("k27");
set.set("k38");
set.set("k49");
console.log(set.length(), set.remove("k27"), set.has("k27"), set.has("k38")); // 5 true false true
for (let i = 0; i < 12; i++) {
	set.set("key" + i);
}
console.log(set.length(), set.capacity, set.keys().length); // 16 32 16
console.log(set.has("apple"), set.has("k49"), set.has("key11")); // true true true
set.clear();
console.log(set.length(), set.keys(), set.has("apple")); // 0 [] false
