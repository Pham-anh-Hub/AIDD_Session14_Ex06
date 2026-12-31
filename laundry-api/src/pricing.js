// Tính tiền đơn giặt và dòng hóa đơn in ở quầy.
// Viết từ 2024, sửa nhiều lần theo bảng giá dán ở quầy. Chưa có test.
// d = { service, kg, item_count, rush, member }
const { vnd } = require('./utils/money');

const KG_PRICE_TABLE = {
  wash_dry: { label: 'Giặt sấy', minKg: 3, rate: 15000, rushPercent: 50 },
  wash_iron: { label: 'Giặt ủi', minKg: 3, rate: 25000, rushPercent: 50 },
  iron: { label: 'Ủi', minKg: 2, rate: 12000, rushPercent: 30 },
};

function normalizeKg(kg, minKg) {
  const clamped = kg < minKg ? minKg : kg;
  return Math.ceil(clamped * 2) / 2;
}

function applyAdjustments(baseTotal, quantity, d, rushPercent) {
  let total = baseTotal;
  if (d.member && quantity > 5) total = total - total * 10 / 100;
  if (d.rush) total = total + total * rushPercent / 100;
  return Math.round(total / 1000) * 1000;
}

function calculatePrice(d) {
  if (Object.hasOwn(KG_PRICE_TABLE, d.service)) {
    const spec = KG_PRICE_TABLE[d.service];
    const kg = normalizeKg(d.kg, spec.minKg);
    return applyAdjustments(kg * spec.rate, kg, d, spec.rushPercent);
  }
  if (d.service === 'dry_clean') {
    const itemCount = d.item_count || 0;
    return applyAdjustments(itemCount * 60000, itemCount, d, 50);
  }
  return -1;
}

function invoiceLine(d) {
  var line = '';
  var kg = d.kg;
  if (Object.hasOwn(KG_PRICE_TABLE, d.service)) {
    var spec = KG_PRICE_TABLE[d.service];
    kg = normalizeKg(kg, spec.minKg);
    line = spec.label + ' ' + String(kg).replace('.', ',') + ' kg x ' + vnd(spec.rate);
    if (d.member && kg > 5) line = line + ', thành viên -10%';
    if (d.rush) line = line + ', gấp +' + spec.rushPercent + '%';
    line = line + ' = ' + vnd(calculatePrice(d));
    return line;
  }
  if (d.service === 'dry_clean') {
    var itemCount = d.item_count;
    if (!itemCount) itemCount = 0;
    line = 'Giặt khô ' + itemCount + ' món x ' + vnd(60000);
    if (d.member && itemCount > 5) line = line + ', thành viên -10%';
    if (d.rush) line = line + ', gấp +50%';
    line = line + ' = ' + vnd(calculatePrice(d));
    return line;
  }
  return 'Dịch vụ không rõ: ' + d.service;
}

module.exports = { calculatePrice, invoiceLine };
