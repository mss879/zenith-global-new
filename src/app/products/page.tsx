import type { Metadata } from "next";
import ProductsClient from "./ProductsClient";

export const metadata: Metadata = {
  title: "Clinical Systems Showroom | Zenith Global",
  description: "Explore our certified selection of diagnostic imagers, patient monitors, theater lighting, and ICU hospital furniture.",
  keywords: "MRI, CT scanner, patient monitor, surgical lights, hospital bed, medical hardware, medical equipment Sri Lanka",
};

export default function Products() {
  return <ProductsClient />;
}
