"use client";

import { usePathname } from "next/navigation";
import BlockLogo from "@/components/Logo";
import { isImmersivePortfolioPath } from "@/components/portfolio-section/shoots";

// На страницах с hero-блоком логотип рендерится внутри hero, поэтому в layout его скрываем
export default function SiteLogo() {
  const pathname = usePathname();

  if (isImmersivePortfolioPath(pathname)) {
    return null;
  }

  return <BlockLogo />;
}
