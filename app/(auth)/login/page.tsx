import { BrainCircuit } from "lucide-react";
import Link from "next/link";

export default function LoginPage() {
  return (
    <main className="grid min-h-screen place-items-center bg-[#103f36] p-5">
      <section className="w-full max-w-md rounded-3xl bg-white p-7 shadow-2xl">
        <span className="mb-5 grid size-12 place-items-center rounded-2xl bg-[var(--primary-soft)] text-[var(--primary)]">
          <BrainCircuit />
        </span>
        <h1 className="text-2xl font-bold">Manual TEA + IA</h1>
        <p className="mt-2 text-sm leading-6 text-[var(--muted)]">
          Acesso ao ambiente acadêmico de demonstração.
        </p>
        <div className="mt-6 grid gap-4">
          <label className="grid gap-2 text-sm font-medium">
            E-mail
            <input
              className="rounded-xl border border-[var(--border)] px-3 py-2.5"
              defaultValue="auditor@demo.local"
              type="email"
            />
          </label>
          <label className="grid gap-2 text-sm font-medium">
            Senha
            <input
              className="rounded-xl border border-[var(--border)] px-3 py-2.5"
              defaultValue="demonstracao"
              type="password"
            />
          </label>
          <Link
            className="mt-2 rounded-xl bg-[var(--primary)] px-4 py-3 text-center text-sm font-semibold text-white"
            href="/dashboard"
          >
            Entrar no modo demonstrativo
          </Link>
        </div>
      </section>
    </main>
  );
}
