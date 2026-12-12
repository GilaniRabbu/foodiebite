import React from "react";

const Security = () => {
  return (
    <div className="paper p-6 sm:p-8">
      <div className="py-6">
        <h2 className="mb-6 font-display text-2xl text-ink">
          Security Settings
        </h2>
        <div className="space-y-6">
          <div>
            <h3 className="mb-4 text-lg text-ink">Change Password</h3>
            <div className="space-y-4">
              <div>
                <label className="field-label">
                  Current Password
                </label>
                <input
                  type="password"
                  className="field"
                />
              </div>
              <div>
                <label className="field-label">
                  New Password
                </label>
                <input
                  type="password"
                  className="field"
                />
              </div>
              <div>
                <label className="field-label">
                  Confirm New Password
                </label>
                <input
                  type="password"
                  className="field"
                />
              </div>
              <button className="btn btn-primary">
                Update Password
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Security;
