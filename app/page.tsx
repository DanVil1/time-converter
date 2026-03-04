import { ConverterPanel } from "./components/converter/ConverterPanel";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-neutral-950 px-4 py-12">
      <ConverterPanel />
    </div>
  );
}
