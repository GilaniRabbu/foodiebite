/* eslint-disable */
"use client";
import React, { useState } from "react";
import { User } from "lucide-react";

const Profile = () => {
  const [formData, setFormData] = useState({
    firstName: "John",
    lastName: "Doe",
    email: "john.doe@email.com",
    phone: "+1 (555) 123-4567",
    address: "123 Food Street, City, State 12345",
  });

  const handleInputChange = (field: string, value: any) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  return (
    <div className="paper p-6 sm:p-8">
      <div className="py-6">
        <h2 className="mb-6 font-display text-2xl text-ink">
          Profile Information
        </h2>
        <div className="space-y-6">
          {/* Profile Picture */}
          <div className="flex items-center gap-6">
            <div className="flex h-20 w-20 items-center justify-center rounded-full border-[1.5px] border-ink bg-butter">
              <User className="h-8 w-8 text-ink" />
            </div>
            <div>
              <button className="btn btn-primary btn-sm">
                Change Photo
              </button>
              <p className="mt-2 text-sm text-ink-soft">
                JPG, GIF or PNG. 2MB max.
              </p>
            </div>
          </div>

          {/* Form Fields */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="field-label">
                First Name
              </label>
              <input
                type="text"
                value={formData.firstName}
                onChange={(e) => handleInputChange("firstName", e.target.value)}
                className="field"
              />
            </div>
            <div>
              <label className="field-label">
                Last Name
              </label>
              <input
                type="text"
                value={formData.lastName}
                onChange={(e) => handleInputChange("lastName", e.target.value)}
                className="field"
              />
            </div>
            <div>
              <label className="field-label">
                Email
              </label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => handleInputChange("email", e.target.value)}
                className="field"
              />
            </div>
            <div>
              <label className="field-label">
                Phone
              </label>
              <input
                type="tel"
                value={formData.phone}
                onChange={(e) => handleInputChange("phone", e.target.value)}
                className="field"
              />
            </div>
          </div>

          <div>
            <label className="field-label">
              Address
            </label>
            <textarea
              value={formData.address}
              onChange={(e) => handleInputChange("address", e.target.value)}
              rows={3}
              className="field"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
