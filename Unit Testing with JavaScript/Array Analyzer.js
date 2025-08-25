describe('Array Analyzer', () => {

    describe('Valid input (array of numbers)', () => {
        it('should return correct min, max, and length for a valid array of numbers', () => {
            const result = analyzeArray([1, 2, 3, 4, 5]);
            expect(result).to.deep.equal({ min: 1, max: 5, length: 5 });
        });
    });

    describe('Empty array', () => {
        it('should return undefined for an empty array', () => {
            const result = analyzeArray([]);
            expect(result).to.equal(undefined);
        });
    });

    describe('Non-array input', () => {
        it('should return undefined for a non-array input', () => {
            expect(analyzeArray('not an array')).to.equal(undefined);
            expect(analyzeArray({})).to.equal(undefined);
            expect(analyzeArray(123)).to.equal(undefined);
        });
    });

    describe('Single-element array', () => {
        it('should return the same value for min and max in a single-element array', () => {
            const result = analyzeArray([42]);
            expect(result).to.deep.equal({ min: 42, max: 42, length: 1 });
        });
    });

    describe('Array with equal elements', () => {
        it('should return the same value for min and max when all elements are equal', () => {
            const result = analyzeArray([7, 7, 7, 7]);
            expect(result).to.deep.equal({ min: 7, max: 7, length: 4 });
        });
    });

    describe('Invalid element type in array', () => {
        it('should return undefined if the array contains non-number elements', () => {
            const result = analyzeArray([1, 2, '3', 4]);
            expect(result).to.equal(undefined);
        });
    });
});
