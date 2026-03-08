"use client";

import { Loader2, LogIn, LogOut } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import type { AuthChangeEvent, Session } from "@supabase/supabase-js";

import { Button } from "./ui/button";
import { getSupabaseBrowserClient } from "../services/supabaseClient";

export function AuthControls() {
  const supabase = useMemo(() => {
    try {
      return getSupabaseBrowserClient();
    } catch {
      return null;
    }
  }, []);

  const [email, setEmail] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (!supabase) {
      setIsLoading(false);
      return;
    }

    let isMounted = true;

    void supabase.auth.getSession().then(({ data }) => {
      if (!isMounted) {
        return;
      }

      setEmail(data.session?.user.email ?? null);
      setIsLoading(false);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event: AuthChangeEvent, session: Session | null) => {
      setEmail(session?.user.email ?? null);
      setIsLoading(false);
    });

    return () => {
      isMounted = false;
      subscription.unsubscribe();
    };
  }, [supabase]);

  async function handleGoogleSignIn() {
    if (!supabase) {
      return;
    }

    setIsSubmitting(true);
    await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: `${window.location.origin}`,
      },
    });
    setIsSubmitting(false);
  }

  async function handleSignOut() {
    if (!supabase) {
      return;
    }

    setIsSubmitting(true);
    await supabase.auth.signOut();
    setIsSubmitting(false);
  }

  if (isLoading) {
    return (
      <Button className="w-full sm:w-auto" variant="secondary" disabled>
        <Loader2 className="size-4 animate-spin" />
        Checking session
      </Button>
    );
  }

  if (!supabase) {
    return (
      <Button className="w-full sm:w-auto" variant="secondary" disabled>
        Auth not configured
      </Button>
    );
  }

  if (email) {
    return (
      <Button className="w-full sm:w-auto" variant="secondary" onClick={handleSignOut} disabled={isSubmitting}>
        <LogOut className="size-4" />
        Sign out
      </Button>
    );
  }

  return (
    <Button className="w-full sm:w-auto" onClick={handleGoogleSignIn} disabled={isSubmitting}>
      <LogIn className="size-4" />
      Continue with Google
    </Button>
  );
}
