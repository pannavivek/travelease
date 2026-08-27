"use client";

import { useTransition } from "react";
import { toast } from "sonner";
import { Lock, Loader2 } from "lucide-react";

import { updatePassword } from "@/lib/account/actions/updatePassword";

export default function ChangePasswordForm() {
  const [pending, startTransition] = useTransition();

  return (
    <div className="rounded-xl border bg-white p-6 shadow-sm">
      <div className="mb-6 flex items-center gap-3">
        <Lock className="h-6 w-6 text-blue-600" />
        <h2 className="text-xl font-semibold">
          Change Password
        </h2>
      </div>

      <form
        action={(formData) =>
            startTransition(async () => {
            try {
                await updatePassword(formData);

                toast.success("Password updated successfully.");
            } catch (error) {
                toast.error(
                error instanceof Error
                    ? error.message
                    : "Something went wrong."
                );
            }
            })
        }
        className="space-y-5"
        >
        <div>
          <label className="mb-2 block text-sm font-medium">
            New Password
          </label>

          <input
            type="password"
            name="password"
            required
            minLength={6}
            className="w-full rounded-lg border px-4 py-3"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium">
            Confirm Password
          </label>

          <input
            type="password"
            name="confirmPassword"
            required
            minLength={6}
            className="w-full rounded-lg border px-4 py-3"
          />
        </div>

        <button
          type="submit"
          disabled={pending}
          className="rounded-lg bg-blue-600 px-6 py-3 font-medium text-white disabled:opacity-60"
        >
          {pending ? (
            <span className="flex items-center gap-2">
              <Loader2 className="h-4 w-4 animate-spin" />
              Updating...
            </span>
          ) : (
            "Update Password"
          )}
        </button>
      </form>
    </div>
  );
}