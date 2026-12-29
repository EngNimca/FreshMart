import Link from "next/link";

export default function AnnouncementBar() {
  return (
    <div className="bg-accent px-4 py-2 text-center text-xs font-medium text-foreground sm:text-sm">
      Free standard delivery on orders of $25 or more.

      <Link
        href="/faq#delivery"
        className="ml-2 underline underline-offset-2"
      >
        Learn more
      </Link>
    </div>
  );
}