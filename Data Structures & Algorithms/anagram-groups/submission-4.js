class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs) {
        if (strs.length === 0) return [];
        if (strs.length === 1) return strs;

        const groups = new Map();

        strs.forEach((word => {
            let code = word.split("").sort().join("")
            if (!groups.has(code)) {
                groups.set(code, [])
            }
            groups.get(code).push(word)
        })) 

        return Array.from(groups.values())
    }
}
