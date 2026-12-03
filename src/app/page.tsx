"use client";

import { useState } from "react";
import PhoneFrame from "@/components/PhoneFrame";
import App from "@/components/app/App";

export default function Home() {
  const [nonce, setNonce] = useState(0);
  return (
    <PhoneFrame onReset={() => setNonce((n) => n + 1)}>
      <App key={nonce} />
    </PhoneFrame>
  );
}
