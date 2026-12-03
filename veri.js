// veri.js: İlan verilerini JSON kaynağından çeken ES modülü.
const ADRES = "ilanlar.json";

export async function ilanlariYukle() {
  const yanit = await fetch(ADRES);

  if (!yanit.ok) {
    throw new Error(`Sunucu hatası (${yanit.status})`);
  }

  return await yanit.json();
}