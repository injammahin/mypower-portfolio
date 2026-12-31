import * as D from "@radix-ui/react-dialog";
import { Icon } from "@/components/ui/icon";
import { XIcon } from "lucide-react";
import { cn } from "@/lib/utils";

export const Dialog = D.Root;
export const DialogTrigger = D.Trigger;
export const DialogClose = D.Close;

const Overlay = () => (
  <D.Overlay className="fixed inset-0 z-[60] bg-black/45 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:animate-in data-[state=open]:fade-in-0" />
);
const Close = () => (
  <D.Close
    aria-label="Close"
    className="absolute right-3 top-3 grid size-10 place-items-center rounded-lg text-muted-foreground hover:bg-muted hover:text-foreground"
  >
    <Icon icon={XIcon} />
  </D.Close>
);

export function DialogContent({ className, title, description, children, ...props }) {
  return (
    <D.Portal>
      <Overlay />
      <D.Content
        aria-describedby={undefined}
        className={cn(
          "fixed left-1/2 top-1/2 z-[70] grid grid-cols-[minmax(0,1fr)] max-h-[92dvh] w-[calc(100%-1.5rem)] max-w-lg -translate-x-1/2 -translate-y-1/2 gap-4 overflow-y-auto rounded-xl border bg-card p-6 text-foreground shadow-lg data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95",
          className,
        )}
        {...props}
      >
        <div className="pr-10">
          <D.Title className="text-xl">{title}</D.Title>
          {description && <p className="mt-1 text-muted-foreground">{description}</p>}
        </div>
        {children}
        <Close />
      </D.Content>
    </D.Portal>
  );
}

const sides = {
  right:
    "right-0 top-0 h-dvh w-[min(100%,28rem)] border-l data-[state=closed]:slide-out-to-right data-[state=open]:slide-in-from-right",
  left: "left-0 top-0 h-dvh w-[min(88%,22rem)] border-r data-[state=closed]:slide-out-to-left data-[state=open]:slide-in-from-left",
};

export function SheetContent({ side = "right", className, title, children, ...props }) {
  return (
    <D.Portal>
      <Overlay />
      <D.Content
        aria-describedby={undefined}
        className={cn(
          "fixed z-[70] flex flex-col bg-card text-foreground shadow-lg duration-250 data-[state=closed]:animate-out data-[state=open]:animate-in",
          sides[side],
          className,
        )}
        {...props}
      >
        <D.Title className="flex min-h-16 items-center border-b px-5 pr-14 text-lg">{title}</D.Title>
        {children}
        <Close />
      </D.Content>
    </D.Portal>
  );
}
