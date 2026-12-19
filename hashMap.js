export class HashMap {
	constructor() {
		this.loadFactor = 0.75;
		this.capacity = 16;
		this.buckets = new Array(this.capacity);
		this.size = 0;
	}

	hash(key) {
		let hashCode = 0;
		for (let i = 0; i < key.length; i++) {
			hashCode = (31 * hashCode + key.charCodeAt(i)) % this.capacity;
		}
		return hashCode;
	}

	checkIndex(index) {
		if (index < 0 || index >= this.buckets.length) {
			throw new Error("Trying to access index out of bounds");
		}
	}

	set(key, value) {
		const index = this.hash(key);
		this.checkIndex(index);
		const newNode = { key, value, nextNode: null };

		if (this.buckets[index] === undefined) {
			this.buckets[index] = newNode;
			this.size++;
		} else {
			let currentNode = this.buckets[index];
			while (currentNode.nextNode !== null && currentNode.key !== key) {
				currentNode = currentNode.nextNode;
			}
			if (currentNode.key === key) {
				currentNode.value = newNode.value;
			} else {
				currentNode.nextNode = newNode;
				this.size++;
			}
		}

		if (this.size > this.capacity * this.loadFactor) {
			this.grow();
		}
	}

	grow() {
		this.capacity = this.capacity * 2;
		const oldBuckets = this.buckets;
		this.clear();

		for (const bucket of oldBuckets) {
			if (bucket === undefined) {
				continue;
			} else {
				let currentNode = bucket;
				while (currentNode !== null) {
					this.set(currentNode.key, currentNode.value);
					currentNode = currentNode.nextNode;
				}
			}
		}
	}

	length() {
		return this.size;
	}

	clear() {
		this.buckets = new Array(this.capacity);
		this.size = 0;
	}

	get(key) {
		const index = this.hash(key);
		this.checkIndex(index);

		if (this.buckets[index] === undefined) {
			return undefined;
		} else {
			let currentNode = this.buckets[index];
			while (currentNode.nextNode !== null && currentNode.key !== key) {
				currentNode = currentNode.nextNode;
			}
			if (currentNode.key === key) {
				return currentNode.value;
			} else {
				return undefined;
			}
		}
	}

	has(key) {
		const index = this.hash(key);
		this.checkIndex(index);

		if (this.buckets[index] === undefined) {
			return false;
		} else {
			let currentNode = this.buckets[index];
			while (currentNode.nextNode !== null && currentNode.key !== key) {
				currentNode = currentNode.nextNode;
			}
			if (currentNode.key === key) {
				return true;
			} else {
				return false;
			}
		}
	}

	remove(key) {
		const index = this.hash(key);
		this.checkIndex(index);

		if (this.buckets[index] === undefined) {
			return false;
		} else {
			let currentNode = this.buckets[index];
			let previousNode = null;
			while (currentNode.nextNode !== null && currentNode.key !== key) {
				previousNode = currentNode;
				currentNode = currentNode.nextNode;
			}
			if (currentNode.key === key) {
				if (previousNode === null) {
					this.buckets[index] = currentNode.nextNode === null ? undefined : currentNode.nextNode;
				} else {
					previousNode.nextNode = currentNode.nextNode;
				}
				this.size--;
				return true;
			} else {
				return false;
			}
		}
	}

	keys() {
		const result = [];
		for (const bucket of this.buckets) {
			if (bucket === undefined) {
				continue;
			} else {
				let currentNode = bucket;
				while (currentNode !== null) {
					result.push(currentNode.key);
					currentNode = currentNode.nextNode;
				}
			}
		}
		return result;
	}

	values() {
		const result = [];
		for (const bucket of this.buckets) {
			if (bucket === undefined) {
				continue;
			} else {
				let currentNode = bucket;
				while (currentNode !== null) {
					result.push(currentNode.value);
					currentNode = currentNode.nextNode;
				}
			}
		}
		return result;
	}

	entries() {
		const result = [];
		for (const bucket of this.buckets) {
			if (bucket === undefined) {
				continue;
			} else {
				let currentNode = bucket;
				while (currentNode !== null) {
					result.push([currentNode.key, currentNode.value]);
					currentNode = currentNode.nextNode;
				}
			}
		}
		return result;
	}
}
