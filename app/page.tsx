import { Button } from "@imperial-hex/test-ui";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center h-screen bg-secondary-disabled">
      <h1 className="text-2xl font-bold text-primary-active">Hello World</h1>
      <Button variant="primary" className="text-soft bg-secondary-active">
        Open alert
      </Button>
    </div>
  );
}
