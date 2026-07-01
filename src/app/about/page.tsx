import type { Metadata } from "next";
import AboutClient from "./AboutClient";

export const metadata: Metadata = {
  title: "About Zenith Global | Certified Medical Specialist",
  description: "Learn more about Zenith Global Pvt Ltd - Sri Lanka's specialist in importing and distributing high-fidelity medical hardware, scanners, ECG machines, and operating theater equipment.",
  keywords: "about Zenith Global, medical supply Sri Lanka, biomedical engineers, manufacturer certified technicians Sri Lanka, hospital supplier Colombo",
};

export default function About() {
  return <AboutClient />;
}
