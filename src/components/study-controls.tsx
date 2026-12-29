import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { roleNames, type Role } from "@/lib/study";
export function Choice({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: { value: string; label: string }[];
}) {
  return (
    <div className="field">
      <span className="field-label">{label}</span>
      <Select value={value} onValueChange={onChange}>
        <SelectTrigger aria-label={label} className="study-select">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {options.map((o) => (
            <SelectItem key={o.value} value={o.value}>
              {o.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}
export function RolePicker({
  role,
  onChange,
  compact = false,
}: {
  role: Role;
  onChange: (v: Role) => void;
  compact?: boolean;
}) {
  return (
    <div
      className={compact ? "role-options compact" : "role-options"}
      role="group"
      aria-label="Cargo de preparação"
    >
      {(["analista", "auditor"] as const).map((r) => (
        <button
          key={r}
          type="button"
          aria-pressed={role === r}
          className={role === r ? "role-option selected" : "role-option"}
          onClick={() => onChange(r)}
        >
          <span className="radio-dot" />
          {roleNames[r]}
          <span className="role-level">Nível superior</span>
        </button>
      ))}
    </div>
  );
}
