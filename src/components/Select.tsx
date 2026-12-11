"use client";
import { useEffect, useId, useRef, useState } from "react";
import { CaretDown, Check } from "@phosphor-icons/react";

export type SelectOption = { value: string; label: string; icon?: React.ReactNode };

/**
 * The site's own dropdown, used in place of the system one: a button that opens a list in the site's style.
 * Arrow keys, Home, End, Enter, Escape and typing a first letter work as in a system dropdown, and with `name`
 * the choice is sent with the form.
 */
export default function Select({ options, value, defaultValue = "", onChange, name, placeholder = "Choose", label }: { options: SelectOption[]; value?: string; defaultValue?: string; onChange?: (value: string) => void; name?: string; placeholder?: string; label?: string }) {
  const [inner, setInner] = useState(defaultValue);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const root = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const id = useId();
  const current = value ?? inner;
  const chosen = options.find((o) => o.value === current);

  useEffect(() => {
    if (!open) return;
    const away = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", away);
    return () => document.removeEventListener("pointerdown", away);
  }, [open]);
  useEffect(() => {
    if (open) list.current?.querySelector<HTMLElement>(`[data-index="${active}"]`)?.scrollIntoView({ block: "nearest" });
  }, [open, active]);

  const pick = (option: SelectOption) => {
    if (value === undefined) setInner(option.value);
    onChange?.(option.value);
    setOpen(false);
  };
  const show = () => {
    setActive(Math.max(0, options.findIndex((o) => o.value === current)));
    setOpen(true);
  };
  const onKeyDown = (e: React.KeyboardEvent) => {
    if (!open) {
      if (["ArrowDown", "ArrowUp", "Enter", " "].includes(e.key)) {
        e.preventDefault();
        show();
      }
      return;
    }
    if (e.key === "Escape" || e.key === "Tab") setOpen(false);
    else if (e.key === "ArrowDown") setActive((i) => Math.min(options.length - 1, i + 1));
    else if (e.key === "ArrowUp") setActive((i) => Math.max(0, i - 1));
    else if (e.key === "Home") setActive(0);
    else if (e.key === "End") setActive(options.length - 1);
    else if (e.key === "Enter" || e.key === " ") pick(options[active]);
    else if (e.key.length === 1) {
      const found = options.findIndex((o) => o.label.toLowerCase().startsWith(e.key.toLowerCase()));
      if (found >= 0) setActive(found);
      return;
    } else return;
    if (e.key !== "Tab") e.preventDefault();
  };

  return (
    <div className="select" ref={root} data-open={open || undefined}>
      {name && <input type="hidden" name={name} value={current} />}
      <button type="button" className="select-button" role="combobox" aria-haspopup="listbox" aria-expanded={open} aria-controls={id} aria-label={label} aria-activedescendant={open ? `${id}-${active}` : undefined} onClick={() => (open ? setOpen(false) : show())} onKeyDown={onKeyDown}>
        <span className={"select-value" + (chosen && chosen.value ? "" : " select-value--empty")}>
          {chosen?.icon}
          {chosen ? chosen.label : placeholder}
        </span>
        <CaretDown size={18} weight="bold" className="select-caret" aria-hidden />
      </button>
      {open && (
        <ul className="select-list" role="listbox" id={id} ref={list}>
          {options.map((o, i) => (
            <li key={o.value} id={`${id}-${i}`} data-index={i} role="option" aria-selected={o.value === current} data-active={i === active || undefined} onPointerEnter={() => setActive(i)} onClick={() => pick(o)}>
              {o.icon}
              <span>{o.label}</span>
              {o.value === current && <Check size={18} weight="bold" className="select-check" aria-hidden />}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
