export type StayReceipt = {
  reference: string;
  accommodation: string;
  guests: string;
  checkIn: string;
  checkOut: string;
};

const key = 'rohrbach.booking-receipts.v1';

export function readReceipts(): StayReceipt[] {
  try {
    const rows: unknown = JSON.parse(sessionStorage.getItem(key) || '[]');
    if (!Array.isArray(rows)) return [];
    return rows.filter(row => row && ['reference', 'accommodation', 'guests', 'checkIn', 'checkOut']
      .every(field => typeof row[field] === 'string'));
  } catch { return []; }
}

export function saveReceipt(receipt: StayReceipt) {
  try {
    const rows = readReceipts().filter(row => row.reference !== receipt.reference);
    sessionStorage.setItem(key, JSON.stringify([receipt, ...rows].slice(0, 25)));
  } catch { /* The booking receipt is also shown on the form. */ }
}

export const resortPhone = '+639971966647';
export const directions = 'https://www.google.com/maps/search/?api=1&query=9.709224002595732%2C122.38115004232877';
