import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster as Sonner } from "@/components/ui/sonner";
import BundleProductPage from "./BundleProductPage";
import { DUO_CONFIG } from "@/lib/duoBundle";
import type { Locale } from "@/lib/i18n/config";
import type { ProductReview } from "@/lib/junip";

const queryClient = new QueryClient({
  defaultOptions: { queries: { staleTime: 60_000, refetchOnWindowFocus: false } },
});

interface Props {
  locale?: Locale;
  initialAvailable?: boolean;
  initialAltAvailable?: boolean;
  reviews?: ProductReview[];
}

export default function BundleDuoPageWrapper({
  locale,
  initialAvailable,
  initialAltAvailable,
  reviews,
}: Props) {
  return (
    <QueryClientProvider client={queryClient}>
      <BundleProductPage
        cfg={DUO_CONFIG}
        locale={locale}
        initialAvailable={initialAvailable}
        initialAltAvailable={initialAltAvailable}
        reviews={reviews}
      />
      <Sonner />
    </QueryClientProvider>
  );
}
