class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums, k) {
        const frequency = new Map()
        nums.sort()
        nums.forEach(val => {
           frequency.set(val, (frequency.get(val) ?? 0) + 1);
        })
        
        return [...frequency]
            .sort(([,countA], [,countB]) => countB - countA)
            .slice(0,k)
            .map(([num]) => num)


    }
}



