"use client";

import { useBlobUrl } from "@/components/common/use-blob-url";
import { useExploreConfig } from "@/features/explore/hooks";
import { cn } from "@/lib/utils";

export const DEFAULT_PRODUCT_NAME = "VIRTUE";
export const DEFAULT_PRODUCT_TAGLINE = "Excellence starts within.";
export const PRODUCT_ICON_SRC = "/images/brand/virtue-icon.svg";
const PRODUCT_WORDMARK_SRC = "/images/brand/virtue-wordmark.svg";

/** The product's name and tagline: the client's own when configured in Settings → Branding. */
export function useProductBrand() {
  const p = useExploreConfig().data?.product;
  return { name: p?.name?.trim() || DEFAULT_PRODUCT_NAME, tagline: p?.tagline?.trim() || DEFAULT_PRODUCT_TAGLINE };
}

/**
 * Product logo. Shows the client's uploaded logo when there is one, otherwise the VIRTUE
 * open-book icon and wordmark.
 * Space is reserved, empty, until the configuration is known so the default never flashes first.
 */
export function ProductLogo({ className }: { className?: string }) {
  const config = useExploreConfig();
  const p = config.data?.product;
  const { name } = useProductBrand();
  const light = useBlobUrl(p?.logoBlobId);
  const dark = useBlobUrl(p?.logoDarkBlobId);

  if (config.isPending || light.pending || dark.pending) return <span aria-hidden className={cn("inline-block aspect-[5.4/1]", className)} />;
  if (!light.url && !dark.url) return <DefaultWordmark name={name} className={className} />;

  // Each surface uses its own upload when there is one. A dark-background logo is shown exactly as uploaded.
  // Without one, the light logo is shown in white; without a light logo, the VIRTUE logo is used.
  const img = "h-full w-auto max-w-[240px] object-contain";
  return (
    <span role="img" aria-label={name} className={cn("inline-flex items-center", className)}>
      <span className="contents dark:hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        {light.url ? <img src={light.url} alt="" className={img} /> : <DefaultWordmark className="h-full" />}
      </span>
      <span className="hidden dark:contents">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        {dark.url ? <img src={dark.url} alt="" className={img} /> : <img src={light.url} alt="" className={cn(img, "l1-product-logo")} />}
      </span>
    </span>
  );
}

/**
 * The supplied VIRTUE artwork, unmodified. The icon file is square with generous margins, so its box is
 * scaled and positioned to show just the book at the lockup's height.
 */
function DefaultWordmark({ name, className }: { name?: string; className?: string }) {
  return (
    <span
      role={name ? "img" : undefined}
      aria-label={name}
      aria-hidden={name ? undefined : true}
      className={cn("inline-flex aspect-[5.4/1] items-center justify-between", className)}
    >
      <span
        className="h-full aspect-[330/233] bg-no-repeat"
        style={{ backgroundImage: `url(${PRODUCT_ICON_SRC})`, backgroundSize: "121.2% auto", backgroundPosition: "50% 50.3%" }}
      />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={PRODUCT_WORDMARK_SRC} alt="" className="l1-product-logo h-[82%] w-auto" />
    </span>
  );
}

export function BrandLockup({ className, compact }: { className?: string; compact?: boolean }) {
  const { tagline } = useProductBrand();
  return (
    <span className={cn("flex items-center gap-5", className)}>
      <ProductLogo className={compact ? "h-[24px]" : "h-[30px]"} />
      {!compact && (
        <>
          <span aria-hidden className="hidden h-7 w-px bg-line xl:block" />
          <span className="tracking-label hidden text-[11px] font-medium whitespace-nowrap text-navy uppercase xl:block">{tagline}</span>
        </>
      )}
    </span>
  );
}
