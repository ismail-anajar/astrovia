"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/admin", label: "Dashboard" },
  { href: "/admin/services", label: "Services" },
  { href: "/admin/team", label: "Team" },
  { href: "/admin/portfolio", label: "Portfolio" },
  { href: "/admin/faqs", label: "FAQs" },
  { href: "/admin/inquiries", label: "Inquiries" },
];

export default function AdminNav() {
  const pathname = usePathname();

  return (
    <nav className="admin-nav">
      {links.map((link) => {
        const active =
          link.href === "/admin"
            ? pathname === "/admin"
            : pathname.startsWith(link.href);

        return (
          <Link
            key={link.href}
            href={link.href}
            className={active ? "is-active" : undefined}
          >
            {link.label}
          </Link>
        );
      })}
      <Link href="/" target="_blank">
        View site ↗
      </Link>
    </nav>
  );
}
