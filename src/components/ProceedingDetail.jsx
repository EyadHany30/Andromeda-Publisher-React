import React from "react";
import PaperItem from "./PaperItem";
import ProceedingSidebar from "./ProceedingSidebar";

export default function ProceedingDetail({ title, papers }) {
  return (
    <main className="py-16">
      <div className="container">
        <h2 className="section-title">{title}</h2>
        <div className="flex flex-col lg:flex-row gap-8">
          <section className="flex-1 flex flex-col gap-5">
            {papers.map((p) => (
              <PaperItem key={p.id} paper={p} />
            ))}
          </section>
          <ProceedingSidebar />
        </div>
      </div>
    </main>
  );
}
