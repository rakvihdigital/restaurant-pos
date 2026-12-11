"use client";

import React, { useState } from "react";
import { Phone, Mail, MapPin, CheckCircle2, Clock } from "lucide-react";
import { MarketingHeader } from "@/components/layout/MarketingHeader";
import { MarketingFooter } from "@/components/layout/MarketingFooter";
import { usePos } from "@/context/PosContext";

export default function ContactPage() {
  const { addDemoLead } = usePos();
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    restaurantName: "",
    phone: "",
    email: "",
    city: "",
    outletCount: "1 Outlet",
    outletType: "Fine Dine",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.phone || !form.restaurantName) return;
    addDemoLead(form);
    setSubmitted(true);
    setForm({
      name: "",
      restaurantName: "",
      phone: "",
      email: "",
      city: "",
      outletCount: "1 Outlet",
      outletType: "Fine Dine",
    });
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-50/70">
      <MarketingHeader />

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-widest text-brand-600 mb-2">
                Book a Free Demo
              </p>
              <h1 className="text-3xl sm:text-4xl font-extrabold text-ink-950 tracking-tight">
                Talk to our restaurant POS specialists.
              </h1>
              <p className="text-sm sm:text-base text-gray-600 mt-3 leading-relaxed">
                Get a live 20-minute walkthrough tailored to your outlet format, printer hardware, and Swiggy/Zomato setup.
              </p>
            </div>

            <div className="space-y-4 bg-white p-6 rounded-2xl border border-gray-200/80 shadow-soft text-sm">
              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-brand-600 shrink-0 mt-0.5" />
                <div>
                  <p className="font-extrabold text-ink-950">Sales &amp; 24×7 Support</p>
                  <p className="text-gray-600">+91 1800-212-8900</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-brand-600 shrink-0 mt-0.5" />
                <div>
                  <p className="font-extrabold text-ink-950">Email Us</p>
                  <p className="text-gray-600">sales@dinepulse.in · support@dinepulse.in</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-brand-600 shrink-0 mt-0.5" />
                <div>
                  <p className="font-extrabold text-ink-950">Headquarters</p>
                  <p className="text-gray-600">100 Feet Road, Indiranagar, Bengaluru 560038</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-brand-600 shrink-0 mt-0.5" />
                <div>
                  <p className="font-extrabold text-ink-950">Onboarding Turnaround</p>
                  <p className="text-gray-600">Under 24 hours with complimentary menu digitization</p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-8 border border-gray-200/80 shadow-elevated">
            {submitted ? (
              <div className="py-10 text-center space-y-4">
                <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h2 className="text-2xl font-extrabold text-ink-950">We&apos;ve received your request!</h2>
                <p className="text-sm text-gray-600 max-w-md mx-auto">
                  Our onboarding specialist will contact you within 15 minutes to schedule your personalized demo.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="px-5 py-2.5 rounded-full bg-brand-600 hover:bg-brand-700 text-white text-sm font-bold shadow-brand"
                >
                  Submit Another Request
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <h2 className="text-xl font-extrabold text-ink-950">Request Your Personalized Demo</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1">Full Name *</label>
                    <input
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="e.g. Arun Krishnan"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1">Restaurant Name *</label>
                    <input
                      required
                      value={form.restaurantName}
                      onChange={(e) => setForm({ ...form, restaurantName: e.target.value })}
                      placeholder="e.g. Southern Spice Kitchen"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1">Phone Number *</label>
                    <input
                      required
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="+91 98450 00000"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1">Work Email</label>
                    <input
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="owner@restaurant.in"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1">City</label>
                    <input
                      value={form.city}
                      onChange={(e) => setForm({ ...form, city: e.target.value })}
                      placeholder="Chennai / Bengaluru / Mumbai"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1">Outlet Format</label>
                    <select
                      value={form.outletType}
                      onChange={(e) => setForm({ ...form, outletType: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm bg-white"
                    >
                      <option>Fine Dine</option>
                      <option>QSR &amp; Fast Food</option>
                      <option>Cafe &amp; Bakery</option>
                      <option>Cloud Kitchen</option>
                      <option>Food Court</option>
                      <option>Bar &amp; Brewery</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">Number of Outlets</label>
                  <div className="grid grid-cols-3 gap-2">
                    {["1 Outlet", "2-5 Outlets", "6+ Chain"].map((cnt) => (
                      <button
                        type="button"
                        key={cnt}
                        onClick={() => setForm({ ...form, outletCount: cnt })}
                        className={`py-2.5 rounded-xl text-xs font-bold border transition ${
                          form.outletCount === cnt
                            ? "bg-brand-50 border-brand-500 text-brand-700"
                            : "border-gray-200 text-gray-600 hover:bg-gray-50"
                        }`}
                      >
                        {cnt}
                      </button>
                    ))}
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white font-bold text-sm shadow-brand transition"
                >
                  Schedule Free Demo →
                </button>
              </form>
            )}
          </div>
        </div>
      </main>

      <MarketingFooter />
    </div>
  );
}
