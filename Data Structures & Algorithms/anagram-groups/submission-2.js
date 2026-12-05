class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs) {
        let mapped = new Map()
        for (let i=0; i<strs.length; i++) {
            let sorted = strs[i].split('').sort().join('');
            (mapped.has(sorted) ? mapped.get(sorted).push(strs[i]) : mapped.set(sorted,[strs[i]]))
        }
        
        let grouped = []
        mapped.forEach((entry) => {
            grouped.push(entry)
        })

        return grouped
    }
}
