"use client";

import Link from "next/link";
import { FiChevronRight } from "react-icons/fi";

import Drawer from "@/components/ui/Drawer";
import { navigation } from "@/data/navigation";

interface MobileMenuProps {
  open: boolean;
  onClose: () => void;
}

export default function MobileMenu({
  open,
  onClose,
}: MobileMenuProps) {
  return (
    <Drawer
      title="Freshmart"
      open={open}
      onClose={onClose}
      side="left"
    >
      <nav aria-label="Mobile navigation">
        {navigation.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            onClick={onClose}
            className="flex min-h-12 items-center justify-between border-b border-border py-3 text-sm font-medium hover:text-primary"
          >
            {item.label}
            <FiChevronRight aria-hidden="true" />
          </Link>
        ))}
      </nav>
    </Drawer>
  );
}