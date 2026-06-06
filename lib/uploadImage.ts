import { supabase } from "./supabase";

export async function uploadImage(file: File) {
  try {
    console.log("FILE:", file);

    const extension = file.name.split(".").pop();

    const fileName = `${crypto.randomUUID()}.${extension}`;

    const filePath = `editor/${fileName}`;

    console.log("PATH:", filePath);

    const { data, error } = await supabase.storage
      .from("articles")
      .upload(filePath, file);

    console.log("UPLOAD DATA:", data);

    if (error) {
      console.error("SUPABASE ERROR:", error);

      throw error;
    }

    const { data: publicUrlData } = supabase.storage
      .from("articles")
      .getPublicUrl(filePath);

    console.log("PUBLIC URL:", publicUrlData.publicUrl);

    return publicUrlData.publicUrl;
  } catch (err) {
    console.error("UPLOAD FAILED:", err);

    throw err;
  }
}
