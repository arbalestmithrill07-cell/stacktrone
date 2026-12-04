import { ButtonLink } from "@/components/ui/button";
import { Logo } from "@/components/stacktrone/logo";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-6 p-6 text-center">
      <Logo />
      <h1 className="text-3xl font-extrabold">Page not found</h1>
      <p className="text-muted">The page you&apos;re looking for doesn&apos;t exist.</p>
      <ButtonLink href="/">Back home</ButtonLink>
    </div>
  );
}
