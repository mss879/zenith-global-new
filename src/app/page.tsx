import type { Metadata } from "next";
import HomeClient from "./HomeClient";

export const metadata: Metadata = {
  title: "Zenith Global | Inspirational Medical Machines",
  description: "Specialist in the import, placement, and SLA-backed maintenance of critical healthcare systems and diagnostic imaging hardware in Sri Lanka.",
  keywords: "medical equipment, MRI scanner, 3T MRI, ECG machine, patient monitors, theater lighting, Zenith Global, medical distributor Sri Lanka",
};

export default function Home() {
  return <HomeClient />;
}
