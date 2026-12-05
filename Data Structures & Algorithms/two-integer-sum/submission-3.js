class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums, target) {
        let mapped = {}
        for (let i=0; i<nums.length; i++) {
            if (mapped[(target - nums[i])] !== undefined) {
                return [mapped[(target - nums[i])], i]
            } else {
                mapped[nums[i]] = i
            }
            
        }
        
    }
}
