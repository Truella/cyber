import { PDFDocument, StandardFonts, rgb } from 'pdf-lib';

export async function buildCertificatePdf(opts: {
  displayName: string;
  score: string;
  code: string;
  date: string;
}): Promise<Uint8Array> {
  const doc = await PDFDocument.create();
  const page = doc.addPage([600, 400]);
  const font = await doc.embedFont(StandardFonts.HelveticaBold);
  const regular = await doc.embedFont(StandardFonts.Helvetica);
  page.drawText('PhishWise — Certificate of Completion', {
    x: 60,
    y: 340,
    size: 20,
    font,
    color: rgb(0, 0, 0),
  });
  page.drawText(`Awarded to: ${opts.displayName}`, { x: 60, y: 300, size: 14, font: regular });
  page.drawText(`Score: ${opts.score}`, { x: 60, y: 278, size: 12, font: regular });
  page.drawText(`Date: ${opts.date}`, { x: 60, y: 260, size: 12, font: regular });
  page.drawText(`Code: ${opts.code}`, { x: 60, y: 242, size: 12, font: regular });
  page.drawText('Certificate of completion, non-credit, not accredited by any institution.', {
    x: 60,
    y: 210,
    size: 10,
    font: regular,
  });
  page.drawText('Verify at /verify/[code].', { x: 60, y: 194, size: 10, font: regular });
  return doc.save();
}

export function makeCode(): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let out = '';
  const bytes = crypto.getRandomValues(new Uint8Array(8));
  for (const b of bytes) out += chars[b % chars.length];
  return out;
}
