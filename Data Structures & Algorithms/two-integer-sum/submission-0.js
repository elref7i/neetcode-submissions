class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums, target) {
        const len = nums.length;
        const arrayIndex = [];
        for(let i =0 ; i< len ; i++){
            for(let j = i+1 ; j<len;j++){
                const numEqualTarget = nums[i]+nums[j]
                if(numEqualTarget === target){
                    arrayIndex.push(i,j)
                }
            }
        }
        return arrayIndex;
    }
}
