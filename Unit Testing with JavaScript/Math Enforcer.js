describe('Math Enforcer', () => {

    describe('addFive', () => {
        it('should return undefined for non-number input', () => {
            expect(mathEnforcer.addFive('test')).to.equal(undefined);
            expect(mathEnforcer.addFive([1])).to.equal(undefined);
            expect(mathEnforcer.addFive(true)).to.equal(undefined);
        });

        it('should return the correct result for positive numbers', () => {
            expect(mathEnforcer.addFive(10)).to.equal(15);
        });

        it('should return the correct result for negative numbers', () => {
            expect(mathEnforcer.addFive(-5)).to.equal(0);
        });

        it('should return the correct result for floating-point numbers', () => {
            expect(mathEnforcer.addFive(2.5)).to.be.closeTo(7.5, 0.01);
        });
    });

    describe('subtractTen', () => {
        it('should return undefined for non-number input', () => {
            expect(mathEnforcer.subtractTen('test')).to.equal(undefined);
            expect(mathEnforcer.subtractTen([1])).to.equal(undefined);
            expect(mathEnforcer.subtractTen(true)).to.equal(undefined);
        });

        it('should return the correct result for positive numbers', () => {
            expect(mathEnforcer.subtractTen(20)).to.equal(10);
        });

        it('should return the correct result for negative numbers', () => {
            expect(mathEnforcer.subtractTen(-5)).to.equal(-15);
        });

        it('should return the correct result for floating-point numbers', () => {
            expect(mathEnforcer.subtractTen(7.5)).to.be.closeTo(-2.5, 0.01);
        });
    });

    describe('sum', () => {
        it('should return undefined for non-number inputs', () => {
            expect(mathEnforcer.sum('a', 5)).to.equal(undefined);
            expect(mathEnforcer.sum(5, 'b')).to.equal(undefined);
            expect(mathEnforcer.sum('a', 'b')).to.equal(undefined);
            expect(mathEnforcer.sum([1], 2)).to.equal(undefined);
        });

        it('should return the correct result for two positive numbers', () => {
            expect(mathEnforcer.sum(5, 10)).to.equal(15);
        });

        it('should return the correct result for a positive and a negative number', () => {
            expect(mathEnforcer.sum(5, -3)).to.equal(2);
        });

        it('should return the correct result for two negative numbers', () => {
            expect(mathEnforcer.sum(-5, -3)).to.equal(-8);
        });

        it('should return the correct result for two floating-point numbers', () => {
            expect(mathEnforcer.sum(2.5, 3.5)).to.be.closeTo(6, 0.01);
        });
    });
});
