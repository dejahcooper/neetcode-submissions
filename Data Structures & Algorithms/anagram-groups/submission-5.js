class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */

    // loop through every word, loop through every characted, ASCII map it (key), word(value), join with #
    groupAnagrams(strs) {
        const groups = new Map()

        for (let word of strs) {
            const count = new Array(26).fill(0)
            for (let char of word) {
                const code = char.charCodeAt() - 'a'.charCodeAt()
                count[code] ++
            }

            const key = count.join('#')

            if (!groups.has(key)) {
                groups.set(key, [])
            }
            groups.get(key).push(word)
        }
        return Array.from(groups.values())
    }
}
