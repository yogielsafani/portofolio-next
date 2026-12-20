import FormBukuTamu from "@/components/FormBukuTamu";
import { Badge } from "@/components/ui/badge";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { supabase } from "@/lib/supabase";

export const metadata = {
    title: "Buku Tamu",
    description: "Tinggalkan Kesan atau sapaan untuk Yogi El Safani.",
};

export default async function BukuTamu() {
    const { data: daftarPesan } = await supabase
        .from("buku_tamu")
        .select("*")
        .order("disematkan", { ascending: false })
        .order("created_at", { ascending: false });

    return (
        <main className="mx-auto w-full max-w-3xl px-4 py-10">
            <h1 className="text-3xl font-bold text-primary
            md:text-4xl">Buku Tamu</h1>
            <p className="mt-3 text-lg text-muted-foreground">Tinggalkan Kesan atau sapaan. Pesanmu langsung tampil di bawah.</p>

                <Card className="mt-8">
                    <CardContent>
                        <FormBukuTamu />
                </CardContent>
            </Card>
             <h2 className="mt-10 text-2xl font-bold text-primary">Pesan Terbaru</h2>
                    <div className="mt-4 space-y-4">
                        {daftarPesan && daftarPesan.map((item) => (
                            <Card key={item.id}>
                                <CardHeader>
                                    <div className="flex items-start justify-between gap-3">
                                        <div>
                                            <CardTitle>{item.nama}</CardTitle>
                                            <CardDescription>{new
                                            Date(item.created_at).toLocaleDateString("id-ID")}</CardDescription>
                                        </div>
                                        {item.disematkan && <Badge>Disematkan</Badge>}
                                    </div>
                                </CardHeader>
                                <CardContent>{item.pesan}</CardContent>
                            </Card>
                        ))}
                    </div>
        </main>
    );
}