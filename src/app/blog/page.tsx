import type { Metadata } from "next";
import BlogClient from "./BlogClient";

export const metadata: Metadata = {
  title: "Clinical Insights & Medical Blog | Zenith Global",
  description: "Stay informed on cutting-edge clinical hardware algorithms, intelligent hospital ward ergonomics, and distributor service standards in the region.",
  keywords: "medical blog, health informatics, clinical research Sri Lanka, MRI calibration guide, medical logistics updates",
};

export default function BlogPage() {
  return <BlogClient />;
}
