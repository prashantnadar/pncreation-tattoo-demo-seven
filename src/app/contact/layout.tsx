import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact the tattoo and piercing studio.",
};

export default function ContactLayout({ children }: LayoutProps<"/contact">) {
  return children;
}
