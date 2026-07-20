import { cn } from "@/lib/utils";
import { forwardRef, InputHTMLAttributes, SelectHTMLAttributes, TextareaHTMLAttributes } from "react";

interface FieldWrapperProps {
  label?: string;
  error?: string;
  hint?: string;
  required?: boolean;
  children: React.ReactNode;
}

export function FieldWrapper({ label, error, hint, required, children }: FieldWrapperProps) {
  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label className="text-sm font-semibold text-ink/80">
          {label} {required && <span className="text-coral">*</span>}
        </label>
      )}
      {children}
      {hint && !error && <p className="text-xs text-stone-500">{hint}</p>}
      {error && <p className="text-xs text-danger font-medium">{error}</p>}
    </div>
  );
}

const inputBase =
  "w-full rounded-xl border border-ink/10 bg-white px-4 py-2.5 text-[15px] text-ink placeholder:text-stone-500/70 outline-none focus:border-coral focus:ring-2 focus:ring-coral/15";

export const Input = forwardRef<
  HTMLInputElement,
  InputHTMLAttributes<HTMLInputElement> & { label?: string; error?: string; hint?: string; required?: boolean }
>(({ label, error, hint, required, className, ...props }, ref) => {
  return (
    <FieldWrapper label={label} error={error} hint={hint} required={required}>
      <input ref={ref} className={cn(inputBase, error && "border-danger", className)} {...props} />
    </FieldWrapper>
  );
});
Input.displayName = "Input";

export const Textarea = forwardRef<
  HTMLTextAreaElement,
  TextareaHTMLAttributes<HTMLTextAreaElement> & { label?: string; error?: string; hint?: string; required?: boolean }
>(({ label, error, hint, required, className, ...props }, ref) => {
  return (
    <FieldWrapper label={label} error={error} hint={hint} required={required}>
      <textarea ref={ref} className={cn(inputBase, "min-h-[100px] resize-y", error && "border-danger", className)} {...props} />
    </FieldWrapper>
  );
});
Textarea.displayName = "Textarea";

export const Select = forwardRef<
  HTMLSelectElement,
  SelectHTMLAttributes<HTMLSelectElement> & { label?: string; error?: string; hint?: string; required?: boolean }
>(({ label, error, hint, required, className, children, ...props }, ref) => {
  return (
    <FieldWrapper label={label} error={error} hint={hint} required={required}>
      <select ref={ref} className={cn(inputBase, "appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 fill=%22none%22 viewBox=%220 0 24 24%22 stroke=%22%235B5647%22><path stroke-linecap=%22round%22 stroke-linejoin=%22round%22 stroke-width=%222%22 d=%22M19 9l-7 7-7-7%22/></svg>')] bg-no-repeat bg-[right_1rem_center] bg-[length:1rem] pr-10", error && "border-danger", className)} {...props}>
        {children}
      </select>
    </FieldWrapper>
  );
});
Select.displayName = "Select";
