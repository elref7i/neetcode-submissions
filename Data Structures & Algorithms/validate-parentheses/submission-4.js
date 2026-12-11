class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isValid(s) {
        const stack = [];
        const pairs = { "(": ")", "{": "}", "[": "]" };

        if (s.length % 2 !== 0) return false;
        for(const ch of s){
            if(ch in pairs){
                stack.push(pairs[ch]);
            }else if(stack.pop() !== ch){
                return false;
            }
        }
        return stack.length === 0 ;
    }
}
