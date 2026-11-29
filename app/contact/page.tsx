
import Contact from "@/components/pages/Contact";

export const metadata = {
  title: "Contact | Your Store",
  description: "Get in touch with us. We'd love to hear from you.",
};

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-[#E7E5DE] text-[#1B1C19]">
      <Contact />
    </main>
  );
}
