"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { registrationSchema, RegistrationFormValues } from "@/lib/schema";
import { motion, AnimatePresence } from "framer-motion";
import { Check, ChevronRight, ChevronLeft, Upload, FileText, Loader2 } from "lucide-react";
import jsPDF from "jspdf";
import { submitRegistration } from "@/app/actions/submit-registration";

const STEPS = [
    { id: "step1", name: "Data Pribadi" },
    { id: "step2", name: "Data Orang Tua" },
    { id: "step3", name: "Upload Dokumen" },
    { id: "step4", name: "Pembayaran & Selesai" },
];

export default function RegistrationForm() {
    const [currentStep, setCurrentStep] = useState(0);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitSuccess, setSubmitSuccess] = useState(false);

    const {
        register,
        handleSubmit,
        trigger,
        watch,
        formState: { errors },
    } = useForm<RegistrationFormValues>({
        resolver: zodResolver(registrationSchema) as any,
        defaultValues: {
            tahunAjaran: "2024-2025",
        },
    });

    const generatePDF = (data: RegistrationFormValues) => {
        const doc = new jsPDF();

        // Header
        doc.setFontSize(18);
        doc.text("BUKTI PENDAFTARAN PKBM BINAR BANGSA", 105, 20, { align: "center" });

        doc.setFontSize(12);
        doc.text(`Nama: ${data.namaLengkap}`, 20, 40);
        doc.text(`NIK: ${data.nik}`, 20, 50);
        doc.text(`Paket: ${data.kelasPaket}`, 20, 60);
        doc.text(`Alamat: ${data.alamat}`, 20, 70);
        doc.text(`No HP: ${data.noHp}`, 20, 80);

        doc.text(`Nama Ayah: ${data.namaAyah}`, 20, 100);
        doc.text(`Nama Ibu: ${data.namaIbu}`, 20, 110);

        doc.text("Status: BERHASIL MENDAFTAR", 20, 130);
        doc.text(`Tanggal: ${new Date().toLocaleDateString("id-ID")}`, 20, 140);

        doc.save(`Bukti_Pendaftaran_${data.namaLengkap.replace(/\s+/g, "_")}.pdf`);
    };

    const processForm = async (data: RegistrationFormValues) => {
        setIsSubmitting(true);
        try {
            const formData = new FormData();

            // Append all primitive fields
            Object.entries(data).forEach(([key, value]) => {
                if (value && typeof value === 'string') {
                    formData.append(key, value);
                }
            });

            // Append files (React Hook Form returns FileList for file inputs)
            if (data.pasFoto?.[0]) formData.append("pasFoto", data.pasFoto[0]);
            if (data.aktaKelahiran?.[0]) formData.append("aktaKelahiran", data.aktaKelahiran[0]);
            if (data.kartuKeluarga?.[0]) formData.append("kartuKeluarga", data.kartuKeluarga[0]);
            if (data.ijazah?.[0]) formData.append("ijazah", data.ijazah[0]);
            if (data.raport?.[0]) formData.append("raport", data.raport[0]);

            const result = await submitRegistration(formData);

            if (result.success) {
                setSubmitSuccess(true);
                generatePDF(data);
            } else {
                alert(result.error || "Terjadi kesalahan saat menyimpan data.");
            }
        } catch (error) {
            console.error(error);
            alert("Terjadi kesalahan sistem.");
        } finally {
            setIsSubmitting(false);
        }
    };

    const next = async () => {
        let fieldsToValidate: any[] = [];
        if (currentStep === 0) {
            fieldsToValidate = ['namaLengkap', 'tempatLahir', 'tanggalLahir', 'jenisKelamin', 'alamat', 'dusun', 'desa', 'kecamatan', 'kotaKab', 'provinsi', 'kelasPaket', 'noKK', 'nik', 'agama', 'jenisTinggal', 'transportasi', 'noHp', 'email', 'asalSekolah', 'noAktaLahir', 'anakKe', 'jumlahSaudara', 'beratBadan', 'tinggiBadan', 'jarakSekolah'];
        } else if (currentStep === 1) {
            fieldsToValidate = ['namaAyah', 'tahunLahirAyah', 'pendidikanAyah', 'pekerjaanAyah', 'penghasilanAyah', 'nikAyah', 'noHpAyah', 'namaIbu', 'tahunLahirIbu', 'pendidikanIbu', 'pekerjaanIbu', 'penghasilanIbu', 'nikIbu', 'noHpIbu'];
        }

        const isStepValid = await trigger(fieldsToValidate as any);
        if (isStepValid) {
            setCurrentStep((step) => step + 1);
        }
    };

    const prev = () => {
        if (currentStep > 0) setCurrentStep((step) => step - 1);
    };

    const inputClass = "w-full px-4 py-3 bg-background border border-input rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all text-foreground";
    const labelClass = "block text-sm font-medium text-foreground mb-1";
    const errorClass = "text-xs text-destructive mt-1";

    if (submitSuccess) {
        return (
            <div className="glass p-12 rounded-[2rem] text-center max-w-2xl mx-auto space-y-6">
                <div className="w-24 h-24 bg-primary/10 text-primary rounded-full flex items-center justify-center mx-auto mb-6">
                    <Check className="w-12 h-12" />
                </div>
                <h2 className="text-3xl font-bold font-heading">Pendaftaran Berhasil!</h2>
                <p className="text-muted-foreground text-lg">
                    Terima kasih telah mendaftar di PKBM Binar Bangsa. Bukti pendaftaran Anda telah otomatis diunduh.
                </p>
                <button
                    onClick={() => window.location.href = "/"}
                    className="mt-8 px-8 py-3 bg-primary text-primary-foreground rounded-xl font-medium"
                >
                    Kembali ke Beranda
                </button>
            </div>
        );
    }

    return (
        <div className="w-full max-w-4xl mx-auto">
            {/* Stepper Header */}
            <nav aria-label="Progress" className="mb-12">
                <ol role="list" className="flex items-center justify-between">
                    {STEPS.map((step, index) => (
                        <li key={step.name} className="relative flex-1 text-center">
                            <div className="flex items-center">
                                <div className={`
                  w-10 h-10 mx-auto rounded-full flex items-center justify-center text-sm font-bold border-2 transition-all duration-300
                  ${currentStep > index ? "bg-primary border-primary text-primary-foreground" :
                                        currentStep === index ? "border-primary text-primary" : "border-muted text-muted-foreground"}
                `}>
                                    {currentStep > index ? <Check className="w-5 h-5" /> : index + 1}
                                </div>
                                {index !== STEPS.length - 1 && (
                                    <div className={`hidden sm:block absolute top-5 w-full h-0.5 -z-10 bg-border left-[50%] right-[-50%] ${currentStep > index ? "bg-primary" : ""}`} />
                                )}
                            </div>
                            <span className={`mt-3 block text-xs sm:text-sm font-medium ${currentStep === index ? "text-primary" : "text-muted-foreground"}`}>
                                {step.name}
                            </span>
                        </li>
                    ))}
                </ol>
            </nav>

            {/* Form Content */}
            <div className="glass p-6 sm:p-10 rounded-[2rem]">
                <form onSubmit={handleSubmit(processForm as any)}>
                    <AnimatePresence mode="wait">
                        {/* STEP 1: Keterangan Pribadi */}
                        {currentStep === 0 && (
                            <motion.div
                                key="step1"
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                className="space-y-6"
                            >
                                <h3 className="text-2xl font-semibold font-heading mb-6 border-b pb-4">Keterangan Pribadi Siswa</h3>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <label className={labelClass}>Nama Lengkap (Sesuai Ijazah/Akte)</label>
                                        <input type="text" {...register("namaLengkap")} className={inputClass} />
                                        {errors.namaLengkap && <p className={errorClass}>{errors.namaLengkap.message}</p>}
                                    </div>
                                    <div className="flex gap-4">
                                        <div className="flex-1">
                                            <label className={labelClass}>Tempat Lahir</label>
                                            <input type="text" {...register("tempatLahir")} className={inputClass} />
                                            {errors.tempatLahir && <p className={errorClass}>{errors.tempatLahir.message}</p>}
                                        </div>
                                        <div className="flex-1">
                                            <label className={labelClass}>Tanggal Lahir</label>
                                            <input type="date" {...register("tanggalLahir")} className={inputClass} />
                                            {errors.tanggalLahir && <p className={errorClass}>{errors.tanggalLahir.message}</p>}
                                        </div>
                                    </div>

                                    <div>
                                        <label className={labelClass}>Jenis Kelamin</label>
                                        <select {...register("jenisKelamin")} className={inputClass}>
                                            <option value="">Pilih...</option>
                                            <option value="Laki-laki">Laki-laki</option>
                                            <option value="Perempuan">Perempuan</option>
                                        </select>
                                        {errors.jenisKelamin && <p className={errorClass}>{errors.jenisKelamin.message}</p>}
                                    </div>
                                    <div>
                                        <label className={labelClass}>Pilihan Paket</label>
                                        <select {...register("kelasPaket")} className={inputClass}>
                                            <option value="">Pilih...</option>
                                            <option value="Paket A">Paket A (Setara SD)</option>
                                            <option value="Paket B">Paket B (Setara SMP)</option>
                                            <option value="Paket C">Paket C (Setara SMA)</option>
                                        </select>
                                        {errors.kelasPaket && <p className={errorClass}>{errors.kelasPaket.message}</p>}
                                    </div>

                                    <div className="md:col-span-2">
                                        <label className={labelClass}>Alamat Tinggal Lengkap</label>
                                        <textarea {...register("alamat")} className={`${inputClass} min-h-[100px]`} />
                                        {errors.alamat && <p className={errorClass}>{errors.alamat.message}</p>}
                                    </div>

                                    <div>
                                        <label className={labelClass}>Dusun/Banjar</label>
                                        <input type="text" {...register("dusun")} className={inputClass} />
                                        {errors.dusun && <p className={errorClass}>{errors.dusun.message}</p>}
                                    </div>
                                    <div>
                                        <label className={labelClass}>Desa/Kelurahan</label>
                                        <input type="text" {...register("desa")} className={inputClass} />
                                        {errors.desa && <p className={errorClass}>{errors.desa.message}</p>}
                                    </div>
                                    <div>
                                        <label className={labelClass}>Kecamatan</label>
                                        <input type="text" {...register("kecamatan")} className={inputClass} />
                                        {errors.kecamatan && <p className={errorClass}>{errors.kecamatan.message}</p>}
                                    </div>
                                    <div>
                                        <label className={labelClass}>Kota/Kabupaten</label>
                                        <input type="text" {...register("kotaKab")} className={inputClass} />
                                        {errors.kotaKab && <p className={errorClass}>{errors.kotaKab.message}</p>}
                                    </div>
                                    <div>
                                        <label className={labelClass}>Provinsi</label>
                                        <input type="text" {...register("provinsi")} className={inputClass} />
                                        {errors.provinsi && <p className={errorClass}>{errors.provinsi.message}</p>}
                                    </div>

                                    <div>
                                        <label className={labelClass}>No. Kartu Keluarga (KK)</label>
                                        <input type="number" {...register("noKK")} className={inputClass} />
                                        {errors.noKK && <p className={errorClass}>{errors.noKK.message}</p>}
                                    </div>
                                    <div>
                                        <label className={labelClass}>NIK Siswa</label>
                                        <input type="number" {...register("nik")} className={inputClass} />
                                        {errors.nik && <p className={errorClass}>{errors.nik.message}</p>}
                                    </div>
                                    <div>
                                        <label className={labelClass}>Agama</label>
                                        <select {...register("agama")} className={inputClass}>
                                            <option value="">Pilih...</option>
                                            <option value="Hindu">Hindu</option>
                                            <option value="Islam">Islam</option>
                                            <option value="Kristen">Kristen</option>
                                            <option value="Katolik">Katolik</option>
                                            <option value="Buddha">Buddha</option>
                                            <option value="Konghucu">Konghucu</option>
                                        </select>
                                        {errors.agama && <p className={errorClass}>{errors.agama.message}</p>}
                                    </div>
                                    <div>
                                        <label className={labelClass}>Jenis Tinggal</label>
                                        <select {...register("jenisTinggal")} className={inputClass}>
                                            <option value="">Pilih...</option>
                                            <option value="Bersama Orang Tua">Bersama Orang Tua</option>
                                            <option value="Keluarga">Bersama Keluarga Lain</option>
                                            <option value="Mandiri">Mandiri / Asrama</option>
                                        </select>
                                    </div>

                                    <div>
                                        <label className={labelClass}>No HP / WA Siswa</label>
                                        <input type="number" {...register("noHp")} className={inputClass} />
                                        {errors.noHp && <p className={errorClass}>{errors.noHp.message}</p>}
                                    </div>
                                    <div>
                                        <label className={labelClass}>Email Siswa</label>
                                        <input type="email" {...register("email")} className={inputClass} />
                                        {errors.email && <p className={errorClass}>{errors.email.message}</p>}
                                    </div>

                                    <div>
                                        <label className={labelClass}>Asal Sekolah Sebelumnya</label>
                                        <input type="text" {...register("asalSekolah")} className={inputClass} />
                                        {errors.asalSekolah && <p className={errorClass}>{errors.asalSekolah.message}</p>}
                                    </div>
                                    <div>
                                        <label className={labelClass}>No Seri Ijazah (opsional)</label>
                                        <input type="text" {...register("noIjazah")} className={inputClass} />
                                    </div>

                                    <div>
                                        <label className={labelClass}>No Registrasi Akta Lahir</label>
                                        <input type="text" {...register("noAktaLahir")} className={inputClass} />
                                        {errors.noAktaLahir && <p className={errorClass}>{errors.noAktaLahir.message}</p>}
                                    </div>
                                    <div className="flex gap-4">
                                        <div className="flex-1">
                                            <label className={labelClass}>Anak Ke-</label>
                                            <input type="number" {...register("anakKe")} className={inputClass} />
                                            {errors.anakKe && <p className={errorClass}>{errors.anakKe.message}</p>}
                                        </div>
                                        <div className="flex-1">
                                            <label className={labelClass}>Jml Saudara</label>
                                            <input type="number" {...register("jumlahSaudara")} className={inputClass} />
                                            {errors.jumlahSaudara && <p className={errorClass}>{errors.jumlahSaudara.message}</p>}
                                        </div>
                                    </div>

                                    <div className="flex gap-4">
                                        <div className="flex-1">
                                            <label className={labelClass}>Berat Badan (kg)</label>
                                            <input type="number" {...register("beratBadan")} className={inputClass} />
                                            {errors.beratBadan && <p className={errorClass}>{errors.beratBadan.message}</p>}
                                        </div>
                                        <div className="flex-1">
                                            <label className={labelClass}>Tinggi (cm)</label>
                                            <input type="number" {...register("tinggiBadan")} className={inputClass} />
                                            {errors.tinggiBadan && <p className={errorClass}>{errors.tinggiBadan.message}</p>}
                                        </div>
                                    </div>
                                    <div>
                                        <label className={labelClass}>Jarak Sekolah (km)</label>
                                        <input type="number" {...register("jarakSekolah")} className={inputClass} />
                                        {errors.jarakSekolah && <p className={errorClass}>{errors.jarakSekolah.message}</p>}
                                    </div>
                                    <div>
                                        <label className={labelClass}>Alat Transportasi</label>
                                        <input type="text" {...register("transportasi")} className={inputClass} />
                                        {errors.transportasi && <p className={errorClass}>{errors.transportasi.message}</p>}
                                    </div>

                                </div>
                            </motion.div>
                        )}

                        {/* STEP 2: Keterangan Orang Tua */}
                        {currentStep === 1 && (
                            <motion.div
                                key="step2"
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                className="space-y-8"
                            >
                                <div>
                                    <h3 className="text-2xl font-semibold font-heading mb-6 border-b pb-4 text-primary">A. Data Ayah Kandung</h3>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div>
                                            <label className={labelClass}>Nama Ayah</label>
                                            <input type="text" {...register("namaAyah")} className={inputClass} />
                                            {errors.namaAyah && <p className={errorClass}>{errors.namaAyah.message}</p>}
                                        </div>
                                        <div>
                                            <label className={labelClass}>Tahun Lahir</label>
                                            <input type="number" {...register("tahunLahirAyah")} className={inputClass} />
                                            {errors.tahunLahirAyah && <p className={errorClass}>{errors.tahunLahirAyah.message}</p>}
                                        </div>
                                        <div>
                                            <label className={labelClass}>NIK Ayah</label>
                                            <input type="number" {...register("nikAyah")} className={inputClass} />
                                            {errors.nikAyah && <p className={errorClass}>{errors.nikAyah.message}</p>}
                                        </div>
                                        <div>
                                            <label className={labelClass}>No HP / WA Ayah</label>
                                            <input type="number" {...register("noHpAyah")} className={inputClass} />
                                            {errors.noHpAyah && <p className={errorClass}>{errors.noHpAyah.message}</p>}
                                        </div>
                                        <div>
                                            <label className={labelClass}>Pendidikan Terakhir</label>
                                            <input type="text" {...register("pendidikanAyah")} className={inputClass} />
                                            {errors.pendidikanAyah && <p className={errorClass}>{errors.pendidikanAyah.message}</p>}
                                        </div>
                                        <div>
                                            <label className={labelClass}>Pekerjaan</label>
                                            <input type="text" {...register("pekerjaanAyah")} className={inputClass} />
                                            {errors.pekerjaanAyah && <p className={errorClass}>{errors.pekerjaanAyah.message}</p>}
                                        </div>
                                        <div className="md:col-span-2">
                                            <label className={labelClass}>Penghasilan per bulan</label>
                                            <select {...register("penghasilanAyah")} className={inputClass}>
                                                <option value="">Pilih...</option>
                                                <option value="< 1 Juta">Kurang dari Rp 1.000.000</option>
                                                <option value="1 - 3 Juta">Rp 1.000.000 - Rp 3.000.000</option>
                                                <option value="3 - 5 Juta">Rp 3.000.000 - Rp 5.000.000</option>
                                                <option value="> 5 Juta">Lebih dari Rp 5.000.000</option>
                                            </select>
                                            {errors.penghasilanAyah && <p className={errorClass}>{errors.penghasilanAyah.message}</p>}
                                        </div>
                                    </div>
                                </div>

                                <div>
                                    <h3 className="text-2xl font-semibold font-heading mb-6 border-b pb-4 text-emerald-500">B. Data Ibu Kandung</h3>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div>
                                            <label className={labelClass}>Nama Ibu</label>
                                            <input type="text" {...register("namaIbu")} className={inputClass} />
                                            {errors.namaIbu && <p className={errorClass}>{errors.namaIbu.message}</p>}
                                        </div>
                                        <div>
                                            <label className={labelClass}>Tahun Lahir</label>
                                            <input type="number" {...register("tahunLahirIbu")} className={inputClass} />
                                            {errors.tahunLahirIbu && <p className={errorClass}>{errors.tahunLahirIbu.message}</p>}
                                        </div>
                                        <div>
                                            <label className={labelClass}>NIK Ibu</label>
                                            <input type="number" {...register("nikIbu")} className={inputClass} />
                                            {errors.nikIbu && <p className={errorClass}>{errors.nikIbu.message}</p>}
                                        </div>
                                        <div>
                                            <label className={labelClass}>No HP / WA Ibu</label>
                                            <input type="number" {...register("noHpIbu")} className={inputClass} />
                                            {errors.noHpIbu && <p className={errorClass}>{errors.noHpIbu.message}</p>}
                                        </div>
                                        <div>
                                            <label className={labelClass}>Pendidikan Terakhir</label>
                                            <input type="text" {...register("pendidikanIbu")} className={inputClass} />
                                            {errors.pendidikanIbu && <p className={errorClass}>{errors.pendidikanIbu.message}</p>}
                                        </div>
                                        <div>
                                            <label className={labelClass}>Pekerjaan</label>
                                            <input type="text" {...register("pekerjaanIbu")} className={inputClass} />
                                            {errors.pekerjaanIbu && <p className={errorClass}>{errors.pekerjaanIbu.message}</p>}
                                        </div>
                                        <div className="md:col-span-2">
                                            <label className={labelClass}>Penghasilan per bulan</label>
                                            <select {...register("penghasilanIbu")} className={inputClass}>
                                                <option value="">Pilih...</option>
                                                <option value="< 1 Juta">Kurang dari Rp 1.000.000</option>
                                                <option value="1 - 3 Juta">Rp 1.000.000 - Rp 3.000.000</option>
                                                <option value="3 - 5 Juta">Rp 3.000.000 - Rp 5.000.000</option>
                                                <option value="> 5 Juta">Lebih dari Rp 5.000.000</option>
                                            </select>
                                            {errors.penghasilanIbu && <p className={errorClass}>{errors.penghasilanIbu.message}</p>}
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        )}

                        {/* STEP 3: Upload Dokumen */}
                        {currentStep === 2 && (
                            <motion.div
                                key="step3"
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                className="space-y-6"
                            >
                                <div className="mb-8">
                                    <h3 className="text-2xl font-semibold font-heading mb-2">Upload Dokumen Persyaratan</h3>
                                    <p className="text-muted-foreground">Silakan unggah dokumen dalam format PDF atau JPG/PNG (Max 5MB per file)</p>
                                </div>

                                <div className="space-y-6">
                                    {/* Pas Foto */}
                                    <div className="p-4 border border-border rounded-xl bg-card">
                                        <label className="flex flex-col gap-2">
                                            <span className="font-semibold text-foreground flex items-center gap-2">
                                                <FileText className="w-5 h-5 text-primary" /> Pas Foto Berwarna 3x4
                                            </span>
                                            <span className="text-sm text-muted-foreground mb-2">Kemeja putih, latar belakang merah.</span>
                                            <input type="file" {...register("pasFoto")} accept="image/*,.pdf" className="text-sm file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-primary/10 file:text-primary hover:file:bg-primary/20 transition-all cursor-pointer" />
                                        </label>
                                    </div>

                                    {/* Akta */}
                                    <div className="p-4 border border-border rounded-xl bg-card">
                                        <label className="flex flex-col gap-2">
                                            <span className="font-semibold text-foreground flex items-center gap-2">
                                                <FileText className="w-5 h-5 text-primary" /> Fotocopy Akta Kelahiran
                                            </span>
                                            <input type="file" {...register("aktaKelahiran")} accept="image/*,.pdf" className="text-sm file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-primary/10 file:text-primary hover:file:bg-primary/20 transition-all cursor-pointer" />
                                        </label>
                                    </div>

                                    {/* KK */}
                                    <div className="p-4 border border-border rounded-xl bg-card">
                                        <label className="flex flex-col gap-2">
                                            <span className="font-semibold text-foreground flex items-center gap-2">
                                                <FileText className="w-5 h-5 text-primary" /> Fotocopy Kartu Keluarga (KK)
                                            </span>
                                            <input type="file" {...register("kartuKeluarga")} accept="image/*,.pdf" className="text-sm file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-primary/10 file:text-primary hover:file:bg-primary/20 transition-all cursor-pointer" />
                                        </label>
                                    </div>

                                    {/* Ijazah */}
                                    <div className="p-4 border border-border rounded-xl bg-card">
                                        <label className="flex flex-col gap-2">
                                            <span className="font-semibold text-foreground flex items-center gap-2">
                                                <FileText className="w-5 h-5 text-primary" /> Fotocopy Ijazah Terakhir
                                            </span>
                                            <input type="file" {...register("ijazah")} accept="image/*,.pdf" className="text-sm file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-primary/10 file:text-primary hover:file:bg-primary/20 transition-all cursor-pointer" />
                                        </label>
                                    </div>

                                    {/* Raport */}
                                    <div className="p-4 border border-border rounded-xl bg-card">
                                        <label className="flex flex-col gap-2">
                                            <span className="font-semibold text-foreground flex items-center gap-2">
                                                <FileText className="w-5 h-5 text-primary" /> Fotocopy Raport Terakhir
                                            </span>
                                            <input type="file" {...register("raport")} accept="image/*,.pdf" className="text-sm file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-primary/10 file:text-primary hover:file:bg-primary/20 transition-all cursor-pointer" />
                                        </label>
                                    </div>
                                </div>
                            </motion.div>
                        )}

                        {/* STEP 4: Payment Summary */}
                        {currentStep === 3 && (
                            <motion.div
                                key="step4"
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                className="space-y-6"
                            >
                                <div className="text-center mb-8">
                                    <h3 className="text-2xl font-semibold font-heading mb-2">Rincian Biaya Pendidikan</h3>
                                    <p className="text-muted-foreground">Harap diperiksa kembali rincian biaya pendaftaran berikut</p>
                                </div>

                                <div className="bg-card border border-border rounded-2xl overflow-hidden shadow-sm">
                                    <table className="w-full text-left text-sm whitespace-nowrap">
                                        <thead className="bg-muted/50 text-muted-foreground">
                                            <tr>
                                                <th className="px-6 py-4 font-semibold">Tujuan</th>
                                                <th className="px-6 py-4 font-semibold text-right">Jumlah</th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-border">
                                            <tr>
                                                <td className="px-6 py-4 text-foreground">1. Pendaftaran</td>
                                                <td className="px-6 py-4 text-right font-medium text-foreground">Rp 250.000</td>
                                            </tr>
                                            <tr>
                                                <td className="px-6 py-4 text-foreground">2. Sumbangan Uang Gedung</td>
                                                <td className="px-6 py-4 text-right font-medium text-foreground">Rp 250.000</td>
                                            </tr>
                                            <tr>
                                                <td className="px-6 py-4 text-foreground">3. Biaya Administrasi Sekolah</td>
                                                <td className="px-6 py-4 text-right font-medium text-foreground">Rp 2.000.000</td>
                                            </tr>
                                            <tr>
                                                <td className="px-6 py-4 text-foreground">4. Evaluasi Akhir / Ujian</td>
                                                <td className="px-6 py-4 text-right font-medium text-foreground">Rp 700.000</td>
                                            </tr>
                                            <tr>
                                                <td className="px-6 py-4 text-foreground">5. Legalisir Ijazah</td>
                                                <td className="px-6 py-4 text-right font-medium text-foreground">Rp 750.000</td>
                                            </tr>
                                        </tbody>
                                        <tfoot className="bg-primary/5 border-t-2 border-primary/20">
                                            <tr>
                                                <th className="px-6 py-6 text-lg font-bold text-primary font-heading">Total Biaya</th>
                                                <td className="px-6 py-6 text-right text-xl font-bold text-primary font-heading">Rp 3.950.000</td>
                                            </tr>
                                        </tfoot>
                                    </table>
                                </div>

                                <div className="bg-amber-50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-900/50 rounded-xl p-4 flex items-start gap-4 text-amber-800 dark:text-amber-200">
                                    <span className="text-2xl pt-1">💡</span>
                                    <div>
                                        <h4 className="font-semibold mb-1">Catatan Pembayaran</h4>
                                        <p className="text-sm">Pembayaran dapat <b>dicicil</b>. Silakan komunikasikan dengan pihak administrasi PKBM setelah pendaftaran Anda disubmit.</p>
                                    </div>
                                </div>

                            </motion.div>
                        )}
                    </AnimatePresence>

                    {/* Form Actions */}
                    <div className="mt-12 flex items-center justify-between border-t border-border pt-6">
                        <button
                            type="button"
                            onClick={prev}
                            disabled={currentStep === 0 || isSubmitting}
                            className="px-6 py-3 rounded-xl font-medium flex items-center gap-2 hover:bg-muted transition-colors disabled:opacity-50 disabled:cursor-not-allowed text-foreground"
                        >
                            <ChevronLeft className="w-5 h-5" /> Kembali
                        </button>

                        {currentStep < STEPS.length - 1 ? (
                            <button
                                type="button"
                                onClick={next}
                                className="px-8 py-3 bg-primary text-primary-foreground rounded-xl font-semibold flex items-center gap-2 hover:bg-primary/90 transition-all shadow-md shadow-primary/20"
                            >
                                Selanjutnya <ChevronRight className="w-5 h-5" />
                            </button>
                        ) : (
                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className="px-8 py-3 bg-indigo-500 text-white rounded-xl font-semibold flex items-center gap-2 hover:bg-indigo-600 transition-all shadow-md shadow-indigo-500/20 disabled:opacity-70 disabled:cursor-not-allowed"
                            >
                                {isSubmitting ? (
                                    <><Loader2 className="w-5 h-5 animate-spin" /> Menyimpan...</>
                                ) : (
                                    <><Upload className="w-5 h-5" /> Submit Pendaftaran</>
                                )}
                            </button>
                        )}
                    </div>
                </form>
            </div>
        </div>
    );
}
