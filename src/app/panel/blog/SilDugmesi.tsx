"use client";

import { yaziSilAction } from "./actions";

export default function SilDugmesi({ id }: { id: number }) {
  return (
    <form
      action={yaziSilAction}
      onSubmit={(e) => {
        if (!window.confirm("Taslak kalıcı olarak silinecek, geri alınamaz. Devam edilsin mi?")) e.preventDefault();
      }}
      className="mt-10 border-t border-line pt-5"
    >
      <input type="hidden" name="id" value={id} />
      <button className="rounded-lg border border-red-500/40 px-4 py-2 text-[13.5px] text-red-300 hover:bg-red-500/10">
        Taslağı sil
      </button>
    </form>
  );
}
