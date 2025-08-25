describe("artGallery", function() {
    describe("addArtwork", function() {
      it("should add artwork successfully with valid inputs", function() {
        const result = artGallery.addArtwork("Starry Night", "30 x 40", "Van Gogh");
        expect(result).to.equal("Artwork added successfully: 'Starry Night' by Van Gogh with dimensions 30 x 40.");
      });
  
      it("should throw error for invalid title type", function() {
        expect(() => artGallery.addArtwork(123, "30 x 40", "Van Gogh")).to.throw("Invalid Information!");
      });
  
      it("should throw error for invalid artist type", function() {
        expect(() => artGallery.addArtwork("Mona Lisa", "30 x 40", 123)).to.throw("Invalid Information!");
      });
  
      it("should throw error for invalid dimensions format", function() {
        expect(() => artGallery.addArtwork("Mona Lisa", "30 40", "Picasso")).to.throw("Invalid Dimensions!");
      });
  
      it("should throw error for artist not allowed", function() {
        expect(() => artGallery.addArtwork("Mona Lisa", "30 x 40", "Da Vinci")).to.throw("This artist is not allowed in the gallery!");
      });
    });
  
    describe("calculateCosts", function() {
      it("should calculate costs with no sponsor", function() {
        const result = artGallery.calculateCosts(100, 50, false);
        expect(result).to.equal("Exhibition and insurance costs are 150$.");
      });
  
      it("should calculate costs with a sponsor and apply a discount", function() {
        const result = artGallery.calculateCosts(100, 50, true);
        expect(result).to.equal("Exhibition and insurance costs are 135$, reduced by 10% with the help of a donation from your sponsor.");
      });
  
      it("should throw error for invalid exhibitionCosts type", function() {
        expect(() => artGallery.calculateCosts("100", 50, true)).to.throw("Invalid Information!");
      });
  
      it("should throw error for invalid insuranceCosts type", function() {
        expect(() => artGallery.calculateCosts(100, "50", true)).to.throw("Invalid Information!");
      });
  
      it("should throw error for invalid sponsor type", function() {
        expect(() => artGallery.calculateCosts(100, 50, "true")).to.throw("Invalid Information!");
      });
  
      it("should throw error for negative exhibitionCosts", function() {
        expect(() => artGallery.calculateCosts(-100, 50, true)).to.throw("Invalid Information!");
      });
  
      it("should throw error for negative insuranceCosts", function() {
        expect(() => artGallery.calculateCosts(100, -50, true)).to.throw("Invalid Information!");
      });
    });
  
    describe("organizeExhibits", function() {
      it("should organize exhibits with valid inputs", function() {
        const result = artGallery.organizeExhibits(10, 2);
        expect(result).to.equal("You have 2 display spaces with 5 artworks in each space.");
      });
  
      it("should return message about more artworks if artworks per space is less than 5", function() {
        const result = artGallery.organizeExhibits(8, 2);
        expect(result).to.equal("There are only 4 artworks in each display space, you can add more artworks.");
      });
  
      it("should throw error for invalid artworksCount type", function() {
        expect(() => artGallery.organizeExhibits("10", 2)).to.throw("Invalid Information!");
      });
  
      it("should throw error for invalid displaySpacesCount type", function() {
        expect(() => artGallery.organizeExhibits(10, "2")).to.throw("Invalid Information!");
      });
  
      it("should throw error for negative artworksCount", function() {
        expect(() => artGallery.organizeExhibits(-10, 2)).to.throw("Invalid Information!");
      });
  
      it("should throw error for negative displaySpacesCount", function() {
        expect(() => artGallery.organizeExhibits(10, -2)).to.throw("Invalid Information!");
      });
    });
  });
  