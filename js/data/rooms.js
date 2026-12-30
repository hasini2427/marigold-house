// rooms.js
// The rooms, in the order in which they are repaired. "area" is the piece of the grid that a room covers. Every task costs stars and gives three styles to choose from.
//   draw   a function from art/furniture.js, or "walls" / "floor" (art/scene.js)
//   x, y   where it stands on the grid of the house (see art/iso.js)
//   z      how high its middle is, for things on a wall or up in the air
//   styles [name, colour set]. Walls and floors also have a pattern.

import * as furniture from "../art/furniture.js";
import * as more from "../art/more-furniture.js";

const wall = { label: "Paint the walls", draw: "walls" };

export const ROOMS = {
  living: {
    area: { x: 0, y: 9, w: 11, d: 8 },
    name: "Living Room",
    hello: "Welcome to Marigold House! It has been empty for years. Will you help me fix it?",
    done: "Look at this room! I could nap here all day. Shall we do the kitchen next?",
    tasks: [
      { id: "floor", label: "Lay a new floor", draw: "floor", stars: 1, styles: [["Oak boards", "oak", "boards"], ["Dark boards", "walnut", "boards"], ["Honey blocks", "honey", "checks"]], says: "No more squeaky boards. Try it with socks!" },
      { id: "walls", ...wall, stars: 1, styles: [["Sunny stripes", "cream", "stripes"], ["Mint dots", "mint", "dots"], ["Rose flowers", "rose", "flowers"]], says: "So much brighter already!" },
      { id: "window", label: "Fix the window", draw: furniture.windowRight, x: 0, y: 14.2, z: 1.6, stars: 1, styles: [["Coral", "coral"], ["Sky", "sky"], ["Leaf", "leaf"]], says: "Sunshine! My favourite place to sit." },
      { id: "fireplace", label: "Light the fireplace", draw: furniture.fireplace, x: 4.6, y: 9.5, stars: 1, styles: [["Brick", "brick"], ["Stone", "stone"], ["White", "white"]], says: "Warm paws at last." },
      { id: "rug", label: "Roll out a rug", draw: furniture.teaRug, x: 5.2, y: 13.6, stars: 1, styles: [["Coral", "coral"], ["Navy", "navy"], ["Mint", "mint"]], says: "Soft! I promise not to scratch it. Much." },
      { id: "sofa", label: "Bring in a sofa", draw: furniture.sofa, x: 1.2, y: 13.6, stars: 1, styles: [["Sky", "sky"], ["Honey", "honey"], ["Rose", "rose"]], says: "Room for two. You and me." },
      { id: "lamp", label: "Add a lamp", draw: furniture.lamp, x: 0.9, y: 16.2, stars: 1, styles: [["Honey", "honey"], ["Lilac", "lilac"], ["Leaf", "leaf"]], says: "Now we can read at night." },
      { id: "plant", label: "Find a plant", draw: furniture.plant, x: 9.9, y: 10.1, stars: 1, styles: [["Coral pot", "coral"], ["Navy pot", "navy"], ["White pot", "white"]], says: "I will water it every day. Or most days." },
    ],
  },
  kitchen: {
    area: { x: 0, y: 0, w: 9, d: 8 },
    name: "Kitchen",
    hello: "This is the kitchen. I once found a biscuit here that was older than me.",
    done: "It smells like cake in here! Now, the bedroom.",
    tasks: [
      { id: "floor", label: "Lay new tiles", draw: "floor", stars: 1, styles: [["Cream tiles", "cream", "checks"], ["Sky tiles", "sky", "checks"], ["Oak boards", "oak", "boards"]], says: "Slippery! Wheee!" },
      { id: "walls", ...wall, stars: 1, styles: [["Mint stripes", "mint", "stripes"], ["Honey dots", "honey", "dots"], ["Sky flowers", "sky", "flowers"]], says: "Fresh as a mint leaf." },
      { id: "window", label: "Fix the window", draw: furniture.windowLeft, x: 5.3, y: 0, z: 1.6, stars: 1, styles: [["Honey", "honey"], ["Rose", "rose"], ["Mint", "mint"]], says: "I can see the birds from here." },
      { id: "counter", label: "Build the counter", draw: furniture.counter, x: 4.9, y: 0.6, stars: 1, styles: [["Sky", "sky"], ["Leaf", "leaf"], ["Cream", "cream"]], says: "Plenty of room to help you cook." },
      { id: "cooker", label: "Set up the cooker", draw: furniture.cooker, x: 0.6, y: 4, stars: 1, styles: [["Coral", "coral"], ["Navy", "navy"], ["Mint", "mint"]], says: "Soup for lunch!" },
      { id: "fridge", label: "Bring in a fridge", draw: furniture.fridge, x: 1.1, y: 0.75, stars: 1, styles: [["Mint", "mint"], ["Rose", "rose"], ["Honey", "honey"]], says: "I checked it for fish. Twice." },
      { id: "pendants", label: "Hang the lights", draw: furniture.pendants, x: 5.4, y: 4.6, z: 2.8, stars: 1, styles: [["Coral", "coral"], ["Lilac", "lilac"], ["Leaf", "leaf"]], says: "Shiny. Very shiny." },
      { id: "table", label: "Set the table", draw: furniture.diningTable, x: 5.4, y: 4.6, stars: 1, styles: [["Rose", "rose"], ["Sky", "sky"], ["Leaf", "leaf"]], says: "Tea is ready. Mind the hot pot!" },
    ],
  },
  bedroom: {
    area: { x: 10, y: 0, w: 9, d: 8 },
    name: "Bedroom",
    hello: "The bedroom. The most important room, if you ask a cat.",
    done: "Sweet dreams are ready. Next, the garden!",
    tasks: [
      { id: "floor", label: "Lay a new floor", draw: "floor", stars: 1, styles: [["Honey boards", "honey", "boards"], ["Lilac blocks", "lilac", "checks"], ["Oak boards", "oak", "boards"]], says: "Quiet floors for quiet nights." },
      { id: "walls", ...wall, stars: 1, styles: [["Lilac flowers", "lilac", "flowers"], ["Sky stripes", "sky", "stripes"], ["Rose dots", "rose", "dots"]], says: "Like sleeping in a cloud." },
      { id: "window", label: "Fix the window", draw: furniture.windowLeft, x: 12.2, y: 0, z: 1.6, stars: 1, styles: [["Rose", "rose"], ["Navy", "navy"], ["Honey", "honey"]], says: "Good morning, sun!" },
      { id: "pictures", label: "Hang the pictures", draw: furniture.pictures, x: 16, y: 0, z: 2.1, stars: 1, styles: [["Coral", "coral"], ["Mint", "mint"], ["Lilac", "lilac"]], says: "That one is me. I look very noble." },
      { id: "wardrobe", label: "Restore the wardrobe", draw: furniture.wardrobe, x: 10.7, y: 4.6, stars: 2, styles: [["Mint", "mint"], ["Cream", "cream"], ["Navy", "navy"]], says: "I live in there now. Knock first." },
      { id: "rug", label: "Roll out a rug", draw: furniture.bedroomRug, x: 14.6, y: 5.4, stars: 1, styles: [["Honey", "honey"], ["Rose", "rose"], ["Sky", "sky"]], says: "No more cold paws." },
      { id: "bed", label: "Make the bed", draw: furniture.bed, x: 16, y: 2.3, stars: 2, styles: [["Sky", "sky"], ["Coral", "coral"], ["Lilac", "lilac"]], says: "I get the left side. And the right side." },
      { id: "nightstand", label: "Add a nightstand", draw: furniture.nightstand, x: 13.6, y: 0.6, stars: 2, styles: [["Cream", "cream"], ["Rose", "rose"], ["Mint", "mint"]], says: "One more chapter, then sleep." },
    ],
  },
  garden: {
    area: { x: 11, y: 9, w: 9, d: 9 },
    name: "Garden",
    hello: "And this is the garden. Somewhere under there is a path.",
    done: "A garden with a party in it! But look, there are more rooms at the back. I smell old books.",
    tasks: [
      { id: "path", label: "Lay the path", draw: furniture.path, x: 15.4, y: 13.2, stars: 1, styles: [["Stone", "stone"], ["Honey", "honey"], ["Brick", "brick"]], says: "Hop, hop, hop!" },
      { id: "fence", label: "Mend the fence", draw: furniture.fence, x: 14.6, y: 12.6, stars: 1, styles: [["White", "white"], ["Oak", "oak"], ["Mint", "mint"]], says: "Good for walking on." },
      { id: "tree", label: "Save the old tree", draw: furniture.tree, x: 20.9, y: 14.6, stars: 1, styles: [["Apple", "leaf"], ["Blossom", "rose"], ["Autumn", "honey"]], says: "I can climb up. Down is harder." },
      { id: "flowers", label: "Plant flowers", draw: furniture.flowers, x: 5.6, y: 18.3, stars: 1, styles: [["Marigolds", "honey"], ["Roses", "rose"], ["Bluebells", "lilac"]], says: "The house has its marigolds back!" },
      { id: "bench", label: "Repair the bench", draw: furniture.bench, x: 15.4, y: 9.8, stars: 2, styles: [["Sky", "sky"], ["Oak", "oak"], ["Coral", "coral"]], says: "Let us sit for a while." },
      { id: "fountain", label: "Fix the fountain", draw: furniture.fountain, x: 15.4, y: 13.2, stars: 2, styles: [["Stone", "stone"], ["Cream", "cream"], ["Sky", "sky"]], says: "It works! Oh. I am wet." },
      { id: "lights", label: "Hang the lights", draw: furniture.lights, x: 15.4, y: 13.2, z: 2.6, stars: 2, styles: [["Sunset", "honey"], ["Berry", "rose"], ["Ocean", "sky"]], says: "Tonight we have a party." },
    ],
  },
  library: {
    area: { x: 0, y: -9, w: 9, d: 8 },
    name: "Library",
    hello: "The library! The books fell asleep here. Shh.",
    done: "So many stories. I will nap on all of them. Now, the bathroom.",
    tasks: [
      { id: "floor", label: "Lay a new floor", draw: "floor", stars: 2, styles: [["Dark boards", "walnut", "boards"], ["Oak boards", "oak", "boards"], ["Cream tiles", "cream", "checks"]], says: "It only creaks on Mondays now." },
      { id: "walls", ...wall, stars: 2, styles: [["Leaf stripes", "leaf", "stripes"], ["Coral flowers", "coral", "flowers"], ["Navy dots", "navy", "dots"]], says: "Very clever walls. I feel smarter." },
      { id: "window", label: "Fix the window", draw: furniture.windowRight, x: 0, y: -4.6, z: 1.6, stars: 2, styles: [["Honey", "honey"], ["Leaf", "leaf"], ["Coral", "coral"]], says: "Good light for reading. And for napping." },
      { id: "bookcase", label: "Fill the bookcase", draw: more.bookcase, x: 4, y: -8.5, stars: 3, styles: [["Oak", "oak"], ["Walnut", "walnut"], ["Mint", "mint"]], says: "I put the cat books at the bottom." },
      { id: "rug", label: "Roll out a rug", draw: furniture.rug, x: 5, y: -4.4, stars: 2, styles: [["Rose", "rose"], ["Leaf", "leaf"], ["Navy", "navy"]], says: "Round, like a good nap." },
      { id: "armchair", label: "Bring in an armchair", draw: more.armchair, x: 1.4, y: -5.7, stars: 2, styles: [["Leaf", "leaf"], ["Coral", "coral"], ["Navy", "navy"]], says: "Do not get up. I am on your lap." },
      { id: "globe", label: "Mend the globe", draw: more.globe, x: 7, y: -8.2, stars: 2, styles: [["Sky", "sky"], ["Mint", "mint"], ["Lilac", "lilac"]], says: "Spin it! Where are we going?" },
      { id: "lamp", label: "Add a reading lamp", draw: furniture.lamp, x: 0.8, y: -8, stars: 2, styles: [["Honey", "honey"], ["Rose", "rose"], ["Leaf", "leaf"]], says: "One more page. Just one." },
    ],
  },
  bathroom: {
    area: { x: 10, y: -9, w: 9, d: 8 },
    name: "Bathroom",
    hello: "The bathroom. I will wait by the door, thank you.",
    done: "Bubbles! From a safe distance, I love it. Can you hear that? Music!",
    tasks: [
      { id: "floor", label: "Lay new tiles", draw: "floor", stars: 2, styles: [["Sky tiles", "sky", "checks"], ["Mint tiles", "mint", "checks"], ["Rose tiles", "rose", "checks"]], says: "Cool tiles for hot days." },
      { id: "walls", ...wall, stars: 2, styles: [["Rose dots", "rose", "dots"], ["Sky stripes", "sky", "stripes"], ["Mint flowers", "mint", "flowers"]], says: "It smells of soap already." },
      { id: "window", label: "Fix the window", draw: furniture.windowLeft, x: 12.2, y: -9, z: 1.6, stars: 2, styles: [["Mint", "mint"], ["Lilac", "lilac"], ["Coral", "coral"]], says: "The birds can not see in. I checked." },
      { id: "tub", label: "Fix the bathtub", draw: more.bathtub, x: 12.2, y: -7.8, stars: 3, styles: [["Sky", "sky"], ["Rose", "rose"], ["Mint", "mint"]], says: "That duck is looking at me." },
      { id: "sink", label: "Put in the sink", draw: more.sink, x: 15.2, y: -8.4, stars: 2, styles: [["Oak", "oak"], ["Mint", "mint"], ["Lilac", "lilac"]], says: "Who is that handsome cat in the mirror?" },
      { id: "toilet", label: "Fix the toilet", draw: more.toilet, x: 17.1, y: -8.3, stars: 2, styles: [["Honey", "honey"], ["Sky", "sky"], ["Rose", "rose"]], says: "Very important. No more words." },
      { id: "towels", label: "Hang the towels", draw: more.towels, x: 10, y: -4.6, z: 1.8, stars: 2, styles: [["Coral", "coral"], ["Sky", "sky"], ["Leaf", "leaf"]], says: "Fluffy! Like me." },
      { id: "mat", label: "Lay a bath mat", draw: more.mat, x: 13.6, y: -4.6, stars: 2, styles: [["Lilac", "lilac"], ["Honey", "honey"], ["Mint", "mint"]], says: "Dry paws, happy cat." },
    ],
  },
  music: {
    area: { x: 20, y: -9, w: 9, d: 8 },
    name: "Music Room",
    hello: "A music room! The mice had a band here once.",
    done: "We have a band! I play the triangle. Next, a place to work.",
    tasks: [
      { id: "floor", label: "Lay a new floor", draw: "floor", stars: 2, styles: [["Oak boards", "oak", "boards"], ["Honey boards", "honey", "boards"], ["Lilac blocks", "lilac", "checks"]], says: "A good floor for dancing." },
      { id: "walls", ...wall, stars: 2, styles: [["Honey stripes", "honey", "stripes"], ["Lilac dots", "lilac", "dots"], ["Sky flowers", "sky", "flowers"]], says: "Loud walls for loud music." },
      { id: "window", label: "Fix the window", draw: furniture.windowLeft, x: 27, y: -9, z: 1.6, stars: 2, styles: [["Lilac", "lilac"], ["Coral", "coral"], ["Sky", "sky"]], says: "The neighbours will love us." },
      { id: "piano", label: "Tune the piano", draw: more.piano, x: 22.8, y: -8.3, stars: 3, styles: [["Walnut", "walnut"], ["White", "white"], ["Coral", "coral"]], says: "I walk on it at night. You are welcome." },
      { id: "rug", label: "Roll out a rug", draw: furniture.rug, x: 25.6, y: -4.2, stars: 2, styles: [["Coral", "coral"], ["Navy", "navy"], ["Lilac", "lilac"]], says: "The stage is ready." },
      { id: "drums", label: "Set up the drums", draw: more.drums, x: 25.6, y: -4.2, stars: 3, styles: [["Coral", "coral"], ["Sky", "sky"], ["Leaf", "leaf"]], says: "Boom! Sorry. Boom!" },
      { id: "guitar", label: "Find the guitar", draw: more.guitar, x: 25, y: -8.2, stars: 2, styles: [["Honey", "honey"], ["Coral", "coral"], ["Sky", "sky"]], says: "It has six strings to play with." },
      { id: "records", label: "Mend the record player", draw: more.records, x: 20.8, y: -5, stars: 2, styles: [["Oak", "oak"], ["Mint", "mint"], ["Navy", "navy"]], says: "Round and round and round." },
    ],
  },
  study: {
    area: { x: 20, y: 0, w: 9, d: 8 },
    name: "Study",
    hello: "The study. A good place to get ready for a big job.",
    done: "You could run a company from here. One last place, and you need a towel!",
    tasks: [
      { id: "floor", label: "Lay a new floor", draw: "floor", stars: 2, styles: [["Oak boards", "oak", "boards"], ["Sky blocks", "sky", "checks"], ["Dark boards", "walnut", "boards"]], says: "No more wobbly chairs." },
      { id: "walls", ...wall, stars: 2, styles: [["Sky dots", "sky", "dots"], ["Cream stripes", "honey", "stripes"], ["Leaf flowers", "leaf", "flowers"]], says: "A calm colour for busy heads." },
      { id: "window", label: "Fix the window", draw: furniture.windowLeft, x: 26.4, y: 0, z: 1.6, stars: 2, styles: [["Sky", "sky"], ["Honey", "honey"], ["Rose", "rose"]], says: "Look out of it when you need an idea." },
      { id: "desk", label: "Build the desk", draw: more.desk, x: 23, y: 0.9, stars: 3, styles: [["White", "white"], ["Oak", "oak"], ["Mint", "mint"]], says: "The keyboard is warm. It is mine." },
      { id: "rug", label: "Roll out a rug", draw: furniture.rug, x: 24.8, y: 4.8, stars: 2, styles: [["Mint", "mint"], ["Honey", "honey"], ["Sky", "sky"]], says: "For walking up and down while you think." },
      { id: "chair", label: "Add a chair", draw: more.officeChair, x: 23, y: 2.4, stars: 2, styles: [["Navy", "navy"], ["Coral", "coral"], ["Leaf", "leaf"]], says: "It spins! Faster!" },
      { id: "board", label: "Hang the whiteboard", draw: more.whiteboard, x: 20, y: 5, z: 1.8, stars: 2, styles: [["Navy", "navy"], ["Coral", "coral"], ["Leaf", "leaf"]], says: "My plan: fish, nap, fish." },
      { id: "plant", label: "Find a plant", draw: furniture.plant, x: 28.1, y: 0.9, stars: 2, styles: [["White pot", "white"], ["Honey pot", "honey"], ["Sky pot", "sky"]], says: "It listens very well." },
    ],
  },
  pool: {
    area: { x: 22, y: 9, w: 8, d: 8 },
    name: "Pool",
    hello: "A pool? Why would anybody want so much water?",
    done: "The whole house is finished, and you did it! Keep playing whenever you like. I will be in the sun.",
    tasks: [
      { id: "deck", label: "Build the deck", draw: more.deck, x: 26, y: 13, stars: 2, styles: [["Oak", "oak"], ["Honey", "honey"], ["Stone", "stone"]], says: "Warm wood. Perfect for lying down." },
      { id: "pool", label: "Fill the pool", draw: more.pool, x: 26.3, y: 13.2, stars: 3, styles: [["White", "white"], ["Cream", "cream"], ["Mint", "mint"]], says: "I will just look at it." },
      { id: "float", label: "Blow up the ring", draw: more.float, x: 25.6, y: 13.6, stars: 2, styles: [["Coral", "coral"], ["Honey", "honey"], ["Lilac", "lilac"]], says: "All right. Maybe I can float." },
      { id: "loungers", label: "Bring the sun chairs", draw: more.loungers, x: 25, y: 10.4, stars: 2, styles: [["Sky", "sky"], ["Rose", "rose"], ["Leaf", "leaf"]], says: "One for you, one for me." },
      { id: "parasol", label: "Open the parasol", draw: more.parasol, x: 29.2, y: 9.7, stars: 2, styles: [["Coral", "coral"], ["Sky", "sky"], ["Honey", "honey"]], says: "Shade! My second favourite thing." },
      { id: "barbecue", label: "Light the barbecue", draw: more.barbecue, x: 22.8, y: 15.8, stars: 2, styles: [["Coral", "coral"], ["Navy", "navy"], ["Mint", "mint"]], says: "Is that fish? Please say it is fish." },
      { id: "palm", label: "Plant a palm tree", draw: more.palm, x: 29.4, y: 14.8, stars: 2, styles: [["Coral pot", "coral"], ["Navy pot", "navy"], ["White pot", "white"]], says: "Now we are on holiday." },
    ],
  },
};

export const ROOM_ORDER = Object.keys(ROOMS);
