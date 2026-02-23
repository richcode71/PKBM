import RegistrationForm from "@/components/RegistrationForm";
import { GraduationCap } from "lucide-react";

export default function RegistrationPage() {
    return (
        <main className="min-h-screen bg-background py-16 px-6 sm:px-8 relative overflow-hidden">
            {/* Decorative Blurs */}
            <div className="absolute top-[-10%] left-[-10%] w-[50%] aspect-square rounded-full bg-primary/10 blur-[120px] -z-10 pointer-events-none" />
            <div className="absolute bottom-[-10%] right-[-10%] w-[50%] aspect-square rounded-full bg-indigo-500/10 blur-[120px] -z-10 pointer-events-none" />

            <div className="max-w-4xl mx-auto mb-12 text-center text-foreground">
                <div className="inline-flex items-center justify-center p-3 bg-primary/10 text-primary rounded-2xl mb-6">
                    <GraduationCap className="w-8 h-8" />
                </div>
                <h1 className="text-4xl sm:text-5xl font-bold font-heading mb-4">Pendaftaran Siswa Baru</h1>
                <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                    Lengkapi semua formulir di bawah ini dengan data yang sebenar-benarnya sesuai dengan dokumen otentik yang Anda miliki.
                </p>
            </div>

            <RegistrationForm />
        </main>
    );
}
