import { Search } from "lucide-react";
import styles from "./SearchForm.module.scss";

export default function SearchForm({
  label,
  placeholder,
  value,
  onSearch,
}: {
  label: string;
  placeholder: string;
  value: string;
  onSearch: (query: string) => void;
}) {
  return (
    <form
      role="search"
      className={styles.form}
      onSubmit={(e) => {
        e.preventDefault();
        onSearch(String(new FormData(e.currentTarget).get("q") ?? "").trim());
      }}
    >
      <label>
        <span className="srOnly">{label}</span>
        <Search className={styles.icon} aria-hidden />
        <input
          key={value}
          name="q"
          type="search"
          defaultValue={value}
          placeholder={placeholder}
          onChange={(e) => e.target.value === "" && value && onSearch("")}
          className={styles.input}
        />
      </label>
    </form>
  );
}
