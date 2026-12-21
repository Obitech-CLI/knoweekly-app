"use client";

import { usePathname, useRouter } from "next/navigation";
import { AppTheme } from "./Theme";
import { ChevronLeft } from "lucide-react";
import Image from "next/image";
import Logo from "@/public/Logo.png";

export function Header() {
  const router = useRouter();
  const pathname = usePathname();

  const goHome = () => {
    if (
      pathname === "/admin/manage-blogs" ||
      pathname === "/admin/create-blogs" ||
      pathname === "/admin/dashboard"
    ) {
      router.replace("/admin/dashboard");
    } else {
      router.replace("/");
    }
  };

  return (
    <header>
      <div>
        <div>
          {pathname === "/news-discoveries" && (
            <>
              <button type="button" onClick={() => router.back()}>
                <ChevronLeft size={35} />
              </button>
            </>
          )}
          {pathname === "/contact-us" ||
          pathname === "/about-us" ||
          pathname === "/disclaimer" ||
          pathname === "/editorial-policy" ||
          pathname === "/copyright-policy" ||
          pathname === "/privacy-policy" ||
          pathname === "/terms-service" ? (
            <>
              <button type="button" onClick={() => router.back()}>
                <ChevronLeft size={35} />
              </button>
            </>
          ) : null}
          {pathname === "/admin/create-blogs" && (
            <>
              <button type="button" onClick={() => router.back()}>
                <ChevronLeft size={35} />
              </button>
            </>
          )}
          {pathname === "/admin/manage-blogs" && (
            <>
              <button type="button" onClick={() => router.back()}>
                <ChevronLeft size={35} />
              </button>
            </>
          )}

          <Image alt="" src={Logo} height={80} width={160} onClick={goHome} />
        </div>
      </div>
      <AppTheme />
    </header>
  );
}
