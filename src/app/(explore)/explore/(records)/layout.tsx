import { SignedInOnly } from "@/components/explore/signed-in-only";

/**
 * Documents and Compliance are company records. Unlike the rest of the intranet they are never public:
 * visitors without a session go to sign-in, as they did when these pages lived in the Workspace.
 */
export default function RecordsLayout({ children }: { children: React.ReactNode }) {
  return (
    <SignedInOnly>
      <div className="mx-auto w-full max-w-7xl px-5 pt-5 md:px-10">{children}</div>
    </SignedInOnly>
  );
}
