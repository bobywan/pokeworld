"use client";

import { useLinkStatus } from "next/link";

type Props = {
  name: string;
};

// Affiche un point pendant que la région demandée se charge (à l'intérieur d'un Link)
export function RegionLabel({ name }: Props) {
  const { pending } = useLinkStatus();
  return (
    <>
      {name}
      {pending && (
        <span aria-hidden="true" className="ml-1 inline-block animate-pulse">
          …
        </span>
      )}
    </>
  );
}
