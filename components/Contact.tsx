"use client";

import emailjs from "@emailjs/browser";
import { useState, useRef } from "react";
import { motion } from "framer-motion";
import { Mail, MapPin, Send, MessageSquare, User } from "lucide-react";
import { SiDiscord, SiTiktok } from "react-icons/si";
import ShimmerButton from "./ShimmerButton";

export default function Contact() {
  const [formState, setFormState] = useState<"idle" | "loading" | "success">(
    "idle"
  );

  const formRef = useRef<HTMLFormElement | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormState("loading");

    if (!formRef.current) return;

    try {
      await emailjs.sendForm(
        "service_ke7agz5",
        "template_smmmnxq",
        formRef.current,
        "xc2lFPMSI_lkYDvlA"
      );

      setFormState("success");
      formRef.current.reset();

      setTimeout(() => setFormState("idle"), 3000);
    } catch (err) {
      console.error("EMAILJS ERROR:", err);
      setFormState("idle");
    }
  };

  return (
    <>
      <section
        id="contact"
        className="py-20 pb-10 relative overflow-hidden scroll-mt-16"
      >
        <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-primary-900/20 to-transparent -z-10 pointer-events-none" />

        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-3xl md:text-5xl font-bold mb-4">
                Get In Touch
              </h2>
              <p className="text-gray-300 text-base font-body leading-relaxed">
                Have a project in mind or looking to collaborate? I’d love to
                hear from you.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              <div className="space-y-8 flex flex-col justify-center">
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-lg bg-primary-500/10 text-primary-400">
                    <Mail size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg">Email</h3>
                    <p className="text-gray-300 text-sm font-body">
                      baraaprtm@gmail.com
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-lg bg-primary-500/10 text-primary-400">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg">Location</h3>
                    <p className="text-gray-300 text-sm font-body">
                      Jakarta, Indonesia
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-lg bg-primary-500/10 text-primary-400">
                    <SiDiscord size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg">Discord</h3>
                    <p className="text-gray-300 text-sm font-body">baraaprtm</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-lg bg-primary-500/10 text-primary-400">
                    <SiTiktok size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg">TikTok</h3>
                    <a
                      href="https://www.tiktok.com/@baraasoftboy"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-gray-300 text-sm font-body hover:text-primary-400 transition"
                    >
                      baraasoftboy
                    </a>
                  </div>
                </div>
              </div>

              <div className="md:col-span-2">
                <motion.form
                  ref={formRef}
                  onSubmit={handleSubmit}
                  className="bg-black/40 border border-white/10 p-8 rounded-2xl backdrop-blur-sm"
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                    <div className="space-y-2">
                      <label className="text-sm text-gray-300 font-body">
                        Your full name
                      </label>
                      <div className="relative">
                        <User className="absolute left-3 top-3 text-gray-500" />
                        <input
                          type="text"
                          name="name"
                          required
                          placeholder="Your name"
                          className="w-full bg-white/5 border border-white/10 rounded-lg py-2.5 pl-10 pr-4 text-white placeholder-gray-500 focus:outline-none focus:border-primary-500 transition-colors"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm text-gray-300 font-body">
                        Your email
                      </label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-3 text-gray-500" />
                        <input
                          type="email"
                          name="email"
                          required
                          placeholder="your@email.com"
                          className="w-full bg-white/5 border border-white/10 rounded-lg py-2.5 pl-10 pr-4 text-white placeholder-gray-500 focus:outline-none focus:border-primary-500 transition-colors"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2 mb-8">
                    <label className="text-sm text-gray-300 font-body">
                      Message
                    </label>
                    <div className="relative">
                      <MessageSquare className="absolute left-3 top-3 text-gray-500" />
                      <textarea
                        name="message"
                        rows={4}
                        required
                        placeholder="Tell me about your project..."
                        className="w-full bg-white/5 border border-white/10 rounded-lg py-2.5 pl-10 pr-4 resize-none text-white placeholder-gray-500 focus:outline-none focus:border-primary-500 transition-colors"
                      />
                    </div>
                  </div>

                  {formState === "success" ? (
                    <div className="w-full py-3 text-center text-green-400 bg-green-500/10 rounded-lg border border-green-500/20">
                      Message sent successfully! ✅
                    </div>
                  ) : (
                    <ShimmerButton
                      type="submit"
                      disabled={formState === "loading"}
                      className="w-full py-3"
                    >
                      {formState === "loading" ? "Sending..." : "Send Message"}
                      {formState !== "loading" && (
                        <Send className="ml-2 inline-block" size={18} />
                      )}
                    </ShimmerButton>
                  )}
                </motion.form>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10 bg-black/20">
        <div className="container mx-auto px-4 py-8">
          <div className="flex flex-col items-center justify-center text-center">
            <p className="text-sm text-gray-300">
              © {new Date().getFullYear()} Baraa Pratama.
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
