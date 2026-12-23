import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <main className="min-h-screen w-full bg-surface-page px-space-24 md:px-space-48 xl:px-space-160 flex items-center justify-center py-space-96">
      <div className="mx-auto flex w-full max-w-[640px] flex-col items-center text-center gap-space-24">
        <p className="font-secondary font-semibold text-eyebrow uppercase text-ink-accent tracking-[1.8px]">
          404 · Page Not Found
        </p>

        <h1 className="font-primary font-light text-[44px] leading-[48px] md:text-[56px] md:leading-[64px] lg:text-display-2 text-ink-primary">
          This path leads elsewhere
        </h1>

        <p className="max-w-[480px] font-secondary font-normal text-body-md lg:text-body-lg text-ink-secondary">
          The page you are looking for may have been moved, renamed, or is no longer available.
          Return home to continue exploring MIROS Hotels &amp; Resorts.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-space-16 pt-space-12">
          <Button variant="primary" href="/">
            Back to Home
          </Button>
          <Button variant="outline-dark" href="/contact-us">
            Contact Us
          </Button>
        </div>
      </div>
    </main>
  );
}

