"use client";

import { useRouter } from "next/navigation";
import { HeroBackground } from "@/components/layout/hero-background";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogBody, DialogContent, DialogFooter, DialogHeader } from "@/components/ui/dialog";
import { Label, Select } from "@/components/ui/form-controls";
import { ProductLogo } from "@/components/layout/brand";
import { DEMO_ACCOUNTS, DEMO_USER_ID, useSessionStore } from "@/stores/session-store";

function MicrosoftMark() {
  return (
    <svg width="26" height="26" viewBox="0 0 22 22" aria-hidden>
      <rect x="0" y="0" width="10" height="10" fill="#F25022" />
      <rect x="12" y="0" width="10" height="10" fill="#7FBA00" />
      <rect x="0" y="12" width="10" height="10" fill="#00A4EF" />
      <rect x="12" y="12" width="10" height="10" fill="#FFB900" />
    </svg>
  );
}

export function SignInLanding() {
  const router = useRouter();
  const signIn = useSessionStore((s) => s.signIn);
  const [open, setOpen] = useState(false);
  const [account, setAccount] = useState<string>(DEMO_USER_ID);
  const [pending, setPending] = useState(false);

  const continueDemo = () => {
    setPending(true);
    signIn(account);
    router.push("/overview");
  };

  return (
    <main id="main-content" className="relative isolate flex min-h-dvh flex-col justify-center overflow-hidden bg-white">
      <HeroBackground signIn className="-z-10" defaultPosition="object-[70%_bottom] md:object-right-bottom" />
      {/* Narrow screens crop into the artwork, so it is washed out behind the words. */}
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-b from-white via-white/85 to-white/20 md:hidden" />

      <div className="page-enter px-6 py-14 md:px-[9.5vw] md:pb-[12vh]">
        <ProductLogo className="h-12 md:h-[clamp(56px,4.7vw,80px)]" />
        <span aria-hidden className="mt-10 block h-1.5 w-[104px] bg-teal" />
        <h1 className="mt-5 max-w-[500px] text-[18px] leading-[1.4] font-normal text-navy md:text-[23px]">
          The organisational workspace for learning, knowledge and performance.
        </h1>
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="mt-11 flex h-[68px] w-full max-w-[473px] items-center justify-center gap-4 border border-line bg-white text-lg text-navy md:text-[21px] shadow-float transition-[border-color,box-shadow] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-steel hover:shadow-pop"
        >
          <MicrosoftMark />
          Sign in with Microsoft
        </button>
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent size="sm">
          <DialogHeader title="Demo sign-in" description="Microsoft Entra ID authentication will be connected in the backend phase." />
          <DialogBody className="space-y-4">
            <p className="text-sm leading-relaxed text-slate">
              This prototype does not contact Microsoft and never asks for your password. Choose a fictional demo account. Its role and permissions come from the account record. All data stays in this browser.
            </p>
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="demo-account">Demo account</Label>
              <Select id="demo-account" value={account} onChange={(e) => setAccount(e.target.value)}>
                {DEMO_ACCOUNTS.map((a) => (
                  <option key={a.userId} value={a.userId}>
                    {a.label}
                  </option>
                ))}
              </Select>
            </div>
          </DialogBody>
          <DialogFooter>
            <Button variant="secondary" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button onClick={continueDemo} pending={pending} pendingLabel="Opening VIRTUE">
              Continue to demo
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </main>
  );
}
