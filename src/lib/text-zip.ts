// Small UTF-8 text archives. Use STORED entries in the browser and optional
// raw DEFLATE when building the shared kit in Node. Fixed DOS date 1980-01-01.
function checksum(data: Uint8Array) {
  let sum = -1;
  for (const byte of data) {
    sum ^= byte;
    for (let i = 0; i < 8; i++) sum = (sum >>> 1) ^ (sum & 1 ? 0xedb88320 : 0);
  }
  return ~sum >>> 0;
}

export function textZip(files: ReadonlyMap<string, string>, compress?: (data: Uint8Array) => Uint8Array) {
  const encoder = new TextEncoder();
  const entries: Uint8Array[] = [];
  const index: Uint8Array[] = [];
  let offset = 0,
    size = 0;
  for (const [path, text] of files) {
    const name = encoder.encode(path);
    const data = encoder.encode(text);
    const body = compress ? compress(data) : data;
    const header = new Uint8Array(30);
    const h = new DataView(header.buffer);
    h.setUint32(0, 0x04034b50, true);
    h.setUint16(4, 20, true);
    h.setUint16(6, 0x800, true);
    h.setUint16(8, compress ? 8 : 0, true);
    h.setUint16(12, 33, true);
    h.setUint32(14, checksum(data), true);
    h.setUint32(18, body.length, true);
    h.setUint32(22, data.length, true);
    h.setUint16(26, name.length, true);
    const record = new Uint8Array(46);
    const r = new DataView(record.buffer);
    r.setUint32(0, 0x02014b50, true);
    r.setUint16(4, 20, true);
    record.set(header.subarray(4), 6);
    r.setUint32(42, offset, true);
    entries.push(header, name, body);
    index.push(record, name);
    offset += header.length + name.length + body.length;
    size += record.length + name.length;
  }
  const archive = new Uint8Array(offset + size + 22);
  const end = new DataView(archive.buffer, offset + size);
  end.setUint32(0, 0x06054b50, true);
  end.setUint16(8, files.size, true);
  end.setUint16(10, files.size, true);
  end.setUint32(12, size, true);
  end.setUint32(16, offset, true);
  let pos = 0;
  for (const part of [...entries, ...index]) {
    archive.set(part, pos);
    pos += part.length;
  }
  return archive;
}
