import * as z from "zod";

const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB
const ACCEPTED_IMAGE_TYPES = ["image/jpeg", "image/jpg", "image/png", "application/pdf"];

const fileSchema = z
    .any()
    .refine((files) => files?.length === 1, "File is required.")
    .refine((files) => files?.[0]?.size <= MAX_FILE_SIZE, `Max file size is 5MB.`)
    .refine(
        (files) => ACCEPTED_IMAGE_TYPES.includes(files?.[0]?.type),
        "Only .jpg, .jpeg, .png and .pdf formats are supported."
    );

export const registrationSchema = z.object({
    // Step 1: Keterangan Pribadi
    namaLengkap: z.string().min(2, "Nama Lengkap wajib diisi"),
    tempatLahir: z.string().min(2, "Tempat Lahir wajib diisi"),
    tanggalLahir: z.string().min(1, "Tanggal Lahir wajib diisi"),
    jenisKelamin: z.string().min(1, "Pilih jenis kelamin"),
    alamat: z.string().min(5, "Alamat wajib diisi"),
    dusun: z.string().min(1, "Dusun wajib diisi"),
    desa: z.string().min(1, "Desa/Kelurahan wajib diisi"),
    kecamatan: z.string().min(1, "Kecamatan wajib diisi"),
    kotaKab: z.string().min(1, "Kota/Kabupaten wajib diisi"),
    provinsi: z.string().min(1, "Provinsi wajib diisi"),
    kelasPaket: z.string().min(1, "Pilih paket"),
    tahunAjaran: z.string().default("2024-2025"),
    noKK: z.string().min(10, "No Kartu Keluarga tidak valid"),
    nik: z.string().min(10, "NIK Siswa tidak valid"),
    agama: z.string().min(1, "Agama wajib diisi"),
    jenisTinggal: z.string().optional(),
    transportasi: z.string().min(1, "Alat Transportasi wajib diisi"),
    noHp: z.string().min(9, "No HP/WA tidak valid"),
    email: z.string().email("Email tidak valid"),
    asalSekolah: z.string().min(2, "Asal Sekolah wajib diisi"),
    noSkhun: z.string().optional(),
    noIjazah: z.string().optional(),
    noAktaLahir: z.string().min(2, "No Registrasi Akta Lahir wajib diisi"),
    anakKe: z.string().min(1, "Wajib diisi"),
    jumlahSaudara: z.string().min(1, "Wajib diisi"),
    beratBadan: z.string().min(1, "Wajib diisi"),
    tinggiBadan: z.string().min(1, "Wajib diisi"),
    jarakSekolah: z.string().min(1, "Wajib diisi"),

    // Step 2: Keterangan Ayah
    namaAyah: z.string().min(2, "Nama Ayah wajib diisi"),
    tahunLahirAyah: z.string().min(4, "Tahun Lahir Ayah tidak valid"),
    pendidikanAyah: z.string().min(1, "Pendidikan Ayah wajib diisi"),
    pekerjaanAyah: z.string().min(1, "Pekerjaan Ayah wajib diisi"),
    penghasilanAyah: z.string().min(1, "Penghasilan Ayah wajib diisi"),
    nikAyah: z.string().min(10, "NIK Ayah tidak valid"),
    noHpAyah: z.string().min(9, "No HP/WA Ayah tidak valid"),

    // Step 2: Keterangan Ibu
    namaIbu: z.string().min(2, "Nama Ibu wajib diisi"),
    tahunLahirIbu: z.string().min(4, "Tahun Lahir Ibu tidak valid"),
    pendidikanIbu: z.string().min(1, "Pendidikan Ibu wajib diisi"),
    pekerjaanIbu: z.string().min(1, "Pekerjaan Ibu wajib diisi"),
    penghasilanIbu: z.string().min(1, "Penghasilan Ibu wajib diisi"),
    nikIbu: z.string().min(10, "NIK Ibu tidak valid"),
    noHpIbu: z.string().min(9, "No HP/WA Ibu tidak valid"),

    // Step 3: Upload Dokumen (handled separately or as file inputs)
    pasFoto: z.any().optional(), // In a real app we'd validate the FileList, but React Hook Form handles files a bit uniquely or we send Base64.
    aktaKelahiran: z.any().optional(),
    kartuKeluarga: z.any().optional(),
    ijazah: z.any().optional(),
    raport: z.any().optional(),

});

export type RegistrationFormValues = z.infer<typeof registrationSchema>;
