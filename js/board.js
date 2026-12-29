// board.js
// The rules of the match-3 game. No drawing happens here.
// Every move returns a list of steps ("clear", "fall", "shuffle"),
// and js/screens/play.js plays those steps back as animations.
//
// A cell is: { hole, box, dust, rope, tile }
//   hole  not part of the board. Tiles fall straight through it.
//   box   layers of a box. Break it with a match next to it, or a blast.
//   dust  layers of dust under a tile. Clean it with a match on top.
//   rope  the tile is tied and can't move until it is matched.
//   tile  { id, kind, power }  kind is 0-4, power is null or a POWERS name

export const POWERS = ["rocketRow", "rocketColumn", "bomb", "plane", "rainbow"];

export class Board {
  constructor({ map, kinds = 5, random = Math.random }) {
    this.random = random;
    this.kinds = kinds;
    this.nextId = 1;
    this.cells = map.map((line) => [...line].map((letter) => ({
      hole: letter === "#",
      box: { b: 1, B: 2 }[letter] ?? 0,
      dust: { d: 1, D: 2 }[letter] ?? 0,
      rope: letter === "r",
      tile: null,
    })));
    this.rows = map.length;
    this.columns = map[0].length;
    do this.#deal(); while (!this.findMove());
  }

  at(r, c) {
    return this.cells[r]?.[c];
  }

  each(visit) {
    this.cells.forEach((row, r) => row.forEach((cell, c) => visit(cell, r, c)));
  }

  #newTile(kind = Math.floor(this.random() * this.kinds), power = null) {
    return { id: this.nextId++, kind, power };
  }

  // Fills every open cell without making a match straight away.
  #deal() {
    this.each((cell) => (cell.tile = null));
    this.each((cell, r, c) => {
      if (cell.hole || cell.box) return;
      do cell.tile = this.#newTile(); while (this.#matchesAt(r, c));
    });
  }

  // The colour that can be matched in a cell, or null.
  #kind(r, c) {
    const tile = this.at(r, c)?.tile;
    return tile && !tile.power ? tile.kind : null;
  }

  // ---- finding matches ----

  // Finds every line of 3 or more and every 2 x 2 square, and joins the ones
  // that touch. Returns [{ cells: [[r, c]], power }]: power is the prize.
  #groups() {
    const shapes = [];
    const line = (r, c, dr, dc) => {
      const kind = this.#kind(r, c);
      if (kind === null || this.#kind(r - dr, c - dc) === kind) return;
      const cells = [];
      for (let i = 0; this.#kind(r + dr * i, c + dc * i) === kind; i += 1) cells.push([r + dr * i, c + dc * i]);
      if (cells.length >= 3) shapes.push({ kind, cells, type: dr ? "column" : "row", length: cells.length });
    };
    this.each((_, r, c) => {
      line(r, c, 0, 1);
      line(r, c, 1, 0);
      const kind = this.#kind(r, c);
      const square = [[r, c], [r, c + 1], [r + 1, c], [r + 1, c + 1]];
      if (kind !== null && square.every(([y, x]) => this.#kind(y, x) === kind)) shapes.push({ kind, cells: square, type: "square", length: 4 });
    });

    const groups = [];
    for (const shape of shapes) {
      const keys = new Set(shape.cells.map(String));
      const touching = groups.filter((group) => group.kind === shape.kind && [...group.keys].some((key) => keys.has(key)));
      const joined = { kind: shape.kind, keys, shapes: [shape] };
      for (const group of touching) {
        group.keys.forEach((key) => keys.add(key));
        joined.shapes.push(...group.shapes);
        groups.splice(groups.indexOf(group), 1);
      }
      groups.push(joined);
    }
    return groups.map(({ keys, shapes: parts }) => ({
      cells: [...keys].map((key) => key.split(",").map(Number)),
      power: prizeFor(parts),
    }));
  }

  // Is the tile in this cell part of a match? Much faster than #groups.
  #matchesAt(r, c) {
    const kind = this.#kind(r, c);
    if (kind === null) return false;
    const same = (dr, dc) => {
      let count = 0;
      while (this.#kind(r + dr * (count + 1), c + dc * (count + 1)) === kind) count += 1;
      return count;
    };
    const [left, right, up, down] = [same(0, -1), same(0, 1), same(-1, 0), same(1, 0)];
    if (left + right >= 2 || up + down >= 2) return true;
    return [[-1, -1], [-1, 1], [1, -1], [1, 1]].some(([dr, dc]) =>
      this.#kind(r + dr, c) === kind && this.#kind(r, c + dc) === kind && this.#kind(r + dr, c + dc) === kind);
  }

  // ---- moves ----

  canSwap([r1, c1], [r2, c2]) {
    const free = (cell) => cell?.tile && !cell.rope;
    return Math.abs(r1 - r2) + Math.abs(c1 - c2) === 1 && free(this.at(r1, c1)) && free(this.at(r2, c2));
  }

  #swapTiles(a, b) {
    const first = this.at(...a);
    const second = this.at(...b);
    [first.tile, second.tile] = [second.tile, first.tile];
  }

  // Swaps two tiles. Returns the steps, or null if nothing would match.
  swap(a, b) {
    if (!this.canSwap(a, b)) return null;
    const moved = this.at(...a).tile;
    const other = this.at(...b).tile;
    const special = (moved.power && other.power) || moved.power === "rainbow" || other.power === "rainbow";
    this.#swapTiles(a, b);
    if (special) return this.#settle([this.#combine(b, moved, other)]);

    const first = { hits: new Set(), blasts: [] };
    if (moved.power) this.#fire(b, first);
    if (other.power) this.#fire(a, first);
    const groups = this.#groups();
    if (!groups.length && !first.blasts.length) {
      this.#swapTiles(a, b);
      return null;
    }
    return this.#settle([this.#clear(groups, first, [b, a])]);
  }

  // Sets off a power-up without moving it.
  tap(spot) {
    if (!this.at(...spot)?.tile?.power || this.at(...spot).rope) return null;
    const blast = { hits: new Set(), blasts: [] };
    this.#fire(spot, blast);
    return this.#settle([this.#clear([], blast)]);
  }

  // Turns a random plain tile into a power-up. Returns where it landed.
  addPower(name) {
    const plain = [];
    this.each((cell, r, c) => cell.tile && !cell.tile.power && !cell.rope && plain.push([r, c]));
    if (!plain.length) return null;
    const spot = plain[Math.floor(this.random() * plain.length)];
    const power = name === "rocket" ? (this.random() < 0.5 ? "rocketRow" : "rocketColumn") : name;
    this.at(...spot).tile = this.#newTile(null, power);
    return spot;
  }

  // ---- power-ups ----

  // Adds the cells that a power-up reaches. Other power-ups it reaches fire too.
  #fire([r, c], blast, power = this.at(r, c).tile.power) {
    const key = `${r},${c}`;
    if (blast.fired?.has(key)) return;
    (blast.fired ??= new Set()).add(key);
    blast.hits.add(key);
    const step = { power, r, c };
    blast.blasts.push(step);

    if (power === "rocketRow") for (let x = 0; x < this.columns; x += 1) this.#reach(r, x, blast);
    if (power === "rocketColumn") for (let y = 0; y < this.rows; y += 1) this.#reach(y, c, blast);
    if (power === "bomb") this.#reachAround(r, c, 2, blast);
    if (power === "plane") {
      [[0, 1], [1, 0], [0, -1], [-1, 0]].forEach(([y, x]) => this.#reach(r + y, c + x, blast));
      const target = this.#bestTarget(blast);
      if (target) {
        step.to = target;
        this.#reach(...target, blast);
      }
    }
    if (power === "rainbow") this.#reachKind(this.#commonKind(), blast);
  }

  #reach(r, c, blast) {
    const cell = this.at(r, c);
    if (!cell || cell.hole) return;
    blast.hits.add(`${r},${c}`);
    if (cell.tile?.power) this.#fire([r, c], blast);
  }

  #reachAround(r, c, size, blast) {
    for (let y = r - size; y <= r + size; y += 1) for (let x = c - size; x <= c + size; x += 1) this.#reach(y, x, blast);
  }

  #reachKind(kind, blast) {
    this.each((cell, r, c) => cell.tile && !cell.tile.power && cell.tile.kind === kind && this.#reach(r, c, blast));
  }

  #commonKind() {
    const counts = Array(this.kinds).fill(0);
    this.each((cell) => cell.tile && !cell.tile.power && (counts[cell.tile.kind] += 1));
    return counts.indexOf(Math.max(...counts));
  }

  // Where a paper plane should land: something that is hard to reach.
  #bestTarget(blast) {
    const spots = [];
    this.each((cell, r, c) => {
      if (cell.hole || blast.hits.has(`${r},${c}`)) return;
      const wanted = this.wants?.(cell) ? 2 : 0;
      spots.push({ spot: [r, c], value: (cell.box || cell.dust || cell.rope ? 3 : wanted) + this.random() });
    });
    return spots.sort((a, b) => b.value - a.value)[0]?.spot;
  }

  // Two power-ups swapped together, or a rainbow with any tile.
  #combine([r, c], one, two) {
    const blast = { hits: new Set([`${r},${c}`]), blasts: [], fired: new Set() };
    const powers = [one.power, two.power];
    const has = (name) => powers.some((power) => power?.startsWith(name));
    const other = powers.find((power) => power !== "rainbow");

    // Both tiles are used up here, so they must not fire again by themselves.
    this.each((cell, y, x) => (cell.tile === one || cell.tile === two) && blast.fired.add(`${y},${x}`) && blast.hits.add(`${y},${x}`));

    if (powers[0] === "rainbow" && powers[1] === "rainbow") {
      blast.blasts.push({ power: "all", r, c });
      this.each((_, y, x) => this.#reach(y, x, blast));
    } else if (has("rainbow") && other) {
      blast.blasts.push({ power: "rainbow", r, c });
      const kind = this.#commonKind();
      this.each((cell, y, x) => {
        if (!cell.tile || cell.tile.power || cell.tile.kind !== kind) return;
        this.#fire([y, x], blast, other.startsWith("rocket") ? (x + y) % 2 ? "rocketRow" : "rocketColumn" : other);
      });
    } else if (has("rainbow")) {
      blast.blasts.push({ power: "rainbow", r, c });
      this.#reachKind((one.power ? two : one).kind, blast);
    } else if (has("plane")) {
      const cargo = powers.find((power) => power !== "plane");
      for (let i = 0; i < (cargo ? 1 : 3); i += 1) {
        const to = this.#bestTarget(blast);
        if (!to) break;
        blast.blasts.push({ power: "plane", r, c, to });
        if (cargo) this.#fire(to, blast, cargo);
        else this.#reach(...to, blast);
      }
    } else if (has("bomb")) {
      const rocket = has("rocket");
      blast.blasts.push({ power: rocket ? "cross" : "bigBomb", r, c });
      if (rocket) {
        for (let i = -1; i <= 1; i += 1) {
          for (let x = 0; x < this.columns; x += 1) this.#reach(r + i, x, blast);
          for (let y = 0; y < this.rows; y += 1) this.#reach(y, c + i, blast);
        }
      } else this.#reachAround(r, c, 3, blast);
    } else {
      blast.blasts.push({ power: "rocketRow", r, c }, { power: "rocketColumn", r, c });
      for (let x = 0; x < this.columns; x += 1) this.#reach(r, x, blast);
      for (let y = 0; y < this.rows; y += 1) this.#reach(y, c, blast);
    }
    return this.#clear([], blast);
  }

  // ---- clearing and falling ----

  // Removes matched and blasted tiles, and records everything that changed.
  #clear(groups, blast = { hits: new Set(), blasts: [] }, swapped = []) {
    const step = { type: "clear", gone: [], made: [], boxes: [], dust: [], ropes: [], blasts: blast.blasts };
    const hits = new Set(blast.hits);
    const nearBoxes = new Set();
    const prizes = [];

    for (const { cells, power } of groups) {
      const keys = cells.map(String);
      for (const [r, c] of cells) {
        hits.add(`${r},${c}`);
        [[0, 1], [1, 0], [0, -1], [-1, 0]].forEach(([y, x]) => this.at(r + y, c + x)?.box && nearBoxes.add(`${r + y},${c + x}`));
      }
      if (power) {
        const spot = swapped.find((place) => keys.includes(String(place))) ?? cells.find(([r, c]) => !this.at(r, c).rope) ?? cells[0];
        if (!blast.hits.has(String(spot))) prizes.push({ spot, power });
      }
    }

    for (const key of new Set([...hits, ...nearBoxes])) {
      const [r, c] = key.split(",").map(Number);
      const cell = this.at(r, c);
      if (cell.box) {
        cell.box -= 1;
        step.boxes.push({ r, c, left: cell.box });
        continue;
      }
      if (!cell.tile) continue;
      if (cell.dust) {
        cell.dust -= 1;
        step.dust.push({ r, c, left: cell.dust });
      }
      if (cell.rope) {
        cell.rope = false;
        step.ropes.push({ r, c });
      }
      step.gone.push({ ...cell.tile, r, c });
      cell.tile = null;
    }
    for (const { spot: [r, c], power } of prizes) {
      const tile = this.#newTile(null, power);
      this.at(r, c).tile = tile;
      step.made.push({ ...tile, r, c });
    }
    return step;
  }

  // Drops tiles into the gaps and adds new ones. Boxes and tied tiles stay
  // still, so the space under them is filled from just below them.
  #fall() {
    const step = { type: "fall", moves: [], born: [] };
    for (let c = 0; c < this.columns; c += 1) {
      let open = [];
      const fill = () => {
        const tiles = open.filter((r) => this.at(r, c).tile).map((r) => ({ from: r, tile: this.at(r, c).tile }));
        const gaps = open.length - tiles.length;
        open.forEach((r, i) => {
          const cell = this.at(r, c);
          if (i < gaps) {
            cell.tile = this.#newTile();
            step.born.push({ ...cell.tile, r, c, drop: gaps });
          } else {
            const { from, tile } = tiles[i - gaps];
            cell.tile = tile;
            if (from !== r) step.moves.push({ id: tile.id, r, c, distance: r - from });
          }
        });
        open = [];
      };
      for (let r = 0; r < this.rows; r += 1) {
        const cell = this.at(r, c);
        if (cell.hole) continue;
        if (cell.box || cell.rope) fill();
        else open.push(r);
      }
      fill();
    }
    return step;
  }

  // Keeps falling and matching until the board is still.
  #settle(steps) {
    for (;;) {
      steps.push(this.#fall());
      const groups = this.#groups();
      if (!groups.length) break;
      steps.push(this.#clear(groups));
    }
    if (!this.findMove()) steps.push(this.#shuffle());
    return steps;
  }

  // Mixes the tiles when no move is left.
  #shuffle() {
    const spots = [];
    this.each((cell, r, c) => cell.tile && !cell.rope && !cell.tile.power && spots.push([r, c]));
    for (let tries = 0; tries < 300; tries += 1) {
      const tiles = spots.map(([r, c]) => this.at(r, c).tile);
      for (let i = tiles.length - 1; i > 0; i -= 1) {
        const j = Math.floor(this.random() * (i + 1));
        [tiles[i], tiles[j]] = [tiles[j], tiles[i]];
      }
      spots.forEach(([r, c], i) => (this.at(r, c).tile = tiles[i]));
      if (!this.#groups().length && this.findMove()) return { type: "shuffle", tiles: spots.map(([r, c]) => ({ id: this.at(r, c).tile.id, r, c })) };
    }
    // Mixing did not help (very rare), so give the player a power-up instead.
    const [r, c] = this.addPower("rainbow");
    return { type: "shuffle", tiles: [], made: { ...this.at(r, c).tile, r, c } };
  }

  // ---- hints ----

  // All possible moves, as [from, to]. A power-up can also be tapped: [spot, spot].
  moves() {
    const found = [];
    this.each((cell, r, c) => {
      if (cell.tile?.power && !cell.rope) found.push([[r, c], [r, c]]);
      for (const to of [[r, c + 1], [r + 1, c]]) {
        if (!this.canSwap([r, c], to)) continue;
        const rainbow = cell.tile.power === "rainbow" || this.at(...to).tile.power === "rainbow";
        this.#swapTiles([r, c], to);
        if (rainbow || this.#matchesAt(r, c) || this.#matchesAt(...to)) found.push([[r, c], to]);
        this.#swapTiles([r, c], to);
      }
    });
    return found;
  }

  findMove() {
    return this.moves()[0];
  }
}

// Which power-up a match earns.
function prizeFor(shapes) {
  const longest = (type) => Math.max(0, ...shapes.filter((shape) => shape.type === type).map((shape) => shape.length));
  const row = longest("row");
  const column = longest("column");
  if (row >= 5 || column >= 5) return "rainbow";
  if (row && column) return "bomb";
  if (row === 4) return "rocketColumn";
  if (column === 4) return "rocketRow";
  return longest("square") ? "plane" : null;
}
