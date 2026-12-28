import { createFileRoute } from "@tanstack/react-router";
import { Check, Zap } from "lucide-react";
import { toast } from "sonner";
import { PageHeader } from "@/components/studio/app-shell";
import { CREDIT_PACKS } from "@/lib/studio";
import { useI18n } from "@/lib/i18n";

export const Route = createFileRoute("/billing")({
  head: () => ({ meta: [{ title: "Top up Kredit — AIVERSEART" }, { name: "description", content: "Pilih paket kredit untuk membuat video dan gambar AI." }, { property: "og:title", content: "Top up Kredit — AIVERSEART" }, { property: "og:description", content: "Pilih paket kredit AIVERSEART." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] }),
  component: Billing,
});

function Billing() {
  const { t, n } = useI18n();
  return (
    <div>
      <PageHeader title={t("billing_title")} subtitle={t("billing_sub")}>
      </PageHeader>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {CREDIT_PACKS.map((p) => (
          <div key={p.id} className={`group relative flex flex-col rounded-3xl border p-6 transition-all hover:-translate-y-1 ${p.popular ? "border-silver bg-secondary" : "border-border bg-card hover:border-silver"}`}>
            {p.popular && <span className="bg-chrome absolute -top-3 start-6 rounded-full px-3 py-0.5 text-xs font-medium text-black">{t("popular")}</span>}
            <p className="text-sm text-muted-foreground">{p.name}</p>
            <p className="mt-3 flex items-center gap-2 text-3xl font-semibold"><Zap className="h-6 w-6 text-silver" />{n(p.credits)}</p>
            <p className="text-sm text-muted-foreground">{t("credits_word")}{p.bonus ? ` ${t("bonus", { n: p.bonus })}` : ""}</p>
            <p className="mt-6 text-2xl font-medium"><span dir="ltr">Rp{n(p.priceIdr)}</span></p>
            <ul className="mt-4 flex-1 space-y-2 text-sm text-muted-foreground">
              <li className="flex gap-2"><Check className="h-4 w-4 shrink-0 text-silver" /> {t("all_models")}</li>
              <li className="flex gap-2"><Check className="h-4 w-4 shrink-0 text-silver" /> {t("no_expire")}</li>
            </ul>
            <button onClick={() => toast(t("pay_soon"))} className={`mt-6 rounded-full py-2.5 text-sm font-medium transition-colors ${p.popular ? "bg-primary text-primary-foreground" : "border border-border hover:bg-secondary"}`}>{t("topup")}</button>
          </div>
        ))}
      </div>
    </div>
  );
}
