class Solution {
    /**
     * @param {string[]} tokens
     * @return {number}
     */
    evalRPN(tokens) {
        const stack = [];
        function checkOp(op,i){
            const a= stack.pop()   // -1
            const b = stack.pop() // -2
            switch(op){
                case "+":
                    stack.push(b + a)
                    break;
                case "-":
                    stack.push(b - a)
                    break;
                case "*":
                    stack.push(b * a)
                    break;
                case "/":
                    !isNaN(Math.trunc(b / a)) ? stack.push(Math.trunc(b / a)) : stack.push(0)
                    break;

            }
        }
        for(let i=0;i<tokens.length;i++){
            if(!isNaN(Number(tokens[i]))){
                stack.push(Number(tokens[i]))
            }else{
                checkOp(tokens[i],i)
            }
        }

        return stack[0]
    }
}
