import { DarkThemeToggle } from "flowbite-react";
import { useState } from "react";
import { ExtendableList } from "./components/ExtendableList";

export default function App() {
  const [items, setItems] = useState<string[]>(["Example item 1", "Example item 2"]);

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-white px-4 py-24 dark:bg-gray-900">
      <div className="absolute top-4 right-4">
        <DarkThemeToggle />
      </div>

      <div className="relative w-full max-w-md">
        <div className="rounded-xl border border-gray-200 bg-gray-50 p-6 dark:border-gray-700 dark:bg-gray-800">
          <h3 className="mb-4 text-xl font-semibold text-gray-900 dark:text-gray-200">
            Extendable List Demo
          </h3>
          <ExtendableList items={items} onChange={setItems} />
        </div>
      </div>
    </main>
  );
}
