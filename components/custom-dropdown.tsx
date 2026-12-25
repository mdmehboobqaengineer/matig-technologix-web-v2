"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import { DropdownIcon, type DropdownIconName } from "@/components/dropdown-icons";

export type CustomDropdownOption = {
  value: string;
  label: string;
  description: string;
  icon: DropdownIconName;
};

type CustomDropdownProps = {
  name: string;
  label: string;
  icon: DropdownIconName;
  value: string;
  placeholder: string;
  options: CustomDropdownOption[];
  onChange: (value: string) => void;
  describedBy?: string;
};

export default function CustomDropdown({
  name,
  label,
  icon,
  value,
  placeholder,
  options,
  onChange,
  describedBy,
}: CustomDropdownProps) {
  const reactId = useId().replace(/:/g, "");
  const labelId = `${name}-${reactId}-label`;
  const buttonId = `${name}-${reactId}-button`;
  const listboxId = `${name}-${reactId}-listbox`;
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const optionRefs = useRef<Array<HTMLDivElement | null>>([]);
  const [open, setOpen] = useState(false);
  const selectedIndex = useMemo(
    () => options.findIndex((option) => option.value === value),
    [options, value],
  );
  const [highlightedIndex, setHighlightedIndex] = useState(selectedIndex >= 0 ? selectedIndex : 0);
  const selected = selectedIndex >= 0 ? options[selectedIndex] : undefined;

  useEffect(() => {
    if (!open) return;
    setHighlightedIndex(selectedIndex >= 0 ? selectedIndex : 0);
  }, [open, selectedIndex]);

  useEffect(() => {
    if (!open) return;
    optionRefs.current[highlightedIndex]?.scrollIntoView({ block: "nearest" });
  }, [highlightedIndex, open]);

  useEffect(() => {
    if (!open) return;

    function onPointerDown(event: PointerEvent) {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    }

    function onFocusIn(event: FocusEvent) {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    }

    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("focusin", onFocusIn);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("focusin", onFocusIn);
    };
  }, [open]);

  function choose(index: number) {
    const option = options[index];
    if (!option) return;
    onChange(option.value);
    setHighlightedIndex(index);
    setOpen(false);
    buttonRef.current?.focus();
  }

  function openMenu(index = selectedIndex >= 0 ? selectedIndex : 0) {
    setHighlightedIndex(Math.min(Math.max(index, 0), options.length - 1));
    setOpen(true);
  }

  function onButtonKeyDown(event: React.KeyboardEvent<HTMLButtonElement>) {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      if (open) setHighlightedIndex((index) => (index + 1) % options.length);
      else openMenu(selectedIndex >= 0 ? selectedIndex : 0);
      return;
    }
    if (event.key === "ArrowUp") {
      event.preventDefault();
      if (open) setHighlightedIndex((index) => (index - 1 + options.length) % options.length);
      else openMenu(selectedIndex >= 0 ? selectedIndex : options.length - 1);
      return;
    }
    if (event.key === "Home" && open) {
      event.preventDefault();
      setHighlightedIndex(0);
      return;
    }
    if (event.key === "End" && open) {
      event.preventDefault();
      setHighlightedIndex(options.length - 1);
      return;
    }
    if ((event.key === "Enter" || event.key === " ") && open) {
      event.preventDefault();
      choose(highlightedIndex);
      return;
    }
    if (event.key === "Escape" && open) {
      event.preventDefault();
      setOpen(false);
      return;
    }
    if (event.key === "Tab") setOpen(false);
  }

  return (
    <div className="custom-dropdown-field">
      <span className="field-label" id={labelId}>
        <span className="field-icon" aria-hidden="true"><DropdownIcon name={icon} /></span>
        {label}
      </span>
      <div
        ref={rootRef}
        className={`custom-dropdown${open ? " is-open" : ""}${selected ? " is-selected" : ""}`}
      >
        <input type="hidden" name={name} value={value} />
        <button
          ref={buttonRef}
          id={buttonId}
          type="button"
          className="custom-dropdown-button"
          aria-haspopup="listbox"
          aria-expanded={open}
          aria-controls={listboxId}
          aria-labelledby={`${labelId} ${buttonId}`}
          aria-describedby={describedBy}
          aria-activedescendant={open ? `${listboxId}-option-${highlightedIndex}` : undefined}
          onClick={() => (open ? setOpen(false) : openMenu())}
          onKeyDown={onButtonKeyDown}
        >
          <span className="custom-dropdown-icon" aria-hidden="true">
            <DropdownIcon name={selected?.icon || icon} />
          </span>
          <span className="custom-dropdown-copy">
            <strong>{selected?.label || placeholder}</strong>
            {selected && <small>{selected.description}</small>}
          </span>
          <span className="custom-dropdown-chevron" aria-hidden="true">
            <svg viewBox="0 0 24 24" focusable="false">
              <path d="m6.5 9.25 5.5 5.5 5.5-5.5" />
            </svg>
          </span>
        </button>

        {open && (
          <div
            id={listboxId}
            className="custom-dropdown-menu"
            role="listbox"
            aria-labelledby={labelId}
          >
            {options.map((option, index) => {
              const isSelected = option.value === value;
              const isHighlighted = index === highlightedIndex;
              return (
                <div
                  key={option.value || "empty"}
                  ref={(element) => {
                    optionRefs.current[index] = element;
                  }}
                  id={`${listboxId}-option-${index}`}
                  className={`custom-dropdown-option${isSelected ? " is-selected" : ""}${isHighlighted ? " is-highlighted" : ""}`}
                  role="option"
                  aria-selected={isSelected}
                  onMouseEnter={() => setHighlightedIndex(index)}
                  onMouseDown={(event) => event.preventDefault()}
                  onClick={() => choose(index)}
                >
                  <span className="custom-dropdown-option-icon" aria-hidden="true"><DropdownIcon name={option.icon} /></span>
                  <span className="custom-dropdown-option-copy">
                    <strong>{option.label}</strong>
                    <small>{option.description}</small>
                  </span>
                  <span className="custom-dropdown-check" aria-hidden="true">
                    {isSelected && (
                      <svg viewBox="0 0 24 24" focusable="false">
                        <path d="m5 12.5 4.25 4.25L19 7" />
                      </svg>
                    )}
                  </span>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
