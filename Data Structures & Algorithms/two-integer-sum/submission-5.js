class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums, target) {
        if (nums.length === 2) return [0,1]

        const frequency = new Map()

        for (let i=0; i<nums.length; i++) {
            let diff = target-nums[i]
            if (frequency.has(diff)) {
                return [frequency.get(diff), i]
            } else {
                frequency.set(nums[i], i)
            }
       }
    }
}
