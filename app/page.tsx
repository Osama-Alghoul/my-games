import Link from "next/link";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <div className="flex flex-col items-center gap-4">
        <h1 className="text-4xl font-bold">My Games</h1>
        <Link href={"/tic-tac-toe"} className="text-2xl">
          Tic Tac Toe
        </Link>
      </div>
    </div>
  );
}
