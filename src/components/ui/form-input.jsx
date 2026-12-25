"use client";

import { useId, useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { Field, FieldDescription, FieldError, FieldLabel } from "@/components/ui/field";
import { InputGroup, InputGroupAddon, InputGroupInput, InputGroupText } from "@/components/ui/input-group";
import { useTranslation } from "react-i18next";
import Select from "react-select";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const prefixStyles = {
  control: (base) => ({
    ...base,
    height: "100%",
    minHeight: "100%",
    border: 0,
    boxShadow: "none",
    background: "transparent",
    cursor: "pointer",
  }),
  indicatorSeparator: () => ({ display: "none" }),
  menuPortal: (base) => ({ ...base, zIndex: 50 }),
  menu: (base) => ({ ...base, minWidth: 120, direction: "ltr" }),
  option: (base, state) => ({
    ...base,
    cursor: "pointer",
    fontSize: 14,
    color: state.isSelected ? "#fff" : "inherit",
    backgroundColor: state.isSelected
      ? "#00A6A6"
      : state.isFocused
        ? "#00A6A61A"
        : "transparent",
  }),
};
export default function FormInput({
  label,
  description,
  error,
  icon: Icon,
  type = "text",
  prefixOptions,
  prefixValue,
  onPrefixChange,
  placeholder,
  dir,
  required,
  id: idProp,
  ...props
}) {
  const { t, i18n } = useTranslation();
  const [show, setShow] = useState(false);
  const generatedId = useId();
  const id = idProp ?? generatedId;
  const isPassword = type === "password";
  const ToggleIcon = show ? EyeOff : Eye;
  const isRtl = i18n.dir() === "rtl";
  const hasPrefix = !!prefixOptions?.length;
  return (
    <Field className="gap-2">
      {label && (
        <FieldLabel htmlFor={id} className="text-sm font-bold text-navy">
          {label}
          {required && <span className="text-destructive">*</span>}
        </FieldLabel>
      )}

      <InputGroup
        dir={hasPrefix ? i18n.dir() : undefined}
        className={`input-group-shared ${hasPrefix ? "overflow-hidden ps-0!" : ""}`}
      >
        {hasPrefix && (
          <DropdownMenu>
            <DropdownMenuTrigger
              type="button"
              aria-label="Country code"
              className="h-full shrink-0 cursor-pointer border-e border-slate-200 bg-slate-50 px-4 text-sm text-slate-500 outline-none"
            >
              {prefixValue}
            </DropdownMenuTrigger>

            <DropdownMenuContent dir={isRtl ? "rtl" : "ltr"} align="start" className="max-h-56 min-w-32 ">
              {prefixOptions.map((item) => (
                <DropdownMenuItem
                  key={item.id}
                  onClick={() => onPrefixChange(item.code)}
                  className={`cursor-pointer gap-2 ${item.code === prefixValue ? "bg-navy/5 text-teal" : ""
                    }`}
                >
                  <span>{item.code}</span>
                  {/* <span className="text-slate-400">{item.label}</span> */}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        )}
        {Icon && (
          <InputGroupAddon align="inline-start"
            className={hasPrefix ? "order-0! ps-3! pe-0!" : undefined}>
            <Icon className="size-5 text-[#00A6A6]" />
          </InputGroupAddon>
        )}

        <InputGroupInput
          {...props}
          id={id}
          type={isPassword && show ? "text" : type}
          dir={dir ?? (type === "tel" && i18n.dir())}
          required={required}
          placeholder={`${placeholder} ${t("common.placeholder")}`}
          className={`h-full! border-0! px-2 text-sm shadow-none! ring-0! outline-none! ${isRtl ? "text-right" : "text-left"}`}
          aria-invalid={!!error}
        />

        {isPassword && (
          <InputGroupAddon align="inline-end">
            <button
              type="button"
              onClick={() => setShow((prev) => !prev)}
              aria-label={show ? "إخفاء كلمة المرور" : "إظهار كلمة المرور"}
              className="text-slate-400 hover:text-[#00A6A6]"
            >
              <ToggleIcon className="size-5" />
            </button>
          </InputGroupAddon>
        )}
      </InputGroup>
      {error ? (
        <FieldError>{error}</FieldError>
      ) : (
        description && <FieldDescription>{description}</FieldDescription>
      )}
    </Field>
  );
}