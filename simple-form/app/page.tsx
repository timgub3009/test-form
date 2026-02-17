import { AccountForm } from "@/components/AccountForm";

export default function Home() {
  return (
    <main className="min-h-screen py-10 px-4">
      <div className="mx-auto max-w-2xl">
        <h1 className="text-2xl font-semibold text-slate-800 mb-6">Аккаунты</h1>
        <AccountForm />
      </div>
    </main>
  );
}
