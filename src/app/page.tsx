"use client";

import Link from "next/link";
import { ArrowRight, MapPin, Phone, Mail, GraduationCap, BookOpen, Star } from "lucide-react";
import { motion } from "framer-motion";

export default function Home() {
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants: any = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 24 } },
  };

  return (
    <main className="flex min-h-screen flex-col items-center overflow-x-hidden pt-10 sm:pt-16 pb-20">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 left-0 right-0 h-[500px] bg-gradient-to-br from-primary/10 via-transparent to-transparent -z-10 pointer-events-none" />
      <div className="absolute top-40 right-[-10%] w-[40%] aspect-square rounded-full bg-indigo-500/10 blur-[100px] -z-10 pointer-events-none" />
      <div className="absolute bottom-20 left-[-10%] w-[30%] aspect-square rounded-full bg-primary/10 blur-[80px] -z-10 pointer-events-none" />

      {/* Hero Section */}
      <motion.section
        className="w-full max-w-7xl px-6 lg:px-8 mt-12 sm:mt-24 mb-24 flex flex-col items-center text-center space-y-8 relative z-10"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm font-medium text-primary mb-4">
          <GraduationCap className="w-5 h-5" />
          <span>Pendaftaran Tahun Ajaran 2024-2025 Dibuka</span>
        </div>

        <h1 className="text-5xl sm:text-7xl font-bold font-heading tracking-tight text-foreground max-w-4xl leading-tight">
          Wujudkan Masa Depan Gemilang bersama <span className="heading-gradient block mt-2">PKBM Binar Bangsa</span>
        </h1>

        <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl leading-relaxed">
          Pusat Kegiatan Belajar Masyarakat unggulan di Denpasar. Menyediakan kesetaraan pendidikan SD, SMP, dan SMA dengan kurikulum berkualitas dan tenaga pengajar profesional.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 pt-8">
          <Link href="/login" className="px-8 py-4 rounded-full bg-primary text-primary-foreground font-semibold text-lg hover:bg-primary/90 transition-all shadow-lg hover:shadow-primary/30 flex items-center justify-center gap-2 group">
            Daftar Sekarang
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
          <a href="#program" className="px-8 py-4 rounded-full glass font-semibold text-lg hover:bg-white/90 dark:hover:bg-black/80 transition-all flex items-center justify-center text-foreground">
            Lihat Program
          </a>
        </div>
      </motion.section>

      {/* Programs Section */}
      <section id="program" className="w-full max-w-7xl px-6 lg:px-8 py-20 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold font-heading mb-4 text-foreground">Program Unggulan Kami</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">Sistem pendidikan kesetaraan yang fleksibel namun tetap memprioritaskan kualitas output lulusan yang berdaya saing.</p>
        </div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
        >
          {/* Program Paket A */}
          <motion.div variants={itemVariants} className="glass dark:bg-black/40 p-8 rounded-[2rem] flex flex-col items-center text-center relative overflow-hidden group hover:-translate-y-2 transition-transform duration-300">
            <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
              <BookOpen className="w-32 h-32" />
            </div>
            <div className="w-16 h-16 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mb-6">
              <span className="text-2xl font-bold font-heading">A</span>
            </div>
            <h3 className="text-2xl font-bold font-heading mb-2 text-foreground">Paket A</h3>
            <span className="text-sm font-medium text-primary bg-primary/10 px-3 py-1 rounded-full mb-4">Setara SD</span>
            <p className="text-muted-foreground flex-grow">
              Membangun fondasi dasar anak dengan kurikulum yang komprehensif, karakter positif, dan keterampilan dasar yang kuat.
            </p>
          </motion.div>

          {/* Program Paket B */}
          <motion.div variants={itemVariants} className="glass dark:bg-black/40 p-8 rounded-[2rem] flex flex-col items-center text-center relative overflow-hidden group hover:-translate-y-2 transition-transform duration-300 ring-2 ring-primary/20 shadow-xl">
            <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
              <BookOpen className="w-32 h-32" />
            </div>
            <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-primary to-indigo-500" />
            <div className="w-16 h-16 rounded-2xl bg-indigo-500/10 text-indigo-500 flex items-center justify-center mb-6">
              <span className="text-2xl font-bold font-heading">B</span>
            </div>
            <h3 className="text-2xl font-bold font-heading mb-2 text-foreground">Paket B</h3>
            <span className="text-sm font-medium text-indigo-500 bg-indigo-500/10 px-3 py-1 rounded-full mb-4">Setara SMP</span>
            <p className="text-muted-foreground flex-grow">
              Fokus pada pengembangan nalar, kemandirian, dan eksplorasi minat bakat siswa menjelang masa remaja.
            </p>
          </motion.div>

          {/* Program Paket C */}
          <motion.div variants={itemVariants} className="glass dark:bg-black/40 p-8 rounded-[2rem] flex flex-col items-center text-center relative overflow-hidden group hover:-translate-y-2 transition-transform duration-300">
            <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
              <BookOpen className="w-32 h-32" />
            </div>
            <div className="w-16 h-16 rounded-2xl bg-emerald-500/10 text-emerald-500 flex items-center justify-center mb-6">
              <span className="text-2xl font-bold font-heading">C</span>
            </div>
            <h3 className="text-2xl font-bold font-heading mb-2 text-foreground">Paket C</h3>
            <span className="text-sm font-medium text-emerald-500 bg-emerald-500/10 px-3 py-1 rounded-full mb-4">Setara SMA</span>
            <p className="text-muted-foreground flex-grow">
              Persiapan matang menuju pendidikan tinggi atau dunia kerja. Mengasah skill analitis, leadership, dan keahlian spesifik.
            </p>
          </motion.div>
        </motion.div>
      </section>

      {/* Info & CTA Section */}
      <section className="w-full max-w-7xl px-6 lg:px-8 py-20 relative z-10">
        <div className="glass dark:bg-black/40 rounded-[3rem] p-8 md:p-16 flex flex-col md:flex-row gap-12 items-center justify-between border-t border-white/40 dark:border-white/10 relative overflow-hidden bg-gradient-to-br from-background to-primary/5">
          <div className="absolute right-0 bottom-0 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[120px] -z-10" />

          <div className="flex-1 space-y-8">
            <h2 className="text-3xl md:text-5xl font-bold font-heading tracking-tight text-foreground">Siap Untuk <span className="heading-gradient">Mulai Belajar?</span></h2>
            <p className="text-lg text-muted-foreground max-w-xl">
              Jangan tunda pendidikan Anda. Proses pendaftaran kami mudah, cepat, dan sepenuhnya online. Tim kami siap membantu Anda setiap saat.
            </p>
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-4 text-foreground">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-semibold font-heading">Lokasi Kami</h4>
                  <p className="text-muted-foreground text-sm">Gunung Soputan I no. 87 Denpasar Barat 80119 – Bali</p>
                </div>
              </div>
              <div className="flex items-center gap-4 text-foreground">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-semibold font-heading">Hubungi Kami</h4>
                  <p className="text-muted-foreground text-sm">0877 3218 0940 / 0821 4628 8757</p>
                </div>
              </div>
              <div className="flex items-center gap-4 text-foreground">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-semibold font-heading">Email</h4>
                  <p className="text-muted-foreground text-sm">pkbmbinarbangsa@gmail.com</p>
                </div>
              </div>
            </div>
          </div>

          <div className="flex-1 w-full max-w-md">
            <div className="bg-card dark:bg-black p-8 rounded-3xl shadow-2xl border border-border sticky top-8">
              <div className="flex items-center gap-2 mb-6">
                <Star className="w-5 h-5 text-amber-400 fill-amber-400" />
                <Star className="w-5 h-5 text-amber-400 fill-amber-400" />
                <Star className="w-5 h-5 text-amber-400 fill-amber-400" />
                <Star className="w-5 h-5 text-amber-400 fill-amber-400" />
                <Star className="w-5 h-5 text-amber-400 fill-amber-400" />
              </div>
              <h3 className="text-2xl font-bold font-heading mb-4 text-foreground">Pendaftaran Siswa Baru Terbatas!</h3>
              <p className="text-muted-foreground mb-8">
                Biaya pendidikan transparan dan terjangkau (Rp. 3.950.000) dengan opsi pembayaran cicilan yang meringankan.
              </p>
              <Link href="/login" className="w-full py-4 rounded-xl bg-primary text-primary-foreground font-semibold text-lg hover:bg-primary/90 transition-all flex items-center justify-center gap-2 group shadow-lg shadow-primary/20">
                Buat Akun / Login
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <p className="text-xs text-center text-muted-foreground mt-4">Proses cepat • Online 24/7 • Aman</p>
            </div>
          </div>

        </div>
      </section>

      {/* Footer minimal */}
      <footer className="w-full max-w-7xl px-6 lg:px-8 py-8 mt-auto flex flex-col md:flex-row items-center justify-between text-sm text-muted-foreground border-t border-border">
        <p>&copy; 2024 PKBM Binar Bangsa. All rights reserved.</p>
        <div className="flex gap-4 mt-4 md:mt-0">
          <Link href="#" className="hover:text-foreground transition-colors">Privacy Policy</Link>
          <Link href="#" className="hover:text-foreground transition-colors">Terms of Service</Link>
        </div>
      </footer>
    </main>
  );
}
