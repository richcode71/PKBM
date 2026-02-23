"use server";

import { google } from "googleapis";

// Define the shape of our expected form data based on the Zod schema
export async function submitRegistration(formData: FormData) {
    try {
        const data = Object.fromEntries(formData.entries());

        const serviceAccountEmail = process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL;
        const privateKey = process.env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g, "\n");
        const driveFolderId = process.env.GOOGLE_DRIVE_FOLDER_ID;
        const sheetId = process.env.GOOGLE_SHEET_ID;

        // Check if Google APIs are configured. If not, mock the success to allow UI testing.
        if (!serviceAccountEmail || !privateKey || !driveFolderId || !sheetId) {
            console.warn("Google API credentials are not fully configured. Mocking successful submission.");
            return { success: true, message: "Mock submission successful." };
        }

        // Initialize Google Auth
        const auth = new google.auth.JWT({
            email: serviceAccountEmail,
            key: privateKey,
            scopes: ["https://www.googleapis.com/auth/drive", "https://www.googleapis.com/auth/spreadsheets"]
        });

        const drive = google.drive({ version: "v3", auth });
        const sheets = google.sheets({ version: "v4", auth });

        // 1. Create a dedicated folder for this student in Google Drive
        const studentFolderName = `${data.namaLengkap} - ${data.nik}`;
        const folderMetadata = {
            name: studentFolderName,
            mimeType: "application/vnd.google-apps.folder",
            parents: [driveFolderId],
        };
        const folderCreateRes = await drive.files.create({
            requestBody: folderMetadata,
            fields: "id",
        });
        const studentFolderId = folderCreateRes.data.id;

        if (!studentFolderId) throw new Error("Failed to create Drive folder");

        // Helper to upload a single file
        const uploadFile = async (file: File | null, fileName: string) => {
            if (!file || file.size === 0) return "N/A";

            const buffer = Buffer.from(await file.arrayBuffer());
            const res = await drive.files.create({
                requestBody: {
                    name: fileName,
                    parents: [studentFolderId],
                },
                media: {
                    mimeType: file.type,
                    body: require("stream").Readable.from(buffer),
                },
                fields: "webViewLink",
            });
            return res.data.webViewLink || "Link Error";
        };

        // 2. Upload Files
        const pasFotoLink = await uploadFile(data.pasFoto as File, `PasFoto_${data.namaLengkap}`);
        const aktaLink = await uploadFile(data.aktaKelahiran as File, `Akta_${data.namaLengkap}`);
        const kkLink = await uploadFile(data.kartuKeluarga as File, `KK_${data.namaLengkap}`);
        const ijazahLink = await uploadFile(data.ijazah as File, `Ijazah_${data.namaLengkap}`);
        const raportLink = await uploadFile(data.raport as File, `Raport_${data.namaLengkap}`);

        // 3. Append data to Google Sheets
        // Assuming headers are already set in the sheet
        const rowData = [
            new Date().toISOString(),
            data.namaLengkap,
            data.nik,
            data.kelasPaket,
            data.jenisKelamin,
            data.tempatLahir,
            data.tanggalLahir,
            data.alamat,
            data.noHp,
            data.email,
            data.namaAyah,
            data.namaIbu,
            pasFotoLink,
            aktaLink,
            kkLink,
            ijazahLink,
            raportLink
        ];

        await sheets.spreadsheets.values.append({
            spreadsheetId: sheetId,
            range: "Sheet1!A:Z", // Adjust range name if needed
            valueInputOption: "USER_ENTERED",
            requestBody: {
                values: [rowData],
            },
        });

        return { success: true };
    } catch (error) {
        console.error("Error submitting registration:", error);
        return { success: false, error: "Failed to submit registration data." };
    }
}
