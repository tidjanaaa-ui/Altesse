/**
 * Renders a genuine high-resolution 1600×2000 PNG keepsake card
 * dedicated to Mame Anna Diop ("Altesse") for New Year 2027.
 */

export async function downloadKeepsakeCard(): Promise<void> {
  if (typeof document === 'undefined') return;

  // Wait for custom fonts if available so the keepsake card uses luxury typography.
  if (document.fonts && document.fonts.ready) {
    try {
      await document.fonts.ready;
    } catch {
      // Continue gracefully with fallback serifs.
    }
  }

  const width = 1600;
  const height = 2000;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  // 1. Deep velvet midnight gradient backdrop
  const bg = ctx.createRadialGradient(width / 2, height * 0.28, 80, width / 2, height * 0.5, height * 0.8);
  bg.addColorStop(0, '#131829');
  bg.addColorStop(0.55, '#0B0F1C');
  bg.addColorStop(1, '#070A12');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, width, height);

  // Subtle ambient burgundy halo
  const halo = ctx.createRadialGradient(width / 2, height * 0.48, 30, width / 2, height * 0.48, 520);
  halo.addColorStop(0, 'rgba(127, 45, 58, 0.22)');
  halo.addColorStop(1, 'rgba(127, 45, 58, 0)');
  ctx.fillStyle = halo;
  ctx.fillRect(0, 0, width, height);

  // 2. Deterministic subtle starfield (zero Math.random)
  for (let i = 0; i < 84; i += 1) {
    const sx = ((i * 197 + 131) % 1480) + 60;
    const sy = ((i * 313 + 97) % 1860) + 70;
    const sr = i % 7 === 0 ? 2.4 : i % 3 === 0 ? 1.6 : 1.1;
    const alpha = 0.25 + (i % 5) * 0.14;
    ctx.beginPath();
    ctx.arc(sx, sy, sr, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(228, 196, 124, ${alpha.toFixed(2)})`;
    ctx.fill();
  }

  // 3. Double antique gold ornamental border
  ctx.strokeStyle = 'rgba(201, 164, 92, 0.72)';
  ctx.lineWidth = 3;
  ctx.strokeRect(86, 86, width - 172, height - 172);

  ctx.strokeStyle = 'rgba(201, 164, 92, 0.36)';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(108, 108, width - 216, height - 216);

  // Corner diamonds
  const corners = [
    [108, 108],
    [width - 108, 108],
    [108, height - 108],
    [width - 108, height - 108],
  ];
  ctx.fillStyle = '#E4C47C';
  corners.forEach(([cx, cy]) => {
    ctx.beginPath();
    ctx.moveTo(cx, cy - 12);
    ctx.lineTo(cx + 12, cy);
    ctx.lineTo(cx, cy + 12);
    ctx.lineTo(cx - 12, cy);
    ctx.closePath();
    ctx.fill();
  });

  // 4. Engraved top kicker
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = 'rgba(228, 196, 124, 0.88)';
  ctx.font = '500 28px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('SÉNÉGAL  ·  1ER & 5 JANVIER 2027', width / 2, 260);

  // Thin rule
  ctx.strokeStyle = 'rgba(201, 164, 92, 0.55)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(width / 2 - 140, 315);
  ctx.lineTo(width / 2 + 140, 315);
  ctx.stroke();

  // 5. Large gold year
  const goldGrad = ctx.createLinearGradient(width / 2 - 220, 420, width / 2 + 220, 620);
  goldGrad.addColorStop(0, '#C9A45C');
  goldGrad.addColorStop(0.5, '#F2DBA0');
  goldGrad.addColorStop(1, '#B89042');
  ctx.fillStyle = goldGrad;
  ctx.font = '600 220px "Cormorant Garamond", Georgia, serif';
  ctx.fillText('2027', width / 2, 520);

  // 6. Script salutation
  ctx.fillStyle = '#FBF9F5';
  ctx.font = '400 84px "Pinyon Script", Georgia, serif';
  ctx.fillText('Pour mon Altesse,', width / 2, 730);

  // 7. Name in display serif
  ctx.fillStyle = '#E4C47C';
  ctx.font = '500 108px "Cormorant Garamond", Georgia, serif';
  ctx.fillText('Mame Anna Diop', width / 2, 855);

  // Thin divider with central burgundy jewel
  ctx.strokeStyle = 'rgba(201, 164, 92, 0.5)';
  ctx.beginPath();
  ctx.moveTo(width / 2 - 220, 960);
  ctx.lineTo(width / 2 - 26, 960);
  ctx.moveTo(width / 2 + 26, 960);
  ctx.lineTo(width / 2 + 220, 960);
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(width / 2, 960, 8, 0, Math.PI * 2);
  ctx.fillStyle = '#7F2D3A';
  ctx.fill();
  ctx.strokeStyle = '#E4C47C';
  ctx.lineWidth = 2;
  ctx.stroke();

  // 8. Poetic dedication body (no em-dashes)
  const lines = [
    'Que cette nouvelle année s’ouvre devant toi',
    'avec la douceur des alizés de janvier,',
    'la noblesse de la téranga',
    'et la bénédiction de l’hivernage futur.',
    '',
    'Puisses-tu toujours garder ce cœur pur,',
    'cet esprit brillant et ce sourire rare',
    'qui transforment chaque jour ordinaire',
    'en un souvenir précieux.',
    '',
    'Joyeux Nouvel An 2027',
    'et merveilleux anniversaire du 5 janvier.',
  ];

  ctx.font = 'italic 42px "Lora", Georgia, serif';
  let y = 1110;
  lines.forEach((line, index) => {
    if (line === '') {
      y += 28;
      return;
    }
    ctx.fillStyle = index >= 10 ? '#E4C47C' : 'rgba(251, 249, 245, 0.90)';
    ctx.fillText(line, width / 2, y);
    y += 62;
  });

  // 9. Bottom wax seal emblem
  const sealY = 1725;
  const sealGrad = ctx.createRadialGradient(width / 2 - 18, sealY - 22, 8, width / 2, sealY, 68);
  sealGrad.addColorStop(0, '#F5DD9E');
  sealGrad.addColorStop(0.55, '#C9A45C');
  sealGrad.addColorStop(1, '#7D5A1C');
  ctx.beginPath();
  ctx.arc(width / 2, sealY, 62, 0, Math.PI * 2);
  ctx.fillStyle = sealGrad;
  ctx.fill();

  ctx.beginPath();
  ctx.arc(width / 2, sealY, 48, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(72, 48, 12, 0.62)';
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.fillStyle = '#3B2608';
  ctx.font = '600 32px "Cormorant Garamond", Georgia, serif';
  ctx.fillText('2027', width / 2, sealY + 2);

  // Signature line
  ctx.fillStyle = 'rgba(228, 196, 124, 0.72)';
  ctx.font = '400 24px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('CARTE SOUVENIR  ·  MAME ANNA DIOP', width / 2, 1850);

  // Trigger download
  const dataUrl = canvas.toDataURL('image/png');
  const link = document.createElement('a');
  link.href = dataUrl;
  link.download = 'Mame-Anna-Diop-Altesse-2027.png';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
