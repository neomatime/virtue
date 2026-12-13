"use client";

import { Plus } from "lucide-react";
import { useState } from "react";
import { AnimatedTabs } from "@/components/animations/animated-tabs";
import { PageHero } from "@/components/layout/page-hero";
import { Button } from "@/components/ui/button";
import { usePermissions } from "@/hooks/use-data";
import { ObligationDialog } from "./obligation-dialogs";

export const COMPLIANCE_TABS = [
  { label: "Overview", href: "/explore/compliance" },
  { label: "Obligations", href: "/explore/compliance/obligations" },
  { label: "Policies & Controls", href: "/explore/compliance/policies" },
  { label: "Assessments", href: "/explore/compliance/assessments" },
  { label: "Incidents", href: "/explore/compliance/incidents" },
  { label: "Reports", href: "/explore/compliance/reports" },
];

export function ComplianceShell({ children, actions }: { children: React.ReactNode; actions?: React.ReactNode }) {
  const { can } = usePermissions();
  const [creating, setCreating] = useState(false);
  return (
    <div className="space-y-5">
      <PageHero title="Compliance" description="Manage obligations, policies, controls and risk to ensure we operate responsibly and meet all regulatory requirements." />
      <div className="flex flex-wrap items-end justify-between gap-x-3 border-b border-line sm:[&>div]:ml-auto">
        <AnimatedTabs label="Compliance sections" items={COMPLIANCE_TABS} />
        <div className="flex flex-wrap gap-3 pb-3">
          {actions}
          {can("compliance.assign") ? (
            <Button onClick={() => setCreating(true)}>
              <Plus /> New Compliance Item
            </Button>
          ) : null}
        </div>
      </div>
      {children}
      <ObligationDialog open={creating} onOpenChange={setCreating} />
    </div>
  );
}
