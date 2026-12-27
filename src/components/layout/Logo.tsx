import Image from "next/image";
import Link from "next/link";

/** Mir Web Solutions logo: icon + wordmark. Blue version in light mode, white in dark mode. */
export default function Logo() {
  return (
    <Link href="/" aria-label="Mir Web Solutions home" className="flex shrink-0 items-center gap-2">
      <Image src="/images/logo/mark-color.png" alt="" width={126} height={160} priority className="h-[34px] w-auto dark:hidden" />
      <Image src="/images/logo/mark-white.png" alt="" width={126} height={160} priority className="hidden h-[34px] w-auto dark:block" />
      <Image
        src="/images/logo/wordmark-color.png"
        alt="Mir Web Solutions — Your Growth Partner"
        width={835}
        height={140}
        priority
        className="h-[27px] w-auto dark:hidden"
      />
      <Image
        src="/images/logo/wordmark-white.png"
        alt="Mir Web Solutions — Your Growth Partner"
        width={835}
        height={140}
        priority
        className="hidden h-[27px] w-auto dark:block"
      />
    </Link>
  );
}
