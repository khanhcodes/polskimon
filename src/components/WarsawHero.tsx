// Warsaw Old Town — ảnh raster thật (cắt từ ảnh phố cổ Warsaw người dùng
// đã gửi), thay cho bản SVG vẽ tay trước đây. Dùng làm banner hero cho
// landing + dashboard.
import Image from "next/image";

export default function WarsawHero({ className = "" }: { className?: string }) {
  return (
    <div className={`relative ${className}`}>
      <Image
        src="/warsaw-banner.png"
        alt="Minh họa phố cổ Warsaw: nhà mái đỏ và tháp xanh ngọc"
        fill
        className="object-cover"
        sizes="(max-width: 1152px) 100vw, 1152px"
      />
    </div>
  );
}
