import { Suspense } from "react";
import { Container, Typography } from "@mui/material";
import { fetchProductsFromSanity, isSanityConfigured } from "@/sanity/serverClient";
import { MOCK_PRODUCTS, Product } from "@/data/mockData";
import CatalogContent from "./CatalogContent";

export default async function CatalogPage() {
  let products: Product[] = MOCK_PRODUCTS;
  if (isSanityConfigured) {
    try {
      const fetched = await fetchProductsFromSanity();
      if (fetched?.length) products = fetched;
    } catch {}
  }

  return (
    <Suspense
      fallback={
        <Container maxWidth="xl" sx={{ py: 8, textAlign: "center" }}>
          <Typography variant="body1">Loading catalog…</Typography>
        </Container>
      }
    >
      <CatalogContent initialProducts={products} />
    </Suspense>
  );
}
