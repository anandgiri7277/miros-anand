"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { ChevronDownIcon } from "@/components/icons";

interface CustomSelectOption {
  label: string;
  value: string;
}

interface CustomSelectProps {
  id?: string;
  ariaLabel?: string;
  value: string;
  options: (string | CustomSelectOption)[];
  placeholder?: string;
  icon?: ReactNode;
  onChange: (value: string) => void;
  triggerClassName?: string;
  menuClassName?: string;
  selectedLabelClassName?: string;
  placeholderClassName?: string;
  iconClassName?: string;
}

export function CustomSelect({
  id,
  ariaLabel,
  value,
  options,
  placeholder = "Select an option",
  icon,
  onChange,
  triggerClassName = "h-[48px] bg-surface-page px-space-16 border-b border-stroke-divider",
  menuClassName = "",
  selectedLabelClassName = "text-ink-primary",
  placeholderClassName = "text-ink-placeholder",
  iconClassName = "text-icon-default",
}: CustomSelectProps) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    function handleOutside(e: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    function handleKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("keydown", handleKey);
    };
  }, [open]);

  const normalized: CustomSelectOption[] = options.map((opt) =>
    typeof opt === "string" ? { label: opt, value: opt } : opt
  );
  const selected = normalized.find((opt) => opt.value === value);
  const displayLabel = selected ? selected.label : placeholder;

  return (
    <div ref={containerRef} className="relative w-full">
      <button
        id={id}
        type="button"
        aria-label={ariaLabel}
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
        className={`relative flex w-full items-center gap-space-12 text-left transition-colors cursor-pointer focus:outline-none ${triggerClassName} ${
          open ? "border-b-2 border-stroke-action-primary" : ""
        }`}
      >
        {icon}
        <span
          className={`flex-1 truncate font-secondary font-normal text-input pr-space-20 ${
            selected ? selectedLabelClassName : placeholderClassName
          }`}
        >
          {displayLabel}
        </span>
        <ChevronDownIcon
          size={16}
          className={`pointer-events-none shrink-0 transition-transform duration-200 ${iconClassName} ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      {open && (
        <ul
          role="listbox"
          aria-label={ariaLabel}
          className={`absolute left-0 right-0 top-[calc(100%+4px)] z-40 max-h-[240px] overflow-y-auto bg-surface-page border border-stroke-subtle shadow-lg py-1 ${menuClassName}`}
        >
          {normalized.map((opt) => {
            const isSelected = value === opt.value;
            return (
              <li
                key={`${opt.value}-${opt.label}`}
                role="option"
                aria-selected={isSelected}
                onClick={() => {
                  onChange(opt.value);
                  setOpen(false);
                }}
                className={`px-space-16 py-space-12 font-secondary text-input cursor-pointer transition-colors ${
                  isSelected
                    ? "bg-surface-input font-semibold text-ink-primary"
                    : "text-ink-secondary hover:bg-surface-input hover:text-ink-primary"
                }`}
              >
                {opt.label}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

