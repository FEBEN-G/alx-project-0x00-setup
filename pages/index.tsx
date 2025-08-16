import Button from "../components/Button";

export default function Home() {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen bg-black-100">
      <h1 className="text-3xl font-bold mb-4">Welcome to ALX Project</h1>
      <Button label="Click Me" onClick={() => alert("Button clicked!")} />
    </main>
  );
}