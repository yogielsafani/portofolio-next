"use client";

import { useActionState } from "react";
import TombolKirim from "@/components/TombolKirim";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export default function FormProyek({ aksi, proyek, teksTombol }) {
    const [state, formAction] = useActionState(aksi, { proyek });
    const nilai = state.proyek || proyek;

    return (
        <form action={formAction} className="space-y-4">
            {proyek.id && (
                <input type="hidden" name="id" value={proyek.id} />
            )}

            <div className="space-y-2">
                <Label htmlFor={`judul-${proyek.id || "baru"}`}>Judul</Label>
                <Input
                    id={`judul-${proyek.id || "baru"}`}
                    name="judul"
                    defaultValue={nilai.judul || ""}
                    required
                />
            </div>

            <div className="space-y-2">
                <Label htmlFor={`slug-${proyek.id || "baru"}`}>Slug (alamat halaman detail)</Label>
                <Input
                    id={`slug-${proyek.id || "baru"}`}
                    name="slug"
                    defaultValue={nilai.slug || ""}
                    required
                />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                    <Label htmlFor={`kategori-${proyek.id || "baru"}`}>Kategori</Label>
                    <select
                        id={`kategori-${proyek.id || "baru"}`}
                        name="kategori"
                        defaultValue={nilai.kategori || "HTML"}
                        className="h-9 w-full rounded-md border border-input bg-transparent px-3 text-sm"
                    >
                        <option value="HTML">HTML</option>
                        <option value="CSS">CSS</option>
                        <option value="JavaScript">JavaScript</option>
                        <option value="Next.js">Next.js</option>
                    </select>
                </div>

                <div className="space-y-2">
                    <Label htmlFor={`minggu-${proyek.id || "baru"}`}>Dibuat di</Label>
                    <Input
                        id={`minggu-${proyek.id || "baru"}`}
                        name="minggu"
                        defaultValue={nilai.minggu || ""}
                        placeholder="Minggu 15"
                    />
                </div>
            </div>

            <div className="space-y-2">
                <Label htmlFor={`deskripsi-${proyek.id || "baru"}`}>Deskripsi singkat</Label>
                <Textarea
                    id={`deskripsi-${proyek.id || "baru"}`}
                    name="deskripsi"
                    defaultValue={nilai.deskripsi || ""}
                    rows={3}
                    required
                />
            </div>

            <div className="space-y-2">
                <Label htmlFor={`fitur-${proyek.id || "baru"}`}>Yang saya pelajari (satu baris satu poin)</Label>
                <Textarea
                    id={`fitur-${proyek.id || "baru"}`}
                    name="fitur"
                    defaultValue={nilai.fitur?.join("\n") || ""}
                    rows={3}
                />
            </div>

            <div className="space-y-2">
                <Label htmlFor={`gambar-url-${proyek.id || "baru"}`}>Alamat gambar</Label>
                <Input
                    id={`gambar-url-${proyek.id || "baru"}`}
                    name="gambar_url"
                    defaultValue={nilai.gambar_url || ""}
                    placeholder="/proyek/proyek-buku-tamu.png"
                    required
                />
            </div>

            {state.error && (
                <p role="alert" className="text-sm text-destructive">
                    {state.error}
                </p>
            )}

            <TombolKirim teks={teksTombol} />
        </form>
    );
}