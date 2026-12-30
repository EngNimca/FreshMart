"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import {
  FiMenu,
  FiHeart,
  FiShoppingCart,
} from "react-icons/fi";

import Container from "@/components/layout/Container";
import SearchBar from "@/components/layout/SearchBar";
import MobileMenu from "@/components/layout/MobileMenu";
import CartDrawer from "@/components/cart/CartDrawer";
import AnnouncementBar from "@/components/layout/AnnouncementBar";

import { useShop } from "@/context/ShopContext";
import { mainNavigation } from "@/data/navigation";

export default function Header() {
  const pathname = usePathname();

  const {
    cartItems,
    cartCount,
    wishlistCount,
    updateQuantity,
    removeFromCart,
  } = useShop();

  const [drawer, setDrawer] = useState<"menu" | "cart" | null>(
    null
  );

  const closeDrawer = () => setDrawer(null);

  return (
    <>
      <AnnouncementBar />

      <header className="sticky top-0 z-40 border-b border-border bg-white">

        <Container>
          <div className="flex flex-wrap items-center gap-3 py-4 lg:flex-nowrap lg:gap-6">

            {/* Mobile Menu */}
            <button
              type="button"
              aria-label="Open mobile menu"
              onClick={() => setDrawer("menu")}
              className="grid size-11 place-items-center lg:hidden"
            >
              <FiMenu size={24} />
            </button>

            {/* Logo */}
            <Link
              href="/"
              aria-label="Freshmart homepage"
              className="shrink-0 font-heading text-2xl font-bold tracking-tight text-primary-dark"
            >
              Freshmart
              <span
                aria-hidden="true"
                className="ml-1 inline-block size-2 rounded-full bg-accent align-baseline"
              />
            </Link>

            {/* Desktop Navigation */}
            <nav
              aria-label="Main navigation"
              className="hidden items-center gap-5 lg:flex"
            >
              {mainNavigation.map((item) => {
                const active =
                  pathname === item.href ||
                  (item.href === "/shop" &&
                    pathname.startsWith("/shop/"));

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={`whitespace-nowrap text-sm font-medium transition-colors hover:text-primary ${
                      active
                        ? "text-primary"
                        : "text-foreground"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            {/* Search Bar */}
            <div className="order-last w-full lg:order-none lg:ml-auto lg:w-auto lg:min-w-0 lg:max-w-sm lg:flex-1">
              <SearchBar />
            </div>
 
            {/* Wishlist and Shopping Cart */}
            <div className="ml-auto flex shrink-0 items-center gap-4 lg:ml-0">

              {/* Wishlist */}
              <Link
                href="/wishlist"
                aria-label={`Wishlist, ${wishlistCount} products`}
                className="flex min-h-11 items-center gap-1.5 transition-colors hover:text-primary"
              >
                <FiHeart size={20} />

                <span className="grid min-w-6 place-items-center rounded-full bg-accent px-1.5 py-0.5 text-xs font-semibold">
                  {wishlistCount}
                </span>
              </Link>

              {/* Shopping Cart */}
              <button
                type="button"
                aria-label={`Shopping cart, ${cartCount} products`}
                onClick={() => setDrawer("cart")}
                className="flex min-h-11 items-center gap-1.5 transition-colors hover:text-primary"
              >
                <FiShoppingCart size={21} />

                <span className="grid min-w-6 place-items-center rounded-full bg-accent px-1.5 py-0.5 text-xs font-semibold">
                  {cartCount}
                </span>
              </button>

            </div>

          </div>
        </Container>

      </header>

      {/* Mobile Navigation Drawer */}
      <MobileMenu
        open={drawer === "menu"}
        onClose={closeDrawer}
      />

      {/* Shopping Cart Drawer */}
      <CartDrawer
        open={drawer === "cart"}
        onClose={closeDrawer}
        items={cartItems}
        onQuantityChange={updateQuantity}
        onRemove={removeFromCart}
      />
    </>
  );
}