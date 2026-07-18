import Navbar from "@/components/Navbar";

export default function Home() {
  return (
    <>
      <Navbar />

      <main>
        <h1 className="p-10 text-4xl font-bold text-[#0B1F3A]">
          Dynasty Rose International
        </h1>

        <p className="px-10 text-gray-600">
          Mining, Construction, Logistics and Infrastructure Solutions.
        </p>
      </main>
    </>
  );
}