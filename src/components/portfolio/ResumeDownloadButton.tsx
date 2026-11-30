import { Button } from "@/src/components/ui/Button";
import { cn } from "@/src/lib/utils";

export function ResumeDownloadButton({
  className,
  variant = "primary",
  label = "Download Resume",
}: {
  className?: string;
  variant?: "primary" | "secondary" | "ghost";
  label?: string;
}) {
  return (
    <Button
      className={cn("gap-2", className)}
      download="Praathamesh_Kunjjeerr_Resume.pdf"
      href="/resume.pdf"
      variant={variant}
    >
      <svg
        className="h-4 w-4 shrink-0"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
        />
      </svg>
      <span>{label}</span>
    </Button>
  );
}
