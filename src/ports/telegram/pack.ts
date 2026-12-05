// A zip and a PNG writer that compress nothing, so they need no zlib and run the same in Node, a browser and
// a Worker: zip members are stored as they are, and the PNG's pixel data is a zlib stream of stored blocks.

const CRC = new Uint32Array(256).map((_, n) => {
  let c = n;
  for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  return c >>> 0;
});

export function crc32(data: Uint8Array): number {
  let c = 0xffffffff;
  for (const b of data) c = CRC[(c ^ b) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}

function adler32(data: Uint8Array): number {
  let a = 1, b = 0;
  for (const v of data) { a = (a + v) % 65521; b = (b + a) % 65521; }
  return ((b << 16) | a) >>> 0;
}

function concat(parts: Uint8Array[]): Uint8Array {
  const out = new Uint8Array(parts.reduce((n, p) => n + p.length, 0));
  let at = 0;
  for (const p of parts) { out.set(p, at); at += p.length; }
  return out;
}

const le16 = (v: number) => [v & 0xff, (v >>> 8) & 0xff];
const le32 = (v: number) => [v & 0xff, (v >>> 8) & 0xff, (v >>> 16) & 0xff, (v >>> 24) & 0xff];
const be32 = (v: number) => [(v >>> 24) & 0xff, (v >>> 16) & 0xff, (v >>> 8) & 0xff, v & 0xff];

/** A zlib stream of stored deflate blocks, at most 65535 bytes each. */
export function zlibStored(data: Uint8Array): Uint8Array {
  const parts: Uint8Array[] = [new Uint8Array([0x78, 0x01])];
  let at = 0;
  do {
    const n = Math.min(65535, data.length - at), last = at + n >= data.length;
    parts.push(new Uint8Array([last ? 1 : 0, ...le16(n), ...le16(~n & 0xffff)]), data.subarray(at, at + n));
    at += n;
  } while (at < data.length);
  parts.push(new Uint8Array(be32(adler32(data))));
  return concat(parts);
}

/** A PNG of one flat colour (#rrggbb), 8-bit RGB. */
export function png(w: number, h: number, colour: string): Uint8Array {
  const chunk = (tag: string, data: Uint8Array) => {
    const body = concat([new TextEncoder().encode(tag), data]);
    return concat([new Uint8Array(be32(data.length)), body, new Uint8Array(be32(crc32(body)))]);
  };
  const px = [1, 3, 5].map((i) => parseInt(colour.slice(i, i + 2), 16));
  const row = new Uint8Array(1 + 3 * w); // a filter byte (0: none), then the pixels
  for (let x = 0; x < w; x++) row.set(px, 1 + 3 * x);
  const raw = new Uint8Array(row.length * h);
  for (let y = 0; y < h; y++) raw.set(row, y * row.length);
  return concat([
    new Uint8Array([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
    chunk("IHDR", new Uint8Array([...be32(w), ...be32(h), 8, 2, 0, 0, 0])),
    chunk("IDAT", zlibStored(raw)),
    chunk("IEND", new Uint8Array(0)),
  ]);
}

/** A zip of the given members, stored, with a fixed date (1980-01-01) so the same input gives the same bytes. */
export function zip(members: { name: string; data: Uint8Array }[]): Uint8Array {
  const DATE = (1 << 5) | 1, TIME = 0, MODE = (0o644 << 16) >>> 0;
  const locals: Uint8Array[] = [], central: Uint8Array[] = [];
  let offset = 0;
  for (const m of members) {
    const name = new TextEncoder().encode(m.name), crc = crc32(m.data), size = m.data.length;
    // version needed 2.0, no flags, method 0 (stored), time, date, crc, both sizes, name length, no extra field
    const fields = [...le16(20), ...le16(0), ...le16(0), ...le16(TIME), ...le16(DATE), ...le32(crc), ...le32(size), ...le32(size), ...le16(name.length), ...le16(0)];
    const local = concat([new Uint8Array([0x50, 0x4b, 0x03, 0x04, ...fields]), name, m.data]);
    // made by Unix (3), version 2.0; then no comment, disk 0, no internal attributes, the file mode, the offset
    central.push(concat([new Uint8Array([0x50, 0x4b, 0x01, 0x02, ...le16((3 << 8) | 20), ...fields,
      ...le16(0), ...le16(0), ...le16(0), ...le32(MODE), ...le32(offset)]), name]));
    locals.push(local);
    offset += local.length;
  }
  const dir = concat(central), n = members.length;
  const end = new Uint8Array([0x50, 0x4b, 0x05, 0x06, ...le16(0), ...le16(0), ...le16(n), ...le16(n),
    ...le32(dir.length), ...le32(offset), ...le16(0)]);
  return concat([...locals, dir, end]);
}
