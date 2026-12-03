"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import Button from "@/components/ui/Button/Button";
import Card from "@/components/ui/Card/Card";
import Field from "@/components/ui/Field/Field";
import FormError from "@/components/ui/FormError/FormError";
import Input from "@/components/ui/Input/Input";
import MoneyInput from "@/components/ui/MoneyInput/MoneyInput";
import Select from "@/components/ui/Select/Select";
import Switch from "@/components/ui/Switch/Switch";
import TextArea from "@/components/ui/TextArea/TextArea";
import Thumb from "@/components/ui/Thumb/Thumb";
import { useToast } from "@/contexts/ToastContext";
import { api } from "@/services/api";
import type { AdminItem, Category, ItemInput, ItemType } from "@/types/api";
import { itemTypes, priceLabels, typeLabels } from "@/utils/labels";
import { isImageUrl, isSpecLine, isWholeNumber } from "@/utils/validation";
import styles from "./ItemForm.module.scss";

type FormState = {
  type: ItemType;
  name: string;
  shortDescription: string;
  description: string;
  specs: string;
  imageUrl: string;
  price: string;
  oldPrice: string;
  stock: string;
  featured: boolean;
  active: boolean;
  categoryId: string;
};

type Errors = Partial<Record<keyof FormState, string>>;

const stockHints: Record<ItemType, string> = {
  product: "A loja recusa pedidos acima do estoque e desconta cada venda.",
  service: "Serviços não usam controle de estoque na loja.",
  rental: "Quantidade de equipamentos para locação, apenas informativa.",
};

function toForm(item?: AdminItem): FormState {
  if (!item) {
    return {
      type: "product",
      name: "",
      shortDescription: "",
      description: "",
      specs: "",
      imageUrl: "",
      price: "",
      oldPrice: "",
      stock: "0",
      featured: false,
      active: true,
      categoryId: "",
    };
  }
  return {
    type: item.type,
    name: item.name,
    shortDescription: item.shortDescription,
    description: item.description,
    specs: item.specs,
    imageUrl: item.imageUrl,
    price: String(item.price),
    oldPrice: item.oldPrice === null ? "" : String(item.oldPrice),
    stock: String(item.stock),
    featured: item.featured,
    active: item.active,
    categoryId: String(item.categoryId),
  };
}

function validate(form: FormState): Errors {
  const errors: Errors = {};
  const price = Number(form.price);
  if (!form.name.trim()) errors.name = "Informe o nome do item.";
  if (!form.shortDescription.trim()) errors.shortDescription = "Escreva uma descrição curta.";
  if (!form.description.trim()) errors.description = "Escreva a descrição completa.";
  const badLine = form.specs.split("\n").findIndex((line) => line.trim() && !isSpecLine(line));
  if (badLine >= 0) errors.specs = `A linha ${badLine + 1} não segue o formato Rótulo: valor.`;
  if (!isImageUrl(form.imageUrl)) {
    errors.imageUrl = form.imageUrl.trim()
      ? "Use um endereço https:// ou um caminho que comece com /."
      : "Informe a imagem do item.";
  }
  if (!form.price.trim() || !(price > 0)) errors.price = "Informe um valor maior que zero.";
  if (form.oldPrice.trim() && !(Number(form.oldPrice) > price)) errors.oldPrice = "O preço anterior precisa ser maior que o preço atual.";
  if (!isWholeNumber(form.stock)) errors.stock = "Informe um número inteiro, zero ou maior.";
  if (!form.categoryId) errors.categoryId = "Escolha uma categoria.";
  return errors;
}

export default function ItemForm({ item, categories }: { item?: AdminItem; categories: Category[] }) {
  const router = useRouter();
  const toast = useToast();
  const [form, setForm] = useState(() => toForm(item));
  const [errors, setErrors] = useState<Errors>({});
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const typeCategories = categories.filter((category) => category.type === form.type);

  function set<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((current) => ({ ...current, [key]: value }));
    setErrors((current) => ({ ...current, [key]: undefined }));
  }

  function setType(type: ItemType) {
    setForm((current) => ({
      ...current,
      type,
      categoryId: categories.some((c) => String(c.id) === current.categoryId && c.type === type) ? current.categoryId : "",
    }));
  }

  async function onSubmit(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    const next = validate(form);
    setErrors(next);
    setError("");
    if (Object.keys(next).length > 0) {
      const first = Array.from(e.currentTarget.elements).find((el) => (el as HTMLInputElement).name in next);
      (first as HTMLElement | undefined)?.focus();
      return;
    }

    const input: ItemInput = {
      type: form.type,
      name: form.name.trim(),
      shortDescription: form.shortDescription.trim(),
      description: form.description.trim(),
      specs: form.specs
        .split("\n")
        .map((line) => line.trim())
        .filter(Boolean)
        .join("\n"),
      imageUrl: form.imageUrl.trim(),
      price: Number(form.price),
      oldPrice: form.oldPrice.trim() ? Number(form.oldPrice) : null,
      stock: Number(form.stock),
      featured: form.featured,
      active: form.active,
      categoryId: Number(form.categoryId),
    };

    setSaving(true);
    try {
      if (item) {
        await api(`/api/admin/items/${item.id}`, "PUT", input);
        toast("Alterações salvas.");
      } else {
        await api("/api/admin/items", "POST", input);
        setForm(toForm());
        toast(`Item “${input.name}” criado.`);
      }
      setSaving(false);
      router.push("/itens");
    } catch (err) {
      setError((err as Error).message);
      setSaving(false);
    }
  }

  return (
    <form noValidate onSubmit={onSubmit} className={styles.form}>
      <div className={styles.columns}>
        <Card title="Informações">
          <div className={styles.stack}>
            <div className={styles.typeRow}>
              <Field label="Tipo">
                {(props) => (
                  <Select {...props} name="type" value={form.type} onChange={(e) => setType(e.target.value as ItemType)}>
                    {itemTypes.map((type) => (
                      <option key={type} value={type}>
                        {typeLabels[type]}
                      </option>
                    ))}
                  </Select>
                )}
              </Field>
              <Field label="Nome" error={errors.name}>
                {(props) => <Input {...props} name="name" value={form.name} onChange={(e) => set("name", e.target.value)} />}
              </Field>
            </div>
            <Field label="Descrição curta" hint="Aparece nos cards e nas buscas da loja." error={errors.shortDescription}>
              {(props) => (
                <Input
                  {...props}
                  name="shortDescription"
                  value={form.shortDescription}
                  onChange={(e) => set("shortDescription", e.target.value)}
                />
              )}
            </Field>
            <Field label="Descrição" error={errors.description}>
              {(props) => (
                <TextArea
                  {...props}
                  name="description"
                  rows={5}
                  value={form.description}
                  onChange={(e) => set("description", e.target.value)}
                />
              )}
            </Field>
            <Field label="Especificações" hint="Uma especificação por linha, no formato Rótulo: valor." error={errors.specs}>
              {(props) => (
                <TextArea
                  {...props}
                  name="specs"
                  rows={7}
                  mono
                  value={form.specs}
                  onChange={(e) => set("specs", e.target.value)}
                  placeholder={"Processador: Ryzen 7 7800X3D\nMemória: 32 GB DDR5"}
                />
              )}
            </Field>
          </div>
        </Card>

        <div className={styles.sideColumn}>
          <Card title="Imagem">
            <div className={styles.imageStack}>
              <Thumb src={form.imageUrl} alt="Prévia da imagem do item" className={styles.preview} eager />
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
            </div>
          </Card>

          <Card title="Preço e estoque">
            <div className={styles.stack}>
              <Field label={priceLabels[form.type]} error={errors.price}>
                {(props) => <MoneyInput {...props} name="price" value={form.price} onChange={(value) => set("price", value)} />}
              </Field>
              <Field label="Preço anterior (opcional)" hint="Preencha para mostrar o item como oferta na loja." error={errors.oldPrice}>
                {(props) => (
                  <MoneyInput {...props} name="oldPrice" value={form.oldPrice} onChange={(value) => set("oldPrice", value)} />
                )}
              </Field>
              <Field label="Estoque" hint={stockHints[form.type]} error={errors.stock}>
                {(props) => (
                  <Input
                    {...props}
                    name="stock"
                    type="number"
                    min={0}
                    step={1}
                    inputMode="numeric"
                    mono
                    value={form.stock}
                    onChange={(e) => set("stock", e.target.value)}
                  />
                )}
              </Field>
            </div>
          </Card>

          <Card title="Organização">
            <div className={styles.stack}>
              <Field
                label="Categoria"
                error={errors.categoryId}
                hint={
                  typeCategories.length === 0 ? (
                    <>
                      Nenhuma categoria de {typeLabels[form.type]} ainda.{" "}
                      <Link href="/categorias" className={styles.hintLink}>
                        Criar categoria
                      </Link>
                    </>
                  ) : undefined
                }
              >
                {(props) => (
                  <Select {...props} name="categoryId" value={form.categoryId} onChange={(e) => set("categoryId", e.target.value)}>
                    <option value="">Escolha uma categoria</option>
                    {typeCategories.map((category) => (
                      <option key={category.id} value={category.id}>
                        {category.name}
                      </option>
                    ))}
                  </Select>
                )}
              </Field>
              <Switch
                label="Em destaque"
                hint="Aparece nas vitrines da página inicial."
                checked={form.featured}
                onChange={(value) => set("featured", value)}
              />
              <Switch label="Ativo" hint="Itens inativos ficam fora da loja." checked={form.active} onChange={(value) => set("active", value)} />
            </div>
          </Card>
        </div>
      </div>

      <FormError message={error} />

      <div className={styles.footer}>
        <Button href="/itens">Cancelar</Button>
        <Button type="submit" variant="primary" disabled={saving}>
          {saving ? "Salvando…" : item ? "Salvar alterações" : "Criar item"}
        </Button>
      </div>
    </form>
  );
}
