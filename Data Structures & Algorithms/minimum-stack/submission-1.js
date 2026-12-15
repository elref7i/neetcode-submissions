
class MinStack {
    constructor() {
        this.stack = [];
    }

    push(val) {
        const currentMin = this.stack.length === 0
            ? val
            : Math.min(val, this.getMin());

        this.stack.push([val, currentMin]);
    }

    pop() {
        this.stack.pop();
    }

    top() {
        return this.stack[this.stack.length - 1][0];
    }

    getMin() {
        return this.stack[this.stack.length - 1][1];
    }
}
