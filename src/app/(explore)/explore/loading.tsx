import { PageSkeleton } from "@/components/loading/page-skeleton";

export default function Loading() {
  return (
    <div className="mx-auto w-full max-w-7xl px-5 py-8 md:px-10">
      <PageSkeleton />
    </div>
  );
}
