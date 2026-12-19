/* eslint-disable */
"use client";

import { useState } from "react";
import Link from "next/link";
import { useCreateUserMutation } from "@/redux/api/userApi";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

export default function SignUpForm() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    phone: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [createAccount, { isLoading }] = useCreateUserMutation();
  const router = useRouter();

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Sign Up form submitted:", formData);

    if (formData.password !== formData.confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }

    if (
      !formData.email ||
      !formData.phone ||
      !formData.firstName ||
      !formData.lastName ||
      !formData.password ||
      !formData.confirmPassword
    ) {
      toast.error("All fields are required");
      return;
    }

    try {
      const { confirmPassword, ...rest } = formData;
      const res = await createAccount(rest).unwrap();
      if (res.success) {
        toast.success(res.message);
        router.push("/login");
      }

      console.log("Sign Up success:", res);
      // Optionally clear form or navigate to login page here
    } catch (err: any) {
      console.error("Sign Up error:", err);
      toast.error(err.message);
    }
  };

  return (
    <section className="flex items-center justify-center px-5 py-12">
      <div data-reveal="zoom" className="relative mx-auto w-full max-w-xl rounded-lg border-[1.5px] border-ink bg-paper p-8 shadow-[8px_8px_0_var(--butter)] sm:p-10">
        <h2 className="mb-8 text-center text-4xl text-ink">
          Sign Up
        </h2>

        <form className="space-y-5">
          <div>
            <label
              htmlFor="firstName"
              className="field-label"
            >
              First Name
            </label>
            <input
              type="text"
              id="firstName"
              name="firstName"
              value={formData.firstName}
              onChange={handleInputChange}
              placeholder="Enter your first name"
              className="field"
              required
            />
          </div>

          <div>
            <label
              htmlFor="lastName"
              className="field-label"
            >
              Last Name
            </label>
            <input
              type="text"
              id="lastName"
              name="lastName"
              value={formData.lastName}
              onChange={handleInputChange}
              placeholder="Enter your last name"
              className="field"
              required
            />
          </div>

          <div>
            <label
              htmlFor="phone"
              className="field-label"
            >
              Phone
            </label>
            <input
              type="tel"
              id="phone"
              name="phone"
              value={formData.phone}
              onChange={handleInputChange}
              placeholder="Enter your phone number"
              className="field"
              required
            />
          </div>

          <div>
            <label
              htmlFor="email"
              className="field-label"
            >
              Email
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              placeholder="Enter your email address"
              className="field"
              required
            />
          </div>

          <div>
            <label
              htmlFor="password"
              className="field-label"
            >
              Password
            </label>
            <input
              type="password"
              id="password"
              name="password"
              value={formData.password}
              onChange={handleInputChange}
              placeholder="Create a password"
              className="field"
              required
            />
          </div>

          <div>
            <label
              htmlFor="confirmPassword"
              className="field-label"
            >
              Confirm Password
            </label>
            <input
              type="password"
              id="confirmPassword"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleInputChange}
              placeholder="Confirm your password"
              className="field"
              required
            />
          </div>

          <button
            onClick={handleSubmit}
            disabled={isLoading}
            className={`btn btn-primary btn-block btn-lg ${
              isLoading ? "opacity-50 cursor-not-allowed" : ""
            }`}
          >
            {isLoading ? "Signing Up..." : "Sign Up"}
          </button>
        </form>

        {/* New part: Login link */}
        <p className="mt-7 text-center text-ink-soft">
          Already have an account?{" "}
          <Link
            href="/login"
            className="font-semibold text-jam underline-offset-4 hover:underline"
          >
            Login
          </Link>
        </p>
      </div>
    </section>
  );
}
