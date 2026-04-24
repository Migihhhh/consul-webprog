import React from "react";
import { Link } from "react-router-dom";

function NotFoundPage() {
  return (
    <div className="flex h-screen w-full flex-col items-center justify-center bg-zinc-950 text-center px-6">
      <h1 className="text-[12rem] font-black leading-none tracking-tighter text-zinc-900">
        404
      </h1>
      <div className="absolute flex flex-col items-center">
        <h2 className="text-3xl font-black text-white uppercase tracking-tighter sm:text-5xl">
          Lost in the edit
        </h2>
        <p className="mt-4 text-zinc-500 max-w-md font-medium">
          The frame you're looking for was cut from the final sequence.
        </p>
        <Link
          to="/"
          className="mt-8 rounded-full bg-zinc-100 px-8 py-3 text-xs font-bold uppercase tracking-widest text-zinc-950 hover:scale-105 transition-transform"
        >
          Back to Timeline
        </Link>
      </div>
    </div>
  );
}

export default NotFoundPage;
