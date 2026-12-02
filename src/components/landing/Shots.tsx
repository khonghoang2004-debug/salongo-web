import { useLocale } from "next-intl";
import { SHOTS, localizeSrc, type Shot, type ShotId } from "@/lib/media";

/** Ảnh app máy tính trong khung cửa sổ mảnh (3 chấm), không dùng khung laptop. */
export function DesktopShot({ id, ...rest }: { id: ShotId; alt: string; priority?: boolean; className?: string }) {
  const s = SHOTS[id];
  return <DeviceDesktop src={s.desktop} width={s.dw} height={s.dh} {...rest} />;
}

/** Cùng khung cửa sổ, nhận thẳng một ảnh (dùng cho ảnh xem trước mẫu website). */
export function DeviceDesktop({
  src,
  width,
  height,
  alt,
  priority = false,
  className = "",
}: {
  src: string;
  width: number;
  height: number;
  alt: string;
  priority?: boolean;
  className?: string;
}) {
  const locale = useLocale();
  return (
    <figure className={`x-shot ${className}`}>
      <div className="flex h-7 items-center gap-1.5 border-b border-black/[0.06] bg-porcelain px-3" aria-hidden>
        <span className="size-2.5 rounded-full bg-[#E7E5E4]" />
        <span className="size-2.5 rounded-full bg-[#E7E5E4]" />
        <span className="size-2.5 rounded-full bg-[#E7E5E4]" />
      </div>
      <img
        src={localizeSrc(src, locale)}
        alt={alt}
        width={width}
        height={height}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : undefined}
        decoding="async"
        className="block h-auto w-full"
      />
    </figure>
  );
}

/**
 * Ảnh app điện thoại trong khung máy thật (kiểu iPhone 15/16): viền mảnh, góc đồng tâm (bo trong = bo ngoài − viền),
 * Dynamic Island, thanh trạng thái, nút cạnh. Kích thước theo bề rộng khung (container query) nên đúng ở mọi cỡ.
 * `crop`: chỉ nửa trên của máy (dùng trong thẻ có chiều cao cố định).
 */
export function PhoneShot({ id, ...rest }: { id: ShotId; alt: string; priority?: boolean; className?: string; crop?: boolean }) {
  return <DevicePhone shot={SHOTS[id]} {...rest} />;
}

/** Cùng khung máy, nhận thẳng một Shot (dùng ở trang Tính năng / Giải pháp / Gói Bàn). */
export function DevicePhone({ shot: s, alt, priority = false, className = "", crop = false }: { shot: Shot; alt: string; priority?: boolean; className?: string; crop?: boolean }) {
  const locale = useLocale();
  return (
    <figure className={`x-phone ${crop ? "x-phone-crop" : ""} ${className}`}>
      <div className="x-phone-body">
        <div className="x-phone-screen">
          <div className="x-phone-status" aria-hidden>
            <span>9:41</span>
            <span className="x-phone-battery" />
          </div>
          <img
            src={localizeSrc(s.phone, locale)}
            alt={alt}
            width={s.pw}
            height={s.ph}
            loading={priority ? "eager" : "lazy"}
            fetchPriority={priority ? "high" : undefined}
            decoding="async"
            className="block h-auto w-full"
          />
          <span className="x-phone-island" aria-hidden />
        </div>
      </div>
    </figure>
  );
}
