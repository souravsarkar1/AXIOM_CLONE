"use client";

import { Header } from "@/components/Header";
import TokenTable from "@/components/TokenTable";
import TokenDetailModal from "@/components/TokenTable/TokenDetailModal";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground font-sans selection:bg-primary/20">
      <Header />

      <main className="container mx-auto px-4 py-8 md:px-6">
        <div className="flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Token Discovery
            </h1>
            <p className="max-w-2xl text-zinc-400">
              Discover new pairs, trending tokens, and migrated contracts in real-time.
            </p>
          </div>

          <TokenTable />
        </div>
      </main>

      <TokenDetailModal />
    </div>
  );
}
