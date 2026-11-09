import { Suspense } from "react";
import { cookies } from "next/headers";
import Onboarding from "@/components/onboarding";
import { isSessionValid, SESSION_COOKIE, hashSecret } from "@/lib/access";

async function AccessAwareOnboarding() {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE)?.value;
  let authorized = false;
  let accessUnavailable = false;

  if (token) {
    try {
      authorized = await isSessionValid(hashSecret(token));
    } catch (error) {
      console.error("Session validation failed:", error);
      accessUnavailable = true;
    }
  }

  return (
    <Onboarding
      initiallyAuthorized={authorized}
      hasSessionCookie={Boolean(token)}
      accessUnavailable={accessUnavailable}
    />
  );
}

export default function Home() {
  return (
    <Suspense fallback={<Onboarding initiallyAuthorized={false} />}>
      <AccessAwareOnboarding />
    </Suspense>
  );
}
