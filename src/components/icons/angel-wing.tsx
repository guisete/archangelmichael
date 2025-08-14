import { cn } from "@/lib/utils";

export function AngelWing({ className, ...props }: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cn("w-6 h-6", className)}
      {...props}
    >
      <path d="M7.28,19.23a2,2,0,0,0,2.83,0L20.83,8.51a4,4,0,0,0-5.66-5.66L4.77,13.23a2,2,0,0,0,0,2.83Z" />
      <path d="M16,2l4,4" />
      <path d="M17,11l-3-3" />
      <path d="M11,17l-3-3" />
      <path d="M5,21l-3-3" />
    </svg>
  );
}
