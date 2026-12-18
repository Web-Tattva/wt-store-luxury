"use client";

import { Eye, Heart } from "lucide-react";
import Link from "next/link";

import { Image } from "@/components/primitives/image";
import { formatPrice } from "@/lib/format";
import { productPath } from "@/lib/routes";
import type { Product } from "@/lib/schema";
import { cn } from "@/lib/utils";

import { useStore } from "./store-context";

export function ProductCard({
  product,
  sizes = "(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw",
}: {
  product: Product;
  sizes?: string;
}) {
  const { openQuickView, toggleWishlist, isWishlisted, storeConfig, storeUi } = useStore();
  const primary = product.images[0]!;
  const secondary = product.images[1] ?? primary;
  const wishlisted = isWishlisted(product.slug);
  const defaultVariant = product.variants[0]!;

  const priceFormatted = formatPrice(
    product.price,
    storeConfig.currencyLocale,
    storeConfig.currency,
  );
  const compareFormatted = product.compareAtPrice
    ? formatPrice(product.compareAtPrice, storeConfig.currencyLocale, storeConfig.currency)
    : null;

  return (
    <article className="group flex flex-col">
      <div className="relative aspect-[3/4] overflow-hidden rounded-lg bg-surface">
        <Link href={productPath(product.slug)} className="block size-full">
          <Image
            image={primary}
            sizes={sizes}
            className="size-full object-cover transition-all duration-700 ease-out group-hover:scale-105 group-hover:opacity-0"
          />
          <Image
            image={secondary}
            sizes={sizes}
            className="absolute inset-0 size-full object-cover opacity-0 transition-all duration-700 ease-out group-hover:scale-105 group-hover:opacity-100"
          />
        </Link>

        {product.badge ? (
          <span className="pointer-events-none absolute top-3 left-3 rounded-sm bg-background/95 px-2.5 py-1 text-[11px] font-medium tracking-wider text-foreground uppercase shadow-sm">
            {product.badge}
          </span>
        ) : null}

        <button
          type="button"
          onClick={() =>
            toggleWishlist({
              slug: product.slug,
              title: product.title,
              subtitle: product.subtitle,
              price: product.price,
              image: primary,
              sku: `${product.sku}-${defaultVariant.skuSuffix}`,
              variantId: defaultVariant.id,
              variantLabel: defaultVariant.label,
            })
          }
          aria-label={wishlisted ? storeUi.wishlistRemove : storeUi.wishlistAdd}
          aria-pressed={wishlisted}
          className="absolute top-2.5 right-2.5 inline-flex size-10 items-center justify-center rounded-full bg-background/90 text-foreground shadow-sm transition-all hover:bg-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 active:scale-95"
        >
          <Heart
            className={cn("size-4", wishlisted && "fill-primary text-primary")}
            aria-hidden="true"
          />
        </button>

        <div className="pointer-events-none absolute inset-x-3 bottom-3 flex justify-center opacity-0 transition-opacity duration-300 group-hover:pointer-events-auto group-hover:opacity-100 focus-within:pointer-events-auto focus-within:opacity-100">
          <button
            type="button"
            onClick={() => openQuickView(product)}
            className="inline-flex min-h-10 w-full items-center justify-center gap-2 rounded-md bg-background/95 px-4 text-xs font-medium tracking-wider text-foreground uppercase shadow-md transition-all hover:bg-primary hover:text-primary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 active:scale-[0.98]"
          >
            <Eye className="size-3.5" aria-hidden="true" />
            {storeUi.quickView}
          </button>
        </div>
      </div>

      <div className="mt-3.5 flex flex-1 flex-col gap-1">
        <p className="text-[11px] font-medium tracking-wider text-muted-foreground uppercase">
          {product.category}
        </p>
        <h3 className="font-heading text-lg leading-snug font-semibold">
          <Link href={productPath(product.slug)} className="rounded-sm hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">
            {product.title}
          </Link>
        </h3>
        <p className="line-clamp-1 text-xs text-muted-foreground">{product.subtitle}</p>
        <div className="mt-auto flex items-baseline gap-2 pt-1.5 text-sm">
          <span className="font-semibold text-foreground">{priceFormatted}</span>
          {compareFormatted ? (
            <span className="text-xs text-muted-foreground line-through">{compareFormatted}</span>
          ) : null}
        </div>
      </div>
    </article>
  );
}
