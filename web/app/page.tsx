"use client";

// hjelpefunksjon (IKKE eksportert)
function siHeiTekst() {
  return "Velkommen til min side!";
}

// intern komponent (IKKE side)
function InternKomponent() {
  return <p>Dette er intern</p>;
}

// 👇 DETTE er siden
export default function() {
  return (
    <main>
      <h1>{siHeiTekst()}</h1>
      <InternKomponent />
      <InternKomponent />
      <InternKomponent />
    </main>
  );
}
