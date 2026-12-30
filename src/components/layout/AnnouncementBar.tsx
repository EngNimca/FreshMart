"use client";

import { useState } from "react";
import Link from "next/link";
import { FiX } from "react-icons/fi";

export default function AnnouncementBar() {
  const [isVisible, setIsVisible] = useState(true);

  if (!isVisible) {
    return null;
  }

  return (
    <div className="relative bg-accent px-12 py-2 text-center text-xs font-medium text-foreground sm:text-sm">

      {/* Announcement Message */}
      <span>
        Free standard delivery on orders of $25 or more.
      </span>

      {/* Learn More Link */}
      <Link
        href="/faq#delivery"
        className="ml-2 underline underline-offset-2"
      >
        Learn more
      </Link>

      {/* Close Announcement Button */}
      <button
        type="button"
        onClick={() => setIsVisible(false)}
        aria-label="Close announcement"
        className="absolute right-2 top-1/2 grid size-7 -translate-y-1/2 place-items-center rounded-md transition-colors hover:bg-black/10 sm:right-4"
      >
        <FiX size={18} aria-hidden="true" />
      </button>

    </div>
  );
}