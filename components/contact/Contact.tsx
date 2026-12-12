"use client";
import React, { useState } from "react";
import { Send, MapPin, Phone, Mail, Clock } from "lucide-react";
import Logo from "../shared/Logo";

export default function ContactUs() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    message: "",
    subject: "",
  });

  const handleInputChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value, type } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]:
        type === "checkbox" ? (e.target as HTMLInputElement).checked : value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    // Add your form submission logic here
  };

  return (
    <section className="py-16">
      <div className="grid grid-cols-1 overflow-hidden rounded-lg border-[1.5px] border-ink lg:grid-cols-2" data-reveal="up">
        {/* Left Side - Dark Background with Image */}
        <div className="relative flex flex-col justify-between bg-ink p-8 sm:p-10">
          {/* Background Pattern */}
          <div className="absolute inset-0 opacity-20">
            <div className="absolute top-20 left-20 w-32 h-32 border border-flour/30 rounded-md transform rotate-12"></div>
            <div className="absolute bottom-40 right-16 w-24 h-24 border border-flour/30 rounded-md transform -rotate-12"></div>
            <div className="absolute top-1/2 left-1/4 w-16 h-16 border border-flour/30 rounded-md transform rotate-45"></div>
          </div>

          {/* Logo/Brand */}
          <div className="relative z-10">
            <Logo tone="dark" />
          </div>

          {/* Central Visual Element */}
          <div className="relative z-10 flex-1 py-16 flex items-center justify-center">
            <div className="relative">
              {/* Stacked plates */}
              <div className="relative w-40 h-40 mx-auto" data-reveal="zoom" data-reveal-delay="350">
                <div className="absolute inset-0 rounded-full bg-jam rotate-12"></div>
                <div className="absolute inset-3 rounded-full border-4 border-flour bg-paper -rotate-6"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-5xl">🍽️</div>
                </div>
              </div>
            </div>
          </div>

          {/* Testimonial */}
          <div className="relative z-10 rounded-md border border-flour/25 bg-flour/10 p-6" data-reveal="up" data-reveal-delay="500">
            <p className="mb-4 text-sm leading-relaxed text-flour/90">
              &quot;Dining at FoodieBite has been an absolute pleasure from
              start to finish. Their team&apos;s expertise in culinary arts
              allowed them to bring our vision to life with precision and
              creativity. They don&apos;t just serve food; they craft an
              immersive dining experience that perfectly reflects our refined
              identity.&quot;
            </p>
            <div>
              <div className="font-display text-base italic text-butter">
                Maria Johnson
              </div>
              <div className="text-xs italic text-flour/70">
                Food Critic at Culinary Excellence
              </div>
            </div>
          </div>
          {/* Contact Info */}
          <div className="mt-12 ">
            <div className="grid grid-cols-1 sm:grid-cols-2 w-full gap-6 text-sm">
              <div className="flex items-center gap-2 text-flour">
                <MapPin className="w-4 h-4 text-butter" />
                <span>123 Main Street, Downtown</span>
              </div>
              <div className="flex items-center gap-2 text-flour">
                <Phone className="w-4 h-4 text-butter" />
                <span>+880 123-4567</span>
              </div>
              <div className="flex items-center gap-2 text-flour">
                <Mail className="w-4 h-4 text-butter" />
                <span>foodiebite@gmail.com</span>
              </div>
              <div className="flex items-center gap-2 text-flour">
                <Clock className="w-4 h-4 text-butter" />
                <span>Mon-Sun 9AM-11PM</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side - Contact Form */}
        <div className="flex flex-col justify-center bg-paper px-6 py-10 sm:p-10">
          <div className="w-full">
            {/* Header */}
            <div className="mb-8">
              <h2 className="mb-4 text-3xl text-ink lg:text-4xl">
                Have a reservation in mind? Let&apos;s plan it together.
              </h2>
            </div>

            {/* Contact Form */}
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Name Fields */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="firstName"
                    className="field-label"
                  >
                    First name
                  </label>
                  <input
                    type="text"
                    id="firstName"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleInputChange}
                    placeholder="First Name"
                    className="field"
                    required
                  />
                </div>
                <div>
                  <label
                    htmlFor="lastName"
                    className="field-label"
                  >
                    Last name
                  </label>
                  <input
                    type="text"
                    id="lastName"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleInputChange}
                    placeholder="Last Name"
                    className="field"
                    required
                  />
                </div>
              </div>

              {/* Email Field */}
              <div>
                <label
                  htmlFor="email"
                  className="field-label"
                >
                  Email address
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="Email address"
                  className="field"
                  required
                />
              </div>

              <div>
                <label
                  htmlFor="phone"
                  className="field-label"
                >
                  Phone Number
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  placeholder="Phone Number"
                  className="field"
                  required
                />
              </div>

              <div>
                <label
                  htmlFor="subject"
                  className="field-label"
                >
                  Subject
                </label>
                <select
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleInputChange}
                  className="field"
                  required
                >
                  <option value="">Select a subject</option>
                  <option value="reservation">Reservation</option>
                  <option value="feedback">Feedback</option>
                  <option value="catering">Catering</option>
                  <option value="event">Event</option>
                  <option value="partnership">Partnership</option>
                  <option value="inquiry">General Inquiry</option>
                  <option value="other">Other</option>
                </select>
              </div>

              {/* Message Field */}
              <div>
                <label
                  htmlFor="message"
                  className="field-label"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  placeholder="Any additional information..."
                  rows={4}
                  className="field"
                  required
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="btn btn-ink btn-block btn-lg"
              >
                <Send className="w-4 h-4" />
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
