import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function AccountSettingsPage() {
  return (
    <div className="min-h-screen bg-white text-zinc-900 p-6 sm:p-10">
      <div className="max-w-4xl mx-auto space-y-6">
        <div>
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-2 text-sm font-medium text-zinc-600 hover:text-zinc-900 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Dashboard</span>
          </Link>
        </div>

        <div className="border-b border-zinc-200 pb-4">
          <h1 className="text-2xl font-bold tracking-tight text-zinc-900">Account Settings</h1>
        </div>
      </div>
    </div>
  );
}
