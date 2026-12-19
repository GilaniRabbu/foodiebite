/* eslint-disable */
"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useLoginUserMutation } from "@/redux/api/authApi";
import { setUser } from "@/redux/slice/authSlice";
import { useDispatch } from "react-redux";
import { toast } from "sonner";
import { setAccessToken } from "@/lib/authToken";

export default function LoginForm() {
  // Default credentials for roles
  const defaultCredentials = {
    user: {
      email: "toufiqgilani@gmail.com",
      password: "1234567",
    },
    admin: {
      email: "admin@example.com",
      password: "admin1234",
    },
  };

  const [userLogin, { isLoading }] = useLoginUserMutation();
  const router = useRouter();
  const dispatch = useDispatch();

  const [formData, setFormData] = useState({
    email: defaultCredentials.user.email,
    password: defaultCredentials.user.password,
    role: "user",
  });

  // Update email/password automatically when role changes
  useEffect(() => {
    setFormData((prev) => ({
      ...prev,
      email: defaultCredentials[prev.role as "user" | "admin"].email,
      password: defaultCredentials[prev.role as "user" | "admin"].password,
    }));
  }, [formData.role]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    // For role change, update email and password accordingly (handled in useEffect)
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Login form submitted:", formData);

    try {
      const { role, ...rest } = formData;
      const res = await userLogin(rest).unwrap();
      console.log("Login success:", res);

      if (res.success) {
        const loggedInUser = res?.data?.user;

        // Held in memory only; on reload components/auth/AuthBootstrap.tsx
        // restores it from the httpOnly refresh cookie.
        if (res?.data?.accessToken) {
          setAccessToken(res.data.accessToken);
        }
        // Persisted by redux/store.ts so the header knows who is logged in.
        dispatch(setUser({ user: loggedInUser }));

        toast.success(res.message);
        router.push(
          loggedInUser?.role === "ADMIN" ? "/admin/dashboard" : "/user/dashboard"
        );
      }
    } catch (error) {
      toast.error("Login failed. Please try again.");
    }
  };

  return (
    <section className="px-5 py-12 md:flex md:min-h-[calc(100vh-4rem)] md:items-center md:justify-center md:py-0">
      <div data-reveal="zoom" className="relative mx-auto w-full max-w-xl rounded-lg border-[1.5px] border-ink bg-paper p-8 shadow-[8px_8px_0_var(--butter)] sm:p-10">
        <h2 className="mb-8 text-center text-4xl text-ink">
          Login
        </h2>

        <form className="space-y-5">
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
              placeholder="Enter your password"
              className="field"
              required
            />
            <p
              onClick={() => router.push("/forgot-password")}
              className="mt-2 cursor-pointer text-sm font-semibold text-jam underline-offset-4 hover:underline"
            >
              Forgot password?
            </p>
          </div>

          <fieldset>
            <legend className="field-label">
              Role
            </legend>
            <div className="flex items-center gap-6">
              <label className="inline-flex cursor-pointer items-center gap-2 font-medium text-ink">
                <input
                  type="radio"
                  name="role"
                  value="user"
                  checked={formData.role === "user"}
                  onChange={handleInputChange}
                  className="radio"
                />
                User
              </label>

              <label className="inline-flex cursor-pointer items-center gap-2 font-medium text-ink">
                <input
                  type="radio"
                  name="role"
                  value="admin"
                  checked={formData.role === "admin"}
                  onChange={handleInputChange}
                  className="radio"
                />
                Admin
              </label>
            </div>
          </fieldset>

          <button
            onClick={handleSubmit}
            className={`btn btn-primary btn-block btn-lg ${
              isLoading ? "opacity-50 cursor-not-allowed" : ""
            }`}
          >
            {isLoading ? "Logging in..." : "Login"}
          </button>
        </form>

        <p className="mt-7 text-center text-ink-soft">
          Don&apos;t have an account?{" "}
          <Link
            href="/signup"
            className="font-semibold text-jam underline-offset-4 hover:underline"
          >
            Sign Up
          </Link>
        </p>
      </div>
    </section>
  );
}
