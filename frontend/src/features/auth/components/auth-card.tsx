import { useState } from "react";
import { FaGithub } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";
import { MdCorporateFare, MdInsights, MdLockClock } from "react-icons/md";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/shared/components/ui/tabs";
import { socialButtonClass, tabTriggerClass } from "@/features/auth/constants/auth-classes";
import { authTabs } from "@/features/auth/constants/auth-tabs";
import type { AuthMode } from "@/features/auth/types/auth.types";

export function AuthCard() {
  const [mode, setMode] = useState<AuthMode>("login");

  return (
    <div className="relative w-full max-w-md overflow-hidden rounded-xl bg-card p-6 text-card-foreground shadow-2xl">
      {/* Top glow strip */}
      <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-transparent via-primary to-transparent opacity-80" />

      {/* Branding */}
      <div className="mb-6 flex justify-center">
        <div className="flex items-center gap-2">
          <div className="flex size-10 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-[0_0_20px_-2px_color-mix(in_oklab,var(--primary)_45%,transparent)]">
            <MdInsights className="size-6" />
          </div>
          <div className="text-left">
            <div className="flex items-center gap-1">
              <span className="text-xl font-bold tracking-tight">LivePoll</span>
              <span className="rounded bg-secondary px-1 py-0.5 text-[10px] font-semibold tracking-wider text-primary uppercase">
                Pro
              </span>
            </div>
            <p className="text-[11px] text-muted-foreground">Live Audience Interaction Engine</p>
          </div>
        </div>
      </div>

      <Tabs value={mode} onValueChange={(v) => setMode(v as AuthMode)} className="gap-6">
        <TabsList className="grid w-full grid-cols-2 rounded-lg bg-muted p-1 group-data-horizontal/tabs:h-auto">
          {authTabs.map(({ value, label, icon: Icon }) => (
            <TabsTrigger key={value} value={value} className={tabTriggerClass}>
              <Icon />
              {label}
            </TabsTrigger>
          ))}
        </TabsList>

        {authTabs.map(({ value, Form }) => (
          <TabsContent key={value} value={value}>
            <Form onSwitchMode={setMode} />
          </TabsContent>
        ))}
      </Tabs>

      {/* Divider */}
      <div className="relative my-6 flex items-center justify-center">
        <div className="h-px w-full bg-border" />
        <span className="absolute bg-card px-2 text-[11px] tracking-wider text-muted-foreground uppercase">
          Or continue with
        </span>
      </div>

      {/* Social sign-in */}
      <div className="grid grid-cols-2 gap-2">
        <button type="button" className={socialButtonClass}>
          <FcGoogle className="size-4" />
          <span>Google Workspace</span>
        </button>
        <button type="button" className={socialButtonClass}>
          <FaGithub className="size-4" />
          <span>GitHub SSO</span>
        </button>
      </div>

      <div className="mt-4 pt-2 text-center">
        <a
          href="#saml"
          className="flex items-center justify-center gap-1 text-[11px] text-muted-foreground transition-colors hover:text-primary"
        >
          <MdCorporateFare className="size-3.5" />
          <span>Looking for Enterprise SAML / Okta SSO?</span>
        </a>
      </div>

      {/* Security badges */}
      <div className="-mx-6 mt-6 -mb-6 flex items-center justify-between bg-muted/60 p-4 text-[11px] text-muted-foreground">
        <div className="flex items-center gap-1">
          <MdLockClock className="size-4 text-primary" />
          <span>Zero-Knowledge Live Auditing</span>
        </div>
        <div className="flex items-center gap-1">
          <span className="inline-block size-1.5 rounded-full bg-primary" />
          <span className="text-foreground">SOC2 Type II</span>
        </div>
      </div>
    </div>
  );
}
