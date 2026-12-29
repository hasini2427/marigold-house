// rooms.js
// The four rooms. Every task costs stars and gives three styles to choose from.
//   draw   a function from art/furniture.js, or "walls" / "floor" (art/scene.js)
//   x, y   where it stands in the picture (1300 wide, 800 high), size = scale
//   styles [name, colour set]. Walls and floors also have a pattern.

import * as furniture from "../art/furniture.js";

const wall = { label: "Paint the walls", draw: "walls" };

export const ROOMS = {
  living: {
    name: "Living Room",
    hello: "Welcome to Marigold House! It has been empty for years. Will you help me fix it?",
    done: "Look at this room! I could nap here all day. Shall we do the kitchen next?",
    tasks: [
      { id: "floor", label: "Lay a new floor", draw: "floor", stars: 1, styles: [["Oak boards", "oak", "boards"], ["Dark boards", "walnut", "boards"], ["Honey blocks", "honey", "checks"]], says: "No more squeaky boards. Try it with socks!" },
      { id: "walls", ...wall, stars: 1, styles: [["Sunny stripes", "cream", "stripes"], ["Mint dots", "mint", "dots"], ["Rose flowers", "rose", "flowers"]], says: "So much brighter already!" },
      { id: "window", label: "Fix the window", draw: furniture.window, x: 650, y: 268, size: 0.94, stars: 1, styles: [["Coral", "coral"], ["Sky", "sky"], ["Leaf", "leaf"]], says: "Sunshine! My favourite place to sit." },
      { id: "fireplace", label: "Light the fireplace", draw: furniture.fireplace, x: 336, y: 516, size: 0.88, stars: 1, styles: [["Brick", "brick"], ["Stone", "stone"], ["White", "white"]], says: "Warm paws at last." },
      { id: "rug", label: "Roll out a rug", draw: furniture.rug, x: 660, y: 668, size: 1.08, stars: 1, styles: [["Coral", "coral"], ["Navy", "navy"], ["Mint", "mint"]], says: "Soft! I promise not to scratch it. Much." },
      { id: "sofa", label: "Bring in a sofa", draw: furniture.sofa, x: 690, y: 632, size: 1.02, stars: 1, styles: [["Sky", "sky"], ["Honey", "honey"], ["Rose", "rose"]], says: "Room for two. You and me." },
      { id: "lamp", label: "Add a lamp", draw: furniture.lamp, x: 1000, y: 566, size: 0.98, stars: 1, styles: [["Honey", "honey"], ["Lilac", "lilac"], ["Leaf", "leaf"]], says: "Now we can read at night." },
      { id: "plant", label: "Find a plant", draw: furniture.plant, x: 1120, y: 688, size: 1.02, stars: 1, styles: [["Coral pot", "coral"], ["Navy pot", "navy"], ["White pot", "white"]], says: "I will water it every day. Or most days." },
    ],
  },
  kitchen: {
    name: "Kitchen",
    hello: "This is the kitchen. I once found a biscuit here that was older than me.",
    done: "It smells like cake in here! Now, the bedroom.",
    tasks: [
      { id: "floor", label: "Lay new tiles", draw: "floor", stars: 1, styles: [["Cream tiles", "cream", "checks"], ["Sky tiles", "sky", "checks"], ["Oak boards", "oak", "boards"]], says: "Slippery! Wheee!" },
      { id: "walls", ...wall, stars: 1, styles: [["Mint stripes", "mint", "stripes"], ["Honey dots", "honey", "dots"], ["Sky flowers", "sky", "flowers"]], says: "Fresh as a mint leaf." },
      { id: "window", label: "Fix the window", draw: furniture.window, x: 560, y: 226, size: 0.72, stars: 1, styles: [["Honey", "honey"], ["Rose", "rose"], ["Mint", "mint"]], says: "I can see the birds from here." },
      { id: "counter", label: "Build the counter", draw: furniture.counter, x: 570, y: 526, size: 0.98, stars: 1, styles: [["Sky", "sky"], ["Leaf", "leaf"], ["Cream", "cream"]], says: "Plenty of room to help you cook." },
      { id: "cooker", label: "Set up the cooker", draw: furniture.cooker, x: 938, y: 530, size: 0.98, stars: 1, styles: [["Coral", "coral"], ["Navy", "navy"], ["Mint", "mint"]], says: "Soup for lunch!" },
      { id: "fridge", label: "Bring in a fridge", draw: furniture.fridge, x: 214, y: 574, size: 1.02, stars: 1, styles: [["Mint", "mint"], ["Rose", "rose"], ["Honey", "honey"]], says: "I checked it for fish. Twice." },
      { id: "pendants", label: "Hang the lights", draw: furniture.pendants, x: 660, y: 66, size: 0.8, stars: 1, styles: [["Coral", "coral"], ["Lilac", "lilac"], ["Leaf", "leaf"]], says: "Shiny. Very shiny." },
      { id: "table", label: "Set the table", draw: furniture.diningTable, x: 690, y: 722, size: 1.05, stars: 1, styles: [["Rose", "rose"], ["Sky", "sky"], ["Leaf", "leaf"]], says: "Tea is ready. Mind the hot pot!" },
    ],
  },
  bedroom: {
    name: "Bedroom",
    hello: "The bedroom. The most important room, if you ask a cat.",
    done: "Sweet dreams are ready. One place left: the garden!",
    tasks: [
      { id: "floor", label: "Lay a new floor", draw: "floor", stars: 1, styles: [["Honey boards", "honey", "boards"], ["Lilac blocks", "lilac", "checks"], ["Oak boards", "oak", "boards"]], says: "Quiet floors for quiet nights." },
      { id: "walls", ...wall, stars: 1, styles: [["Lilac flowers", "lilac", "flowers"], ["Sky stripes", "sky", "stripes"], ["Rose dots", "rose", "dots"]], says: "Like sleeping in a cloud." },
      { id: "window", label: "Fix the window", draw: furniture.window, x: 330, y: 262, size: 0.76, stars: 1, styles: [["Rose", "rose"], ["Navy", "navy"], ["Honey", "honey"]], says: "Good morning, sun!" },
      { id: "pictures", label: "Hang the pictures", draw: furniture.pictures, x: 690, y: 186, size: 0.84, stars: 1, styles: [["Coral", "coral"], ["Mint", "mint"], ["Lilac", "lilac"]], says: "That one is me. I look very noble." },
      { id: "wardrobe", label: "Restore the wardrobe", draw: furniture.wardrobe, x: 1046, y: 538, size: 0.98, stars: 2, styles: [["Mint", "mint"], ["Cream", "cream"], ["Navy", "navy"]], says: "I live in there now. Knock first." },
      { id: "rug", label: "Roll out a rug", draw: furniture.rug, x: 660, y: 702, size: 1.12, stars: 1, styles: [["Honey", "honey"], ["Rose", "rose"], ["Sky", "sky"]], says: "No more cold paws." },
      { id: "bed", label: "Make the bed", draw: furniture.bed, x: 676, y: 616, size: 1.04, stars: 2, styles: [["Sky", "sky"], ["Coral", "coral"], ["Lilac", "lilac"]], says: "I get the left side. And the right side." },
      { id: "nightstand", label: "Add a nightstand", draw: furniture.nightstand, x: 350, y: 590, size: 1.06, stars: 2, styles: [["Cream", "cream"], ["Rose", "rose"], ["Mint", "mint"]], says: "One more chapter, then sleep." },
    ],
  },
  garden: {
    name: "Garden",
    outside: true,
    hello: "And this is the garden. Somewhere under there is a path.",
    done: "The whole house is finished, and you did it! Keep playing whenever you like. I will be in the sun.",
    tasks: [
      { id: "path", label: "Lay the path", draw: furniture.path, x: 0, y: 0, size: 1, stars: 1, styles: [["Stone", "stone"], ["Honey", "honey"], ["Brick", "brick"]], says: "Hop, hop, hop!" },
      { id: "fence", label: "Mend the fence", draw: furniture.fence, x: 650, y: 508, size: 1, stars: 1, styles: [["White", "white"], ["Oak", "oak"], ["Mint", "mint"]], says: "Good for walking on." },
      { id: "tree", label: "Save the old tree", draw: furniture.tree, x: 196, y: 590, size: 1.1, stars: 1, styles: [["Apple", "leaf"], ["Blossom", "rose"], ["Autumn", "honey"]], says: "I can climb up. Down is harder." },
      { id: "flowers", label: "Plant flowers", draw: furniture.flowers, x: 330, y: 716, size: 1, stars: 1, styles: [["Marigolds", "honey"], ["Roses", "rose"], ["Bluebells", "lilac"]], says: "The house has its marigolds back!" },
      { id: "bench", label: "Repair the bench", draw: furniture.bench, x: 420, y: 588, size: 0.8, stars: 2, styles: [["Sky", "sky"], ["Oak", "oak"], ["Coral", "coral"]], says: "Let us sit for a while." },
      { id: "fountain", label: "Fix the fountain", draw: furniture.fountain, x: 1000, y: 656, size: 1.08, stars: 2, styles: [["Stone", "stone"], ["Cream", "cream"], ["Sky", "sky"]], says: "It works! Oh. I am wet." },
      { id: "lights", label: "Hang the lights", draw: furniture.lights, x: 650, y: 150, size: 1, stars: 2, styles: [["Sunset", "honey"], ["Berry", "rose"], ["Ocean", "sky"]], says: "Tonight we have a party." },
    ],
  },
};

export const ROOM_ORDER = Object.keys(ROOMS);
