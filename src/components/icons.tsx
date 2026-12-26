import * as React from "react";

type IconProps = React.SVGProps<SVGSVGElement>;

export function GitHubIcon({ className = "size-4", ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path d="M12 .5a12 12 0 0 0-3.79 23.39c.6.11.82-.26.82-.58v-2.04c-3.34.73-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.09-.75.08-.73.08-.73 1.2.08 1.84 1.24 1.84 1.24 1.07 1.83 2.81 1.3 3.5.99.11-.78.42-1.3.76-1.6-2.67-.3-5.47-1.34-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.13-.3-.54-1.52.12-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6.01 0c2.29-1.55 3.3-1.23 3.3-1.23.66 1.66.25 2.88.12 3.18.77.84 1.24 1.91 1.24 3.22 0 4.61-2.81 5.62-5.49 5.92.43.37.81 1.1.81 2.22v3.29c0 .32.22.7.83.58A12 12 0 0 0 12 .5Z" />
    </svg>
  );
}

export function LinkedInIcon({ className = "size-4", ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path d="M19 3A2 2 0 0 1 21 5v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14Zm-1.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75ZM6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68Zm1.39 9.94v-8.37H5.5v8.37h2.77Z" />
    </svg>
  );
}

export function XIcon({ className = "size-4", ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231Zm-1.161 17.52h1.833L7.084 4.126H5.117Z" />
    </svg>
  );
}

export function ArchLinuxIcon({ className = "size-4", ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path d="M12 1.8c-.9 2.2-1.45 3.63-2.45 5.77.61.65 1.37 1.4 2.6 2.26-1.32-.54-2.22-1.09-2.89-1.66C7.98 10.84 5.98 14.62 2 22.2c3.2-1.85 5.68-2.99 7.99-3.42a6.4 6.4 0 0 1-.16-1.42v-.1c.06-2.22 1.22-3.93 2.59-3.82 1.37.12 2.43 2.01 2.38 4.23a6.5 6.5 0 0 1-.14 1.15c2.28.45 4.73 1.58 7.89 3.4-.62-1.14-1.18-2.18-1.7-3.16-.83-.65-1.7-1.49-3.47-2.4 1.22.32 2.09.68 2.77 1.09C14.84 8.05 14.37 6.81 12 1.8Z" />
    </svg>
  );
}

export function NextJsIcon({ className = "size-4", ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="1.6" />
      <path
        d="M9 15.5V8.5l7.8 9.9M15 8.5v4.2"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function PythonIcon({ className = "size-4", ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path d="M12 3c-3 0-3.5 1.3-3.5 2.8V8h7v1H6.2C4.4 9 3 10.4 3 12.6c0 2.3 1.3 3.4 3.2 3.4H8v-2.2c0-1.6 1.4-2.8 3-2.8h4c1.3 0 2.5-1.1 2.5-2.5V5.8C17.5 4.2 16 3 12 3Z" />
      <path d="M12 21c3 0 3.5-1.3 3.5-2.8V16h-7v-1h9.3c1.8 0 3.2-1.4 3.2-3.6 0-2.3-1.3-3.4-3.2-3.4H16v2.2c0 1.6-1.4 2.8-3 2.8H9c-1.3 0-2.5 1.1-2.5 2.5v2.7C6.5 19.8 8 21 12 21Z" />
      <circle cx="10.2" cy="5.7" r="0.6" fill="currentColor" />
      <circle cx="13.8" cy="18.3" r="0.6" fill="currentColor" />
    </svg>
  );
}

export function SkillIcon({
  iconKey,
  className = "size-3.5",
}: {
  iconKey: string;
  className?: string;
}) {
  switch (iconKey) {
    case "python":
      return <PythonIcon className={`${className} text-sky-500 dark:text-sky-400`} />;
    case "pytorch":
      return (
        <svg viewBox="0 0 24 24" className={`${className} text-orange-500`} fill="currentColor" aria-hidden="true">
          <path d="M12.01 2.2 8.7 5.51a7.4 7.4 0 1 0 10.46 0l-1.92 1.92a4.68 4.68 0 1 1-6.62 0l3.31-3.31L12.01 2.2Zm3.92 2.4a1.25 1.25 0 1 0 0 2.5 1.25 1.25 0 0 0 0-2.5Z" />
        </svg>
      );
    case "linux":
      return <ArchLinuxIcon className={`${className} text-sky-400`} />;
    case "github":
      return <GitHubIcon className={className} />;
    case "nextjs":
      return <NextJsIcon className={className} />;
    case "react":
      return (
        <svg viewBox="0 0 24 24" className={`${className} text-cyan-500 dark:text-cyan-400`} fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
          <circle cx="12" cy="12" r="2" fill="currentColor" />
          <ellipse cx="12" cy="12" rx="9" ry="3.8" />
          <ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(120 12 12)" />
        </svg>
      );
    case "typescript":
      return (
        <span className="inline-flex size-3.5 items-center justify-center rounded-[3px] bg-blue-600/90 font-mono text-[8px] font-bold leading-none text-white">
          TS
        </span>
      );
    case "javascript":
      return (
        <span className="inline-flex size-3.5 items-center justify-center rounded-[3px] bg-amber-400 font-mono text-[8px] font-bold leading-none text-zinc-950">
          JS
        </span>
      );
    case "tailwind":
      return (
        <svg viewBox="0 0 24 24" className={`${className} text-cyan-500 dark:text-cyan-400`} fill="currentColor" aria-hidden="true">
          <path d="M12 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35.98 1 2.09 2.15 4.59 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.3-.74-1.91-1.35C15.61 7.15 14.5 6 12 6ZM7 12c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.3.74 1.91 1.35C8.39 16.85 9.5 18 12 18c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.3-.74-1.91-1.35C10.61 13.15 9.5 12 7 12Z" />
        </svg>
      );
    case "docker":
      return (
        <svg viewBox="0 0 24 24" className={`${className} text-blue-500 dark:text-blue-400`} fill="currentColor" aria-hidden="true">
          <path d="M13 7h2v2h-2V7Zm-3 0h2v2h-2V7Zm0 3h2v2h-2v-2Zm-3 0h2v2H7v-2Zm6 0h2v2h-2v-2Zm3 0h2v2h-2v-2Zm-9 3h11.5c.7 0 1.4-.1 2-.5.4.5.8 1 .8 1.7-.4.3-.9.5-1.5.5-.6 3-3 5.3-7 5.3-4.6 0-7.8-2.4-8.3-6.6 0-.2.2-.4.5-.4H7Z" />
        </svg>
      );
    case "git":
      return (
        <svg viewBox="0 0 24 24" className={`${className} text-orange-500`} fill="currentColor" aria-hidden="true">
          <path d="M21.62 11.11 12.89 2.38a1.29 1.29 0 0 0-1.82 0L9.26 4.19l2.3 2.3a1.53 1.53 0 0 1 1.94 1.95l2.21 2.21a1.54 1.54 0 1 1-.92.87l-2.06-2.06v5.42a1.54 1.54 0 1 1-1.26-.05V9.36a1.54 1.54 0 0 1-.83-2.02L8.37 5.07l-5.99 6a1.29 1.29 0 0 0 0 1.82l8.73 8.73a1.29 1.29 0 0 0 1.82 0l8.69-8.69a1.29 1.29 0 0 0 0-1.82Z" />
        </svg>
      );
    case "cpp":
      return (
        <span className="inline-flex size-3.5 items-center justify-center rounded-[3px] bg-indigo-600/90 font-mono text-[7px] font-bold leading-none text-white">
          C+
        </span>
      );
    case "bash":
      return (
        <span className="font-mono text-[10px] font-semibold leading-none text-emerald-500 dark:text-emerald-400">
          $_
        </span>
      );
    case "vllm":
    case "ollama":
    case "groq":
    case "lora":
      return (
        <span className="inline-block size-1.5 rounded-full bg-amber-500 dark:bg-amber-400" />
      );
    case "pinn":
    case "autograd":
    case "numpy":
      return (
        <span className="inline-block size-1.5 rounded-full bg-violet-500 dark:bg-violet-400" />
      );
    case "langchain":
      return (
        <span className="inline-block size-1.5 rounded-full bg-emerald-500 dark:bg-emerald-400" />
      );
    case "robotics":
    case "cmake":
      return (
        <span className="inline-block size-1.5 rounded-full bg-orange-500 dark:bg-orange-400" />
      );
    case "framer":
    case "html":
    default:
      return (
        <span className="inline-block size-1.5 rounded-full bg-[var(--fg-subtle)]" />
      );
  }
}
