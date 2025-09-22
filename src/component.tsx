import { useBlock } from "@reactive-dot/react";
import { Suspense } from "react";

export function Component() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <ComponentInner />
    </Suspense>
  );
}

function ComponentInner() {
  const blockNumber = useBlock();
  return <div>Block Number: {blockNumber.number}</div>;
}
