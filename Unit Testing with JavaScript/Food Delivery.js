describe("Tests for foodDelivery object", function () {
    describe("getCategory()", function () {
      it("should return description for 'Vegan' category", function () {
        const result = foodDelivery.getCategory("Vegan");
        expect(result).to.equal("Dishes that contain no animal products.");
      });
  
      it("should return description for 'Vegetarian' category", function () {
        const result = foodDelivery.getCategory("Vegetarian");
        expect(result).to.equal("Dishes that contain no meat or fish.");
      });
  
      it("should return description for 'Gluten-Free' category", function () {
        const result = foodDelivery.getCategory("Gluten-Free");
        expect(result).to.equal("Dishes that contain no gluten.");
      });
  
      it("should return description for 'All' category", function () {
        const result = foodDelivery.getCategory("All");
        expect(result).to.equal("All available dishes.");
      });
  
      it("should throw error for invalid category", function () {
        expect(() => foodDelivery.getCategory("Non-Vegan")).to.throw(
          "Invalid Category!"
        );
      });
    });
  
    describe("addMenuItem()", function () {
      it("should return the correct message for valid menu items and price", function () {
        const menuItems = [
          { name: "Pizza", price: 8 },
          { name: "Burger", price: 4 },
          { name: "Salad", price: 5 },
        ];
        const result = foodDelivery.addMenuItem(menuItems, 5);
        expect(result).to.equal(
          "There are 2 available menu items matching your criteria!"
        );
      });
  
      it("should throw error for non-array menuItem parameter", function () {
        expect(() => foodDelivery.addMenuItem("Pizza", 5)).to.throw(
          "Invalid Information!"
        );
      });
  
      it("should throw error for non-number maxPrice parameter", function () {
        expect(() =>
          foodDelivery.addMenuItem([{ name: "Pizza", price: 8 }], "5")
        ).to.throw("Invalid Information!");
      });
  
      it("should throw error for empty menuItem array", function () {
        expect(() => foodDelivery.addMenuItem([], 5)).to.throw(
          "Invalid Information!"
        );
      });
  
      it("should throw error if maxPrice is less than 5", function () {
        expect(() =>
          foodDelivery.addMenuItem([{ name: "Pizza", price: 4 }], 4)
        ).to.throw("Invalid Information!");
      });
    });
  
    describe("calculateOrderCost()", function () {
      it("should calculate cost without discount for standard shipping and sauce addon", function () {
        const result = foodDelivery.calculateOrderCost(
          ["standard"],
          ["sauce"],
          false
        );
        expect(result).to.equal(
          "You spend $4.00 for shipping and addons!"
        );
      });
  
      it("should calculate cost with discount for express shipping and beverage addon", function () {
        const result = foodDelivery.calculateOrderCost(
          ["express"],
          ["beverage"],
          true
        );
        expect(result).to.equal(
          "You spend $6.90 for shipping and addons with a 15% discount!"
        );
      });
  
      it("should throw error for invalid shipping parameter (non-array)", function () {
        expect(() =>
          foodDelivery.calculateOrderCost("standard", ["sauce"], false)
        ).to.throw("Invalid Information!");
      });
  
      it("should throw error for invalid addons parameter (non-array)", function () {
        expect(() =>
          foodDelivery.calculateOrderCost(["standard"], "sauce", false)
        ).to.throw("Invalid Information!");
      });
  
      it("should throw error for invalid discount parameter (non-boolean)", function () {
        expect(() =>
          foodDelivery.calculateOrderCost(["standard"], ["sauce"], "false")
        ).to.throw("Invalid Information!");
      });
  
      it("should calculate total cost for multiple shipping options and multiple addons without discount", function () {
        const result = foodDelivery.calculateOrderCost(
          ["standard", "express"],
          ["sauce", "beverage"],
          false
        );
        expect(result).to.equal(
          "You spend $12.50 for shipping and addons!"
        );
      });
  
      it("should calculate total cost for multiple shipping options and multiple addons with discount", function () {
        const result = foodDelivery.calculateOrderCost(
          ["standard", "express"],
          ["sauce", "beverage"],
          true
        );
        expect(result).to.equal(
          "You spend $10.63 for shipping and addons with a 15% discount!"
        );
      });
  
      it("should handle empty addons correctly", function () {
        const result = foodDelivery.calculateOrderCost(
          ["standard"],
          [],
          false
        );
        expect(result).to.equal(
          "You spend $3.00 for shipping and addons!"
        );
      });
  
      it("should handle empty shipping and addons with no discount", function () {
        const result = foodDelivery.calculateOrderCost([], [], false);
        expect(result).to.equal(
          "You spend $0.00 for shipping and addons!"
        );
      });
    });
  });
  