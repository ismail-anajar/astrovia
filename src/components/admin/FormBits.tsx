import type { ReactNode } from "react";

import { cn } from "cn";
import { CircleAlertIcon, CircleCheckIcon } from "lucide-react";

import {
  Alert,
  AlertDescription,
  AlertTitle,
} from "@/components/admin/ui/alert";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/admin/ui/card";
import { Input } from "@/components/admin/ui/input";
import { Label } from "@/components/admin/ui/label";
import { Textarea } from "@/components/admin/ui/textarea";

type FormFieldProps = {
  label: string;
  htmlFor?: string;
  error?: string;
  hint?: ReactNode;
  className?: string;
  children: ReactNode;
};

export function FormField({
  label,
  htmlFor,
  error,
  hint,
  className,
  children,
}: FormFieldProps) {
  return (
    <div className={cn("grid content-start gap-2", className)}>
      <Label htmlFor={htmlFor}>{label}</Label>
      {children}
      {hint ? (
        <p className="text-xs text-muted-foreground">{hint}</p>
      ) : null}
      {error ? (
        <p className="text-xs font-medium text-destructive" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}

type TextFieldProps = {
  id: string;
  name?: string;
  label: string;
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  error?: string;
  hint?: ReactNode;
  placeholder?: string;
  maxLength?: number;
  required?: boolean;
  type?: string;
  disabled?: boolean;
  className?: string;
};

export function TextField({
  id,
  name,
  label,
  value,
  defaultValue,
  onChange,
  error,
  hint,
  placeholder,
  maxLength,
  required,
  type,
  disabled,
  className,
}: TextFieldProps) {
  return (
    <FormField
      label={label}
      htmlFor={id}
      error={error}
      hint={hint}
      className={className}
    >
      <Input
        id={id}
        name={name}
        type={type}
        value={value}
        defaultValue={defaultValue}
        onChange={
          onChange ? (event) => onChange(event.target.value) : undefined
        }
        placeholder={placeholder}
        maxLength={maxLength}
        required={required}
        disabled={disabled}
        aria-invalid={error ? true : undefined}
      />
    </FormField>
  );
}

type TextareaFieldProps = Omit<TextFieldProps, "type"> & {
  rows?: number;
};

export function TextareaField({
  id,
  name,
  label,
  value,
  defaultValue,
  onChange,
  error,
  hint,
  placeholder,
  maxLength,
  required,
  disabled,
  className,
  rows,
}: TextareaFieldProps) {
  return (
    <FormField
      label={label}
      htmlFor={id}
      error={error}
      hint={hint}
      className={className}
    >
      <Textarea
        id={id}
        name={name}
        value={value}
        defaultValue={defaultValue}
        onChange={
          onChange ? (event) => onChange(event.target.value) : undefined
        }
        placeholder={placeholder}
        maxLength={maxLength}
        required={required}
        disabled={disabled}
        rows={rows}
        aria-invalid={error ? true : undefined}
      />
    </FormField>
  );
}

type FormSectionProps = {
  id?: string;
  title: string;
  description?: ReactNode;
  icon?: ReactNode;
  action?: ReactNode;
  children: ReactNode;
  className?: string;
};

export function FormSection({
  id,
  title,
  description,
  icon,
  action,
  children,
  className,
}: FormSectionProps) {
  return (
    <Card
      id={id}
      className={cn(
        "scroll-mt-24 gap-0 overflow-visible py-0 shadow-sm",
        className,
      )}
    >
      <CardHeader className="border-b py-4">
        <div className="flex items-start gap-3">
          {icon ? (
            <span className="mt-0.5 grid size-9 shrink-0 place-items-center rounded-2xl bg-primary/10 text-primary [&_svg]:size-4">
              {icon}
            </span>
          ) : null}
          <div className="grid gap-1">
            <CardTitle>{title}</CardTitle>
            {description ? (
              <CardDescription>{description}</CardDescription>
            ) : null}
          </div>
        </div>
        {action ? <CardAction>{action}</CardAction> : null}
      </CardHeader>
      <CardContent className="py-5">{children}</CardContent>
    </Card>
  );
}

type FormGroupProps = {
  title: string;
  description?: ReactNode;
  children: ReactNode;
  className?: string;
};

export function FormGroup({
  title,
  description,
  children,
  className,
}: FormGroupProps) {
  return (
    <div
      className={cn(
        "grid content-start gap-4 rounded-2xl border bg-muted/20 p-4",
        className,
      )}
    >
      <div className="grid gap-0.5">
        <p className="text-sm font-medium">{title}</p>
        {description ? (
          <p className="text-xs text-muted-foreground">{description}</p>
        ) : null}
      </div>
      {children}
    </div>
  );
}

export type FormErrorLink = {
  label: string;
  message: string;
  targetId: string;
};

export function FormError({
  message,
  links,
}: {
  message: string;
  links?: FormErrorLink[];
}) {
  return (
    <Alert variant="destructive" id="form-errors">
      <CircleAlertIcon />
      <AlertTitle>Could not save</AlertTitle>
      <AlertDescription>
        <p>{message}</p>
        {links && links.length > 0 ? (
          <ul className="mt-2 grid gap-1">
            {links.map((link) => (
              <li key={`${link.targetId}-${link.message}`}>
                <a
                  href={`#${link.targetId}`}
                  className="font-medium underline underline-offset-2"
                >
                  {link.label}
                </a>
                <span className="text-destructive/80"> — {link.message}</span>
              </li>
            ))}
          </ul>
        ) : null}
      </AlertDescription>
    </Alert>
  );
}

export function SuccessNotice({ children }: { children: ReactNode }) {
  return (
    <Alert className="border-emerald-600/20 bg-emerald-500/5 text-emerald-700 dark:border-emerald-400/20 dark:bg-emerald-400/5 dark:text-emerald-400">
      <CircleCheckIcon />
      <AlertTitle>{children}</AlertTitle>
    </Alert>
  );
}
