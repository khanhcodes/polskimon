// Warsaw Old Town — minh họa SVG vẽ tay theo phong cách tranh phố cổ:
// nhà mái đỏ, tháp xanh ngọc, nền kem ấm. Dùng làm hero cho landing + dashboard.
export default function WarsawHero({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 1200 420"
      role="img"
      aria-label="Minh họa phố cổ Warsaw: nhà mái đỏ và tháp xanh ngọc"
      className={className}
      preserveAspectRatio="xMidYMid slice"
    >
      <rect width="1200" height="420" fill="#F3EDE2" />
      {/* mặt trời + mây */}
      <circle cx="1020" cy="80" r="42" fill="#E8DDAE" />
      <g fill="#FFFFFF" opacity="0.7">
        <ellipse cx="180" cy="70" rx="70" ry="18" />
        <ellipse cx="240" cy="58" rx="50" ry="14" />
        <ellipse cx="820" cy="52" rx="80" ry="16" />
      </g>
      {/* cây xa */}
      <g fill="#A5B49D" opacity="0.55">
        <circle cx="60" cy="330" r="55" />
        <circle cx="1150" cy="320" r="60" />
        <circle cx="700" cy="350" r="40" />
      </g>
      {/* cột Sigismund */}
      <g>
        <rect x="588" y="300" width="24" height="26" fill="#D9D2C2" />
        <rect x="580" y="286" width="40" height="16" fill="#C9C0AC" />
        <rect x="595" y="120" width="10" height="168" fill="#EFE9DB" />
        <rect x="590" y="108" width="20" height="14" fill="#D9D2C2" />
        <ellipse cx="600" cy="96" rx="14" ry="16" fill="#263B32" />
        <rect x="598" y="66" width="4" height="18" fill="#263B32" />
      </g>
      {/* dãy nhà trái — mái đỏ */}
      <g>
        <rect x="40" y="250" width="150" height="120" fill="#E07856" />
        <polygon points="40,250 115,200 190,250" fill="#C8463B" />
        <rect x="70" y="280" width="26" height="34" fill="#F7F5F0" />
        <rect x="130" y="280" width="26" height="34" fill="#F7F5F0" />
        <rect x="70" y="330" width="26" height="40" fill="#263B32" />
        <rect x="200" y="270" width="130" height="100" fill="#E8DDAE" />
        <polygon points="200,270 265,225 330,270" fill="#C8463B" />
        <rect x="225" y="292" width="24" height="30" fill="#F7F5F0" />
        <rect x="280" y="292" width="24" height="30" fill="#F7F5F0" />
        <rect x="340" y="290" width="120" height="80" fill="#A5B49D" />
        <polygon points="340,290 400,250 460,290" fill="#C8463B" />
        <rect x="365" y="310" width="22" height="28" fill="#F7F5F0" />
        <rect x="415" y="310" width="22" height="28" fill="#F7F5F0" />
      </g>
      {/* lâu đài / nhà thờ — tháp xanh ngọc */}
      <g>
        <rect x="640" y="240" width="420" height="130" fill="#D96A55" />
        <polygon points="640,240 850,180 1060,240" fill="#B3402F" />
        {/* tháp chính */}
        <rect x="700" y="90" width="64" height="160" fill="#E07856" />
        <polygon points="692,92 732,30 772,92" fill="#3E7A6E" />
        <rect x="728" y="8" width="6" height="26" fill="#263B32" />
        <circle cx="732" cy="130" r="16" fill="#E8DDAE" />
        <circle cx="732" cy="130" r="11" fill="#263B32" />
        <rect x="716" y="170" width="12" height="18" fill="#F7F5F0" />
        <rect x="738" y="170" width="12" height="18" fill="#F7F5F0" />
        {/* tháp phụ */}
        <rect x="950" y="140" width="46" height="110" fill="#E07856" />
        <polygon points="944,142 973,92 1002,142" fill="#3E7A6E" />
        <rect x="970" y="74" width="5" height="20" fill="#263B32" />
        {/* cửa sổ lâu đài */}
        {[680, 740, 800, 860, 920, 990].map((x) => (
          <rect key={x} x={x} y="280" width="18" height="30" fill="#F7F5F0" />
        ))}
        <rect x="830" y="320" width="40" height="50" fill="#263B32" />
      </g>
      {/* đường */}
      <rect x="0" y="370" width="1200" height="50" fill="#E3D9C4" />
      <g fill="#C8463B" opacity="0.35">
        <circle cx="200" cy="395" r="4" />
        <circle cx="500" cy="388" r="4" />
        <circle cx="900" cy="398" r="4" />
      </g>
    </svg>
  );
}
