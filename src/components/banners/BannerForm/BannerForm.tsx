"use client";

import { useState } from "react";
import Button from "@/components/ui/Button/Button";
import Field from "@/components/ui/Field/Field";
import FormError from "@/components/ui/FormError/FormError";
import Input from "@/components/ui/Input/Input";
import Switch from "@/components/ui/Switch/Switch";
import Thumb from "@/components/ui/Thumb/Thumb";
import { useToast } from "@/contexts/ToastContext";
import { api } from "@/services/api";
import type { Banner, BannerInput } from "@/types/api";
import { isImageUrl, isLinkTarget, isWholeNumber } from "@/utils/validation";
import styles from "./BannerForm.module.scss";

type FormState = Omit<BannerInput, "sortOrder"> & { sortOrder: string };
type Errors = Partial<Record<keyof FormState, string>>;

export const toBannerInput = (banner: Banner): BannerInput => ({
  title: banner.title,
  subtitle: banner.subtitle,
  imageUrl: banner.imageUrl,
  ctaLabel: banner.ctaLabel,
  ctaHref: banner.ctaHref,
  active: banner.active,
  sortOrder: banner.sortOrder,
});

export default function BannerForm({
  banner,
  nextOrder,
  onSaved,
  onCancel,
}: {
  banner?: Banner;
  nextOrder: number;
  onSaved: () => void;
  onCancel: () => void;
}) {
  const toast = useToast();
  const [form, setForm] = useState<FormState>(() =>
    banner
      ? { ...toBannerInput(banner), sortOrder: String(banner.sortOrder) }
      : { title: "", subtitle: "", imageUrl: "", ctaLabel: "", ctaHref: "", active: true, sortOrder: String(nextOrder) },
  );
  const [errors, setErrors] = useState<Errors>({});
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  function set<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((current) => ({ ...current, [key]: value }));
    setErrors((current) => ({ ...current, [key]: undefined }));
  }

  async function onSubmit(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    const next: Errors = {};
    if (!form.title.trim()) next.title = "Informe o título do banner.";
    if (!isImageUrl(form.imageUrl)) {
      next.imageUrl = form.imageUrl.trim() ? "Use um endereço https:// ou um caminho que comece com /." : "Informe a imagem do banner.";
    }
    if (!form.ctaLabel.trim()) next.ctaLabel = "Informe o texto do botão.";
    if (!isLinkTarget(form.ctaHref)) next.ctaHref = "Use um caminho que comece com / ou um endereço completo.";
    if (!isWholeNumber(form.sortOrder)) next.sortOrder = "Informe um número inteiro, zero ou maior.";
    setErrors(next);
    setError("");
    if (Object.keys(next).length > 0) {
      const first = Array.from(e.currentTarget.elements).find((el) => (el as HTMLInputElement).name in next);
      (first as HTMLElement | undefined)?.focus();
      return;
    }

    const input: BannerInput = {
      title: form.title.trim(),
      subtitle: form.subtitle.trim(),
      imageUrl: form.imageUrl.trim(),
      ctaLabel: form.ctaLabel.trim(),
      ctaHref: form.ctaHref.trim(),
      active: form.active,
      sortOrder: Number(form.sortOrder),
    };
    setSaving(true);
    try {
      if (banner) await api(`/api/admin/banners/${banner.id}`, "PUT", input);
      else await api("/api/admin/banners", "POST", input);
      toast(banner ? "Banner atualizado." : `Banner “${input.title}” criado.`);
      onSaved();
    } catch (err) {
      setError((err as Error).message);
      setSaving(false);
    }
  }

  return (
    <form noValidate onSubmit={onSubmit} className={styles.form}>
      <Field label="Título" error={errors.title}>
        {(props) => <Input {...props} name="title" value={form.title} onChange={(e) => set("title", e.target.value)} />}
      </Field>
      <Field label="Subtítulo (opcional)">
        {(props) => <Input {...props} name="subtitle" value={form.subtitle} onChange={(e) => set("subtitle", e.target.value)} />}
      </Field>
      <div className={styles.imageGroup}>
        <Field
          label="Endereço da imagem"
          hint="URL https:// completa ou caminho de um arquivo da loja começando com /, como /banners/semana-tech.webp."
          error={errors.imageUrl}
        >
          {(props) => (
            <Input
              {...props}
              name="imageUrl"
              inputMode="url"
              value={form.imageUrl}
              onChange={(e) => set("imageUrl", e.target.value)}
              placeholder="https://"
            />
          )}
        </Field>
        <Thumb src={form.imageUrl} alt="Prévia da imagem do banner" className={styles.preview} />
      </div>
      <div className={styles.pair}>
        <Field label="Texto do botão" error={errors.ctaLabel}>
          {(props) => <Input {...props} name="ctaLabel" value={form.ctaLabel} onChange={(e) => set("ctaLabel", e.target.value)} />}
        </Field>
        <Field label="Link do botão" hint="Caminho da loja, como /ofertas." error={errors.ctaHref}>
          {(props) => (
            <Input {...props} name="ctaHref" mono value={form.ctaHref} onChange={(e) => set("ctaHref", e.target.value)} placeholder="/" />
          )}
        </Field>
      </div>
      <div className={styles.pair}>
        <Field label="Ordem" hint="Banners com número menor aparecem primeiro." error={errors.sortOrder}>
          {(props) => (
            <Input
              {...props}
              name="sortOrder"
              type="number"
              min={0}
              step={1}
              inputMode="numeric"
              mono
              value={form.sortOrder}
              onChange={(e) => set("sortOrder", e.target.value)}
            />
          )}
        </Field>
        <div className={styles.activeSwitch}>
          <Switch label="Ativo" hint="Aparece na página inicial da loja." checked={form.active} onChange={(value) => set("active", value)} />
        </div>
      </div>

      <FormError message={error} />

      <div className={styles.buttons}>
        <Button onClick={onCancel}>Cancelar</Button>
        <Button type="submit" variant="primary" disabled={saving}>
          {saving ? "Salvando…" : banner ? "Salvar alterações" : "Criar banner"}
        </Button>
      </div>
    </form>
  );
}
