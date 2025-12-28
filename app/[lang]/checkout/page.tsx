import { getDictionary } from "@/lib/get-dictionary";
import CheckoutForm from "@/components/CheckoutForm";

export default async function CheckoutPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const dict = await getDictionary(lang);

  return (
    <div className="container mx-auto px-4 py-8">
      <CheckoutForm dict={dict} lang={lang} />
    </div>
  );
}
