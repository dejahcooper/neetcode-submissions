class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */        //  so im creating a new array for ecery word, using the frequency aws the key and the the actual   word      pushed into the vlaues array. and then im returning all the values which would already be grouped together
    groupAnagrams(strs) {
        const frequency = new Map()

        for (let word of strs) {
            const count = new Array(26).fill(0)
            for (let char of word){

                let code = char.charCodeAt() - 'a'.charCodeAt()
                count[code] ++
            }
            let key = count.join('#')
            if (!frequency.has(key)) {
                frequency.set(key,[])
            }
            frequency.get(key).push(word)
        }
        return Array.from(frequency.values())
    }
}
