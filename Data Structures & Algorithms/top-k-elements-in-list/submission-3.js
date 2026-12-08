class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums, k) {
        const freq = new Map()

        for (const num of nums) {
            freq.set(num, (freq.get(num) || 0) + 1);
        }
        
        const groups = Array.from({length: nums.length + 1}, () => [])
        
        for (const [num, count] of freq) {
            groups[count].push(parseInt(num))
        }

        const res = [];

        for (let i=groups.length-1; i > 0; i--) {
            for (const num of groups[i]) {
                if (res.length < k) {
                res.push(num)
                }
            }   
        }
        return res
    }
}

