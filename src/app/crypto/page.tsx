import { CryptoPage } from "@/lib/crypto";
import React, { Suspense } from "react";

export default async function Page() {
  return (
    <div style={{ minHeight: "100dvh" }}>
        <Suspense fallback={<div>Loading...</div>}>
          <CryptoPage />
        </Suspense>
    </div>
  );
}
