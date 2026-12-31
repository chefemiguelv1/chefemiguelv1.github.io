// Where each photo of the gallery goes: rows that fill the width, every photo whole, every row about
// as high as the others, always in the order given. Two sizes stand out (Melody, 31 dez): a "big"
// photo takes two rows, with the next photos beside it, and a "small" one goes in a lower row.
//   photos: [{ r: width / height, size }]   goal: the row height to aim for
//   returns { boxes: [{ x, y, w, h }], rows: [{ end, bottom }] }, one box for each photo
export function wall(photos, width, goal, gap) {
  const n = photos.length;
  const sum = [0];
  photos.forEach((p, i) => sum.push(sum[i] + p.r));
  // height of photos a to b-1 side by side, filling that space
  const high = (a, b, space) => (space - gap * (b - a - 1)) / (sum[b] - sum[a]);
  // how far a row is from the height wanted, counted once for each photo in it
  const miss = (h, want, count) => count * Math.log(h / want) ** 2;
  const isBig = (i) => photos[i].size === 'big' && i + 2 < n;

  // best[j]: the most even way to place the first j photos, and the step that ends there
  const best = [{ cost: 0 }];
  for (let j = 1; j <= n; j++) {
    best.push({ cost: Infinity });
    const keep = (from, cost, step) => {
      if (best[from].cost + cost < best[j].cost) best[j] = { ...step, from, cost: best[from].cost + cost };
    };
    for (let i = j - 1; i >= 0; i--) {
      if (isBig(i)) {
        // photos i+1 to k-1 above, k to j-1 below, both rows together as high as the big one
        for (let k = i + 2; k < j; k++) {
          const above = sum[k] - sum[i + 1], below = sum[j] - sum[k], r = photos[i].r;
          const h = ((width - gap * (k - i - 1)) / above + (width - gap * (j - k)) / below + gap) / (1 + r / above + r / below);
          const top = high(i + 1, k, width - r * h - gap), bottom = high(k, j, width - r * h - gap);
          if (top > 0 && bottom > 0) keep(i, miss(top, goal * 0.85, k - i - 1) + miss(bottom, goal * 0.85, j - k), { h, top, k });
        }
        break; // a big photo always starts its own block
      }
      const h = high(i, j, width);
      if (h < goal * 0.4) break;
      const want = photos.slice(i, j).some((p) => p.size === 'small') ? goal * 0.68 : goal;
      if (j === n && h > want) keep(i, 0.4 * (1 - want / h), { h: want, ragged: true });
      else keep(i, miss(h, want, j - i), { h });
    }
  }

  const steps = [];
  for (let j = n; j > 0; j = best[j].from) steps.unshift({ ...best[j], to: j });

  const boxes = [], rows = [];
  // whole pixels, so the white gaps are all the same
  const line = (a, b, x0, y, h, exact, right) => {
    let x = x0;
    for (let i = a; i < b; i++) {
      const end = i === b - 1 && right ? right : Math.round(x + photos[i].r * exact);
      boxes[i] = { x: Math.round(x), y, w: end - Math.round(x), h };
      x += photos[i].r * exact + gap;
    }
  };
  let y = 0;
  for (const s of steps) {
    const h = Math.round(s.h);
    if (s.k) {
      const w = Math.round(photos[s.from].r * s.h), top = Math.round(s.top);
      boxes[s.from] = { x: 0, y, w, h };
      line(s.from + 1, s.k, w + gap, y, top, s.top, width);
      line(s.k, s.to, w + gap, y + top + gap, h - top - gap, high(s.k, s.to, width - w - gap), width);
    } else line(s.from, s.to, 0, y, h, s.h, s.ragged ? 0 : width);
    rows.push({ end: s.to, bottom: y + h });
    y += h + gap;
  }
  return { boxes, rows };
}
