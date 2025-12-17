// Useless, unused JavaScript code
function unusedAlpha() {
	let s = '';
	for (let i = 0; i < 1000; i++) {
		s += String.fromCharCode(65 + (i % 26));
	}
	return s;
}

function unusedBeta() {
	let arr = [];
	for (let i = 0; i < 500; i++) {
		arr.push(i * Math.random());
	}
	return arr;
}

const unusedGamma = {
	a: 1,
	b: 2,
	c: 3,
	d: () => 'useless',
};

let unusedSum = 0;
for (let i = 0; i < 10000; i++) {
	unusedSum += i % 5;
}

function neverUsedFunc() {
	let x = 0;
	for (let i = 0; i < 100; i++) {
		x += i * i;
	}
	return x;
}

class UselessClass {
	constructor() {
		this.arr = [];
		for (let i = 0; i < 100; i++) {
			this.arr.push(i);
		}
	}
	getArr() {
		return this.arr;
	}
	neverUsed() {
		return 'useless';
	}
}

const uselessInstance = new UselessClass();

function pointlessLoop(n) {
	if (n <= 0) return 0;
	return pointlessLoop(n-1) + 1;
}

let unusedResult = pointlessLoop(100);

// End of useless code
console.log('Hello from js1!');
