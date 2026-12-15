// Drawn artwork passed to the template as images, so the site needs no stock photos.
const uri = (svg: string) => "data:image/svg+xml;utf8," + encodeURIComponent(svg)

/** The illustrated avatar, on a soft backdrop, framed for the portrait slots. */
export const portrait = uri(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 480">
<rect width="400" height="480" fill="#d9dce6"/>
<circle cx="200" cy="210" r="150" fill="#c4c9dc"/>
<g transform="translate(80 120)">
<path d="M62 360 L66 192 C68 162 90 144 120 144 C150 144 172 162 174 192 L178 360 Z" fill="#3b4cc0"/>
<path d="M96 148 Q120 176 144 148" fill="none" stroke="#2a378f" stroke-width="5" stroke-linecap="round"/>
<path d="M110 160 L108 188 M130 160 L132 188" stroke="#ecebe7" stroke-width="3" stroke-linecap="round"/>
<rect x="109" y="126" width="22" height="22" rx="6" fill="#a9704f"/>
<ellipse cx="78" cy="98" rx="7" ry="10" fill="#a9704f"/><ellipse cx="162" cy="98" rx="7" ry="10" fill="#a9704f"/>
<ellipse cx="120" cy="92" rx="42" ry="46" fill="#c68a63"/>
<path d="M78 92 C74 52 98 36 124 38 C152 40 168 60 162 90 C158 74 146 64 130 66 C116 58 96 64 88 78 C84 82 80 86 78 92 Z" fill="#1f1b1e"/>
<circle cx="103" cy="98" r="13" fill="rgba(255,255,255,.3)" stroke="#242426" stroke-width="3"/>
<circle cx="139" cy="98" r="13" fill="rgba(255,255,255,.3)" stroke="#242426" stroke-width="3"/>
<path d="M116 97 Q121 93 126 97" fill="none" stroke="#242426" stroke-width="3"/>
<circle cx="104" cy="99" r="3.2" fill="#242426"/><circle cx="138" cy="99" r="3.2" fill="#242426"/>
<path d="M94 78 L110 76 M132 76 L148 78" stroke="#1f1b1e" stroke-width="3.5" stroke-linecap="round"/>
<path d="M107 120 Q121 132 135 120" fill="none" stroke="#242426" stroke-width="3" stroke-linecap="round"/>
<path d="M78 180 Q60 222 86 252" fill="none" stroke="#3b4cc0" stroke-width="24" stroke-linecap="round"/>
<g transform="rotate(-6 122 250)"><rect x="88" y="226" width="68" height="46" rx="6" fill="#242426"/>
<rect x="94" y="232" width="56" height="34" rx="3" fill="#f4f3ef"/>
<rect x="100" y="252" width="8" height="10" fill="#7d84ef"/><rect x="112" y="246" width="8" height="16" fill="#7d84ef"/>
<rect x="124" y="240" width="8" height="22" fill="#3b4cc0"/><rect x="136" y="236" width="8" height="26" fill="#242426"/></g>
<circle cx="90" cy="254" r="10" fill="#c68a63"/>
<path d="M166 182 Q196 162 200 122" fill="none" stroke="#3b4cc0" stroke-width="24" stroke-linecap="round"/>
<circle cx="201" cy="108" r="12" fill="#c68a63"/>
<path d="M193 98 L191 90 M201 96 L201 87 M209 98 L211 90" stroke="#c68a63" stroke-width="5" stroke-linecap="round"/>
</g></svg>`)

type Scene = "pipeline" | "chat" | "dashboard" | "documents"

/** A tall poster-like picture in two tones of the project's accent, sized for a phone screen. */
function scene(kind: Scene, bg: string, fg: string, light: string, variant: number): string {
  const tilt = variant === 0 ? "" : ` transform="rotate(${variant === 1 ? -8 : 7} 260 520)"`
  let body = ""
  if (kind === "pipeline") {
    const nodes = [240, 520, 800]
    body = `<path d="M260 140 V900" stroke="${light}" stroke-width="22" stroke-linecap="round"/>` +
      nodes.map((y, i) => `<rect x="150" y="${y - 70}" width="220" height="140" rx="28" fill="${i === 1 ? fg : bg}" stroke="${light}" stroke-width="10"/>` +
        `<rect x="190" y="${y - 20}" width="${80 + i * 30}" height="16" rx="8" fill="${light}"/><rect x="190" y="${y + 12}" width="${60 + i * 20}" height="16" rx="8" fill="${light}" opacity=".6"/>`).join("") +
      [380, 660].map((y) => `<circle cx="260" cy="${y}" r="20" fill="${fg}"/>`).join("")
  } else if (kind === "chat") {
    const rows = [[60, 200, 300, false], [180, 360, 260, true], [60, 560, 340, false], [220, 760, 220, true]] as const
    body = rows.map(([x, y, w, me]) => `<rect x="${x}" y="${y}" width="${w}" height="130" rx="44" fill="${me ? fg : light}"/>` +
      `<rect x="${x + 40}" y="${y + 40}" width="${w - 110}" height="16" rx="8" fill="${me ? light : bg}" opacity=".8"/>` +
      `<rect x="${x + 40}" y="${y + 74}" width="${w - 160}" height="16" rx="8" fill="${me ? light : bg}" opacity=".5"/>`).join("")
  } else if (kind === "dashboard") {
    const bars = [260, 420, 330, 560, 470, 640]
    body = `<rect x="50" y="150" width="420" height="200" rx="32" fill="${light}"/>` +
      `<path d="M90 300 C170 290 200 220 270 230 S380 190 430 180" fill="none" stroke="${fg}" stroke-width="12" stroke-linecap="round"/>` +
      bars.map((h, i) => `<rect x="${70 + i * 66}" y="${960 - h}" width="44" height="${h}" rx="14" fill="${i === 3 ? fg : light}"/>`).join("")
  } else {
    body = [0, 1, 2].map((i) => `<g transform="rotate(${(i - 1) * 8} 260 420)"><rect x="${110 + i * 20}" y="${180 + i * 30}" width="280" height="360" rx="26" fill="${i === 2 ? light : bg}" stroke="${light}" stroke-width="8"/>` +
      [0, 1, 2, 3].map((k) => `<rect x="${150 + i * 20}" y="${240 + i * 30 + k * 50}" width="${180 - k * 24}" height="14" rx="7" fill="${i === 2 ? bg : light}" opacity=".7"/>`).join("") + `</g>`).join("") +
      Array.from({ length: 18 }, (_, k) => `<circle cx="${80 + (k % 6) * 72}" cy="${700 + Math.floor(k / 6) * 80}" r="${k % 4 === 1 ? 18 : 10}" fill="${k % 4 === 1 ? fg : light}"/>`).join("")
  }
  return uri(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 520 1040"><rect width="520" height="1040" fill="${bg}"/><g${tilt}>${body}</g></svg>`)
}

export const sceneSet = (kind: Scene, bg: string, fg: string, light: string) => [0, 1, 2].map((v) => scene(kind, bg, fg, light, v))
