import { getDictionary } from "@/lib/get-dictionary";
import MyOrdersContent from "@/components/MyOrdersContent";

export default async function MyOrdersPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const dict = await getDictionary(lang);

  return <MyOrdersContent params={{ lang }} dict={dict} />;
}
