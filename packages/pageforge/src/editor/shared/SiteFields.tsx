import type { ChangeEventHandler } from "react";

import { TextField, type TextFieldProps } from "@mystudio/ui/text-field";

type SiteFieldProps = Pick<
  TextFieldProps,
  "aria-describedby" | "aria-invalid" | "defaultValue" | "placeholder"
> & { onChange?: ChangeEventHandler<HTMLInputElement>; value?: string };

export function SiteNameField(props: SiteFieldProps) {
  return <TextField {...props} label="Site name" maxLength={120} name="title" required />;
}

export function SiteHandleField({
  required = true,
  ...props
}: SiteFieldProps & { pattern?: string; required?: boolean }) {
  return (
    <TextField
      {...props}
      autoCapitalize="none"
      label="Site handle"
      maxLength={50}
      minLength={3}
      name="handle"
      required={required}
    />
  );
}
