import { PlanSettingsForm } from "@/app/app/plan-settings-form";
import { Frame } from "@/components/frame";
import { products } from "@/content/products";
import { planBake } from "@/lib/bake-plan";
import { getPlanSettings, sheetChannels } from "@/lib/plan-settings";
import { requireSession } from "@/lib/session";

const conditions = { saturday: true, rain: true, market: true };

export default async function DashboardPage() {
  await requireSession();
  const settings = await getPlanSettings();

  const plan = products.map((product) => {
    const forecast = planBake(product, conditions);
    return { ...product, forecast, bake: Math.ceil((forecast * (100 + Number(settings.extra))) / 100) };
  });
  const total = plan.reduce((sum, { bake }) => sum + bake, 0);

  return (
    <Frame className="py-stack">
      <h1 className="text-title font-medium">Saturday’s bake</h1>
      <p className="mt-3 text-muted">
        Rain is forecast, and there is a street market outside. Sample data for a made-up shop.
      </p>

      <div className="mt-10 grid gap-6 lg:grid-cols-[1fr_24rem]">
        <section aria-label="Bake sheet" className="min-w-0 rounded-card border border-line p-5 sm:p-8">
          <table className="w-full text-left tabular-nums">
            <thead className="text-small text-muted">
              <tr>
                <th scope="col" className="pb-3 font-normal">
                  Product
                </th>
                <th scope="col" className="hidden pb-3 text-right font-normal sm:table-cell">
                  Usual weekday
                </th>
                <th scope="col" className="pb-3 text-right font-normal">
                  Forecast
                </th>
                <th scope="col" className="pb-3 pl-4 text-right font-normal">
                  Bake
                </th>
              </tr>
            </thead>
            <tbody>
              {plan.map((product) => (
                <tr key={product.id} className="border-t border-line">
                  <th scope="row" className="py-4 font-medium">
                    {product.name}
                  </th>
                  <td className="hidden py-3 text-right text-muted sm:table-cell">
                    {product.usual}
                  </td>
                  <td className="py-3 text-right text-muted">{product.forecast}</td>
                  <td className="py-3 pl-4 text-right text-heading font-semibold">
                    {product.bake}
                  </td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr className="border-t border-ink">
                <th scope="row" className="pt-4 font-semibold">
                  Total
                </th>
                <td className="hidden sm:table-cell" />
                <td />
                <td className="pt-4 pl-4 text-right text-heading font-semibold">
                  {total}
                </td>
              </tr>
            </tfoot>
          </table>
        </section>

        <section className="rounded-card border border-line bg-mist p-5 sm:p-8">
          <h2 className="text-heading font-semibold">Plan settings</h2>
          <p className="mt-2 mb-6 text-small text-muted">
            Saved in this browser for eight hours. The demo does not send anything.
          </p>
          <PlanSettingsForm settings={settings} channels={sheetChannels} />
        </section>
      </div>
    </Frame>
  );
}
