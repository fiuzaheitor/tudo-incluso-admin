"use client";

import { useState } from "react";
import CategoryIcon, { isIconName } from "@/components/categories/CategoryIcon/CategoryIcon";
import Button from "@/components/ui/Button/Button";
import Field from "@/components/ui/Field/Field";
import FormError from "@/components/ui/FormError/FormError";
import Input from "@/components/ui/Input/Input";
import Select from "@/components/ui/Select/Select";
import { useToast } from "@/contexts/ToastContext";
import { api } from "@/services/api";
import type { Category, ItemType } from "@/types/api";
import { itemTypes, typeLabels } from "@/utils/labels";
import styles from "./CategoryForm.module.scss";

const suggestions = [
  "laptop",
  "monitor",
  "pc-case",
  "cpu",
  "hard-drive",
  "keyboard",
  "mouse",
  "printer",
  "router",
  "smartphone",
  "headphones",
  "projector",
  "server",
  "wrench",
  "shield-check",
  "cloud",
];

export default function CategoryForm({ category, onSaved, onCancel }: { category?: Category; onSaved: () => void; onCancel: () => void }) {
  const toast = useToast();
  const [name, setName] = useState(category?.name ?? "");
  const [type, setType] = useState<ItemType>(category?.type ?? "product");
  const [icon, setIcon] = useState(category?.icon ?? "");
  const [errors, setErrors] = useState<{ name?: string; icon?: string }>({});
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const iconName = icon.trim().toLowerCase();

  async function onSubmit(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const next = {
      name: name.trim() ? undefined : "Informe o nome da categoria.",
      icon: !iconName
        ? "Informe o nome de um ícone."
        : isIconName(iconName)
          ? undefined
          : "Ícone não encontrado no Lucide. Confira o nome em lucide.dev/icons.",
    };
    setErrors(next);
    setError("");
    if (next.name || next.icon) {
      (form.elements.namedItem(next.name ? "name" : "icon") as HTMLInputElement).focus();
      return;
    }

    setSaving(true);
    try {
      const body = { name: name.trim(), type, icon: iconName };
      if (category) await api(`/api/admin/categories/${category.id}`, "PUT", body);
      else await api("/api/admin/categories", "POST", body);
      toast(category ? "Categoria atualizada." : `Categoria “${body.name}” criada.`);
      onSaved();
    } catch (err) {
      setError((err as Error).message);
      setSaving(false);
    }
  }

  function chooseIcon(value: string) {
    setIcon(value);
    setErrors((current) => ({ ...current, icon: undefined }));
  }

  return (
    <form noValidate onSubmit={onSubmit} className={styles.form}>
      <div className={styles.row}>
        <Field label="Nome" error={errors.name}>
          {(props) => (
            <Input
              {...props}
              name="name"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                setErrors((current) => ({ ...current, name: undefined }));
              }}
            />
          )}
        </Field>
        <Field label="Tipo">
          {(props) => (
            <Select {...props} name="type" value={type} onChange={(e) => setType(e.target.value as ItemType)}>
              {itemTypes.map((value) => (
                <option key={value} value={value}>
                  {typeLabels[value]}
                </option>
              ))}
            </Select>
          )}
        </Field>
      </div>

      <Field
        label="Ícone"
        error={errors.icon}
        hint={
          <>
            Nome de um ícone do{" "}
            <a href="https://lucide.dev/icons" target="_blank" rel="noreferrer" className={styles.hintLink}>
              Lucide
            </a>
            , como laptop ou wrench.
          </>
        }
      >
        {(props) => (
          <div className={styles.iconField}>
            <span className={styles.preview}>
              <CategoryIcon name={iconName} size={20} />
            </span>
            <Input
              {...props}
              name="icon"
              value={icon}
              mono
              autoCapitalize="off"
              autoComplete="off"
              spellCheck={false}
              onChange={(e) => chooseIcon(e.target.value)}
            />
          </div>
        )}
      </Field>

      <div role="group" aria-label="Sugestões de ícone" className={styles.suggestions}>
        {suggestions.map((suggestion) => (
          <button
            key={suggestion}
            type="button"
            title={suggestion}
            aria-label={suggestion}
            aria-pressed={iconName === suggestion}
            onClick={() => chooseIcon(suggestion)}
            className={styles.suggestion}
          >
            <CategoryIcon name={suggestion} />
          </button>
        ))}
      </div>

      <FormError message={error} />

      <div className={styles.buttons}>
        <Button onClick={onCancel}>Cancelar</Button>
        <Button type="submit" variant="primary" disabled={saving}>
          {saving ? "Salvando…" : category ? "Salvar alterações" : "Criar categoria"}
        </Button>
      </div>
    </form>
  );
}
