"use server";

import { Admin } from "@/app/lib/admin";
import { supabase } from "@/app/lib/supabase/supabase";

export const DeleteBlog = async (prevData: any, formData: FormData) => {
  const id = formData.get("id") as string;
  const confirm = (formData.get("confirm") as string).trim().toLowerCase();

  const admin = await Admin();
  try {
    if (!id) {
      return { error: "invalid request", success: "" };
    }

    if (!confirm) {
      return { error: "enter confirm phrase", success: "" };
    }

    if (admin.permission !== "alpha") {
      return {
        error: `you are not authorized to delete news`,
      };
    }

    if (confirm.toLowerCase().trim() !== "i want to delete") {
      return { error: "invalid confirm message", success: "" };
    }
    const { error } = await supabase.from("blogs").delete().eq("id", id);

    if (error) {
      return { error: "failed to delete blog. try again", success: "" };
    }

    return { success: "blog deleted success", error: "" };
  } catch (err) {
    console.error(err);
    return { error: "server error", success: "" };
  }
};

export const EditBlog = async (prevData: any, formData: FormData) => {
  const id = formData.get("id") as string;
  const date = formData.get("date") as string;
  const country = (formData.get("country") as string).trim().toLowerCase();
  const headline = (formData.get("headline") as string).trim().toLowerCase();
  const description = (formData.get("description") as string)
    .trim()
    .toLowerCase();
  const source = (formData.get("source") as string).trim().toLowerCase();
  const sourceUrl = (formData.get("source-link") as string)
    .trim()
    .toLowerCase();
  const image = formData.get("image") as File;

  const rDate = new Date(date).toLocaleDateString("en-CA");

  const admin = await Admin();

  try {
    if (admin.permission !== "alpha" && admin.permission !== country) {
      return {
        error: `you are only authorised to edit blog for ${admin.permission}`,
      };
    }
    if (!image || image.size === 0) {
      const { error } = await supabase
        .from("blogs")
        .update({
          headline: headline,
          description: description,
          source: source,
          source_url: sourceUrl,
        })
        .eq("id", id);

      if (error) {
        return { error: "failed to update blog. try again", success: "" };
      }

      return { success: "blog updated success", error: "" };
    }

    const fileName = `${Date.now()}-${image.name}`;

    const { error: storageError } = await supabase.storage
      .from("blog_images")
      .upload(`${country}/${rDate}/${fileName}`, image, {
        contentType: image.type,
      });

    if (storageError) {
      return {
        error: "failed to save new image file to storage. try again",
        success: "",
      };
    }

    const { data: Url } = supabase.storage
      .from("blog_images")
      .getPublicUrl(`${country}/${rDate}/${fileName}`);

    const { error } = await supabase
      .from("blogs")
      .update({
        headline: headline,
        description: description,
        source: source,
        source_link: sourceUrl,
        image: Url.publicUrl,
      })
      .eq("id", id);

    if (error) {
      console.error("supabase error: ", {
        message: error.message,
        details: error.details,
        cause: error.cause,
        code: error.code,
      });
      return { error: "failed to update blog. try again", success: "" };
    }

    return { success: "blog updated success", error: "" };
  } catch (err) {
    console.error(err);
    return { error: "server error", success: "" };
  }
};
