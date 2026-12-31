import * as LabelPrimitive from "@radix-ui/react-label";
import { cloneElement, useId } from "react";
import { cn } from "@/lib/utils";

const field =
  "w-full rounded-lg border border-input bg-card px-3.5 text-base text-foreground placeholder:text-muted-foreground aria-invalid:border-destructive disabled:opacity-60";

export const Input = ({ className, ...props }) => <input className={cn(field, "h-11", className)} {...props} />;
export const Textarea = ({ className, ...props }) => <textarea rows={4} className={cn(field, "py-2.5", className)} {...props} />;
export const Label = ({ className, ...props }) => (
  <LabelPrimitive.Root className={cn("text-sm font-medium", className)} {...props} />
);

/** Label + control + hint or error, wired together for screen readers. */
export function Field({ label, error, hint, className, children }) {
  const id = useId();
  return (
    <div className={cn("grid content-start gap-1.5", className)}>
      <Label htmlFor={id}>{label}</Label>
      {cloneElement(children, { id, "aria-invalid": !!error, "aria-describedby": error || hint ? `${id}-d` : undefined })}
      {(error || hint) && (
        <p id={`${id}-d`} className={cn("text-sm", error ? "font-medium text-destructive" : "text-muted-foreground")}>
          {error || hint}
        </p>
      )}
    </div>
  );
}

export const Select = ({ options, ...props }) => (
  <select className="h-11 w-full border border-input bg-card px-3 text-base text-foreground" {...props}>
    {options.map(([v, label]) => (
      <option key={v} value={v}>{label}</option>
    ))}
  </select>
);
