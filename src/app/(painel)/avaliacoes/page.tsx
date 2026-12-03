import type { Metadata } from "next";
import { Suspense } from "react";
import ReviewList from "@/components/reviews/ReviewList/ReviewList";

export const metadata: Metadata = { title: "Avaliações" };

export default function Page() {
  return (
    <Suspense>
      <ReviewList />
    </Suspense>
  );
}
