const mesajlar = items.map((item, index) => {
  const metin = item.json.text || item.json.output || JSON.stringify(item.json);
  return `🔹 *Haber ${index + 1}*\n${metin}`;
});

return [
  {
    json: {
      rapor: `📰 *GÜNCEL HABER ÖZETLERİ*\n\n${mesajlar.join("\n\n---\n\n")}`
    }
  }
];
