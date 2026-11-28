/*
 * From Uiverse.io by vinodjangid07 - https://uiverse.io/vinodjangid07/moody-rabbit-65
 * MIT License, Copyright (c) vinodjangid07 (Vinod Jangid)
 */
import type { ReactNode } from "react";
import "./SettingsSwitch.css";

export function SettingsSwitch({
  children,
  checked,
  onChange,
  className = "",
}: {
  children: ReactNode;
  checked: boolean;
  onChange: (checked: boolean) => void;
  className?: string;
}) {
  return (
    <label className={`setting-toggle ${className}`.trim()}>
      {children}
      <span className="peramax-settings-switch">
        <input
          className="peramax-settings-switch__input"
          type="checkbox"
          checked={checked}
          onChange={(event) => onChange(event.currentTarget.checked)}
        />
        <span className="peramax-settings-switch__track" aria-hidden="true" />
      </span>
    </label>
  );
}
