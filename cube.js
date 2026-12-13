(function (root) {
  "use strict";
  const FACE = {
    U: { axis: 1, layer: 1, sign: -1, color: "#ffffff", normal: [0, 1, 0] },
    D: { axis: 1, layer: -1, sign: 1, color: "#ffd23f", normal: [0, -1, 0] },
    F: { axis: 2, layer: 1, sign: -1, color: "#1fbf6a", normal: [0, 0, 1] },
    B: { axis: 2, layer: -1, sign: 1, color: "#2f86ff", normal: [0, 0, -1] },
    R: { axis: 0, layer: 1, sign: -1, color: "#ff4d4d", normal: [1, 0, 0] },
    L: { axis: 0, layer: -1, sign: 1, color: "#ff9a1f", normal: [-1, 0, 0] }
  };
  function rotate(v, axis, angle) {
    const c = Math.cos(angle), s = Math.sin(angle), [x, y, z] = v;
    if (axis === 0) return [x, y * c - z * s, y * s + z * c];
    if (axis === 1) return [x * c + z * s, y, -x * s + z * c];
    return [x * c - y * s, x * s + y * c, z];
  }
  const gridCoordinate = value => Math.round(value) || 0;
  function parse(move) {
    if (typeof move !== "string" || !/^[URFDLB](?:'|2)?$/.test(move)) throw new Error(`Invalid cube move: ${move}`);
    const face = FACE[move[0]];
    return { ...face, angle: face.sign * Math.PI / 2 * (move.endsWith("2") ? 2 : move.endsWith("'") ? -1 : 1) };
  }
  function moves(algorithm) {
    const result = algorithm.trim() ? algorithm.trim().split(/\s+/) : [];
    result.forEach(parse);
    return result;
  }
  function inverse(sequence) {
    return [...sequence].reverse().map(move => {
      parse(move);
      return move.endsWith("2") ? move : move.endsWith("'") ? move[0] : `${move}'`;
    });
  }
  class Cube {
    constructor() { this.reset(); }
    reset(whiteOnTop = true) {
      this.stickers = [];
      Object.entries(FACE).forEach(([face, info]) => {
        const others = [0, 1, 2].filter(axis => axis !== info.axis);
        for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) {
          const position = [0, 0, 0];
          position[info.axis] = info.layer;
          position[others[0]] = a;
          position[others[1]] = b;
          this.stickers.push({ position, normal: [...info.normal], color: info.color, face });
        }
      });
      if (!whiteOnTop) this.stickers.forEach(sticker => {
        sticker.position = rotate(sticker.position, 2, Math.PI).map(gridCoordinate);
        sticker.normal = rotate(sticker.normal, 2, Math.PI).map(gridCoordinate);
      });
    }
    turn(move) {
      const { axis, layer, angle } = parse(move);
      this.stickers.forEach(sticker => {
        if (sticker.position[axis] === layer) {
          sticker.position = rotate(sticker.position, axis, angle).map(gridCoordinate);
          sticker.normal = rotate(sticker.normal, axis, angle).map(gridCoordinate);
        }
      });
      return this;
    }
    apply(sequence) { sequence.forEach(move => this.turn(move)); return this; }
    isSolved() {
      return Object.values(FACE).every(face => {
        const colors = this.stickers.filter(s => s.normal.every((n, i) => n === face.normal[i])).map(s => s.color);
        return colors.length === 9 && colors.every(color => color === colors[0]);
      });
    }
    signature() { return this.stickers.map(s => `${s.position.join(",")}:${s.normal.join(",")}`).join("|"); }
  }
  class Renderer {
    constructor(canvas, cube) {
      this.canvas = canvas;
      this.ctx = canvas.getContext("2d");
      this.cube = cube;
      this.yaw = -.58;
      this.pitch = .48;
      this.net = false;
      this.animation = null;
      this.caption = "";
      let drag = null;
      canvas.addEventListener("pointerdown", event => {
        if (this.net) return;
        drag = [event.clientX, event.clientY];
        canvas.setPointerCapture(event.pointerId);
      });
      canvas.addEventListener("pointermove", event => {
        if (!drag) return;
        this.yaw += (event.clientX - drag[0]) * .009;
        this.pitch = Math.max(-1.3, Math.min(1.3, this.pitch + (event.clientY - drag[1]) * .009));
        drag = [event.clientX, event.clientY];
        this.draw();
      });
      const endDrag = () => { drag = null; };
      canvas.addEventListener("pointerup", endDrag);
      canvas.addEventListener("pointercancel", endDrag);
      this.draw();
    }
    view(yaw = -.58, pitch = .48) { this.yaw = yaw; this.pitch = pitch; this.net = false; this.draw(); }
    transform(point) { return rotate(rotate(point, 1, this.yaw), 0, this.pitch); }
    draw() {
      const ctx = this.ctx, w = this.canvas.width, h = this.canvas.height;
      ctx.fillStyle = "#eef7ff";
      ctx.fillRect(0, 0, w, h);
      if (this.net) { this.drawNet(); this.drawCaption(); return; }
      const scale = Math.min(w * .118, h * .148) * (this.zoom || 1);
      const project = point => {
        const [x, y, z] = this.transform(point);
        const perspective = 8 / (8 - z);
        return [w / 2 + x * scale * perspective, h * .48 - y * scale * perspective, z];
      };
      ctx.save();
      ctx.translate(w / 2, h * .79);
      ctx.scale(1, .2);
      const gradient = ctx.createRadialGradient(0, 0, 10, 0, 0, scale * 2.2);
      gradient.addColorStop(0, "#243b3824"); gradient.addColorStop(1, "#243b3800");
      ctx.fillStyle = gradient; ctx.beginPath(); ctx.arc(0, 0, scale * 2.2, 0, Math.PI * 2); ctx.fill(); ctx.restore();
      const polygons = this.cube.stickers.map(sticker => {
        const n = sticker.normal;
        const axis = n.findIndex(value => value !== 0);
        const tangents = [0, 1, 2].filter(value => value !== axis);
        let normal = n;
        const points = [[-.46, -.46], [.46, -.46], [.46, .46], [-.46, .46]].map(([a, b]) => {
          let point = sticker.position.map((value, i) => value + n[i] * .505);
          point[tangents[0]] += a;
          point[tangents[1]] += b;
          if (this.animation && sticker.position[this.animation.axis] === this.animation.layer) point = rotate(point, this.animation.axis, this.animation.angle);
          return point;
        });
        if (this.animation && sticker.position[this.animation.axis] === this.animation.layer) normal = rotate(normal, this.animation.axis, this.animation.angle);
        const projected = points.map(project);
        const center = points.reduce((sum, p) => sum.map((v, i) => v + p[i] / 4), [0, 0, 0]);
        const cameraNormal = this.transform(normal), cameraCenter = this.transform(center);
        const visible = cameraNormal[0] * -cameraCenter[0] + cameraNormal[1] * -cameraCenter[1] + cameraNormal[2] * (8 - cameraCenter[2]) > 0;
        return { points: projected, color: sticker.color, depth: projected.reduce((sum, p) => sum + p[2], 0) / 4, visible };
      }).filter(p => p.visible).sort((a, b) => a.depth - b.depth);
      ctx.lineJoin = "round";
      polygons.forEach(polygon => {
        ctx.beginPath(); polygon.points.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.closePath();
        ctx.fillStyle = polygon.color; ctx.fill(); ctx.strokeStyle = "#293f39"; ctx.lineWidth = w * .011; ctx.stroke();
        ctx.strokeStyle = "#ffffff36"; ctx.lineWidth = 2; ctx.stroke();
      });
      this.drawCaption();
    }
    drawNet() {
      const ctx = this.ctx, w = this.canvas.width, h = this.canvas.height, unit = w / 15, ox = w / 2 - unit * 6, oy = h * .13;
      const layout = { U: [3, 0], L: [0, 3], F: [3, 3], R: [6, 3], B: [9, 3], D: [3, 6] };
      Object.entries(layout).forEach(([face, [x, y]]) => {
        const normal = FACE[face].normal;
        this.cube.stickers.filter(s => s.normal.every((n, i) => n === normal[i])).forEach(s => {
          const [px, py, pz] = s.position;
          const [col, row] = face === "F" ? [px + 1, 1 - py] : face === "B" ? [1 - px, 1 - py] : face === "R" ? [1 - pz, 1 - py] : face === "L" ? [pz + 1, 1 - py] : face === "U" ? [px + 1, pz + 1] : [px + 1, 1 - pz];
          ctx.fillStyle = s.color; ctx.fillRect(ox + (x + col) * unit + 3, oy + (y + row) * unit + 3, unit - 6, unit - 6);
          ctx.strokeStyle = "#293f39"; ctx.lineWidth = 3; ctx.strokeRect(ox + (x + col) * unit + 3, oy + (y + row) * unit + 3, unit - 6, unit - 6);
        });
        ctx.fillStyle = "#243b38"; ctx.font = `600 ${unit * .3}px sans-serif`; ctx.textAlign = "center";
        ctx.fillText(face, ox + (x + 1.5) * unit, oy + (y + 1.68) * unit);
      });
    }
    drawCaption() {
      const ctx = this.ctx, w = this.canvas.width, h = this.canvas.height;
      if (!this.caption) return;
      ctx.fillStyle = "#276751"; ctx.font = `600 ${w * .028}px sans-serif`; ctx.textAlign = "center";
      ctx.fillText(this.caption, w / 2, h * .95, w * .92);
    }
  }
  const api = { Cube, Renderer, FACE, rotate, parse, moves, inverse };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else root.CubeEngine = api;
})(typeof globalThis !== "undefined" ? globalThis : this);
