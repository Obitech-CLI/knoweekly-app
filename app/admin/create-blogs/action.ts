"use server";

import { Admin } from "@/app/lib/admin";
import { supabase } from "@/app/lib/supabase/supabase";

export const CreateBlog = async (prevData: any, formData: FormData) => {
  const date = (formData.get("date") as string).trim();
  const country = (formData.get("country") as string).trim().toLowerCase();
  const headline = (formData.get("headline") as string).trim().toLowerCase();
  const description = (formData.get("description") as string).trim();
  const source = (formData.get("source") as string).trim().toLowerCase();
  const sourceLink = (formData.get("source-link") as string)
    .trim()
    .toLowerCase();

  const admin = await Admin();

  const now = new Date();

  const today = now.toLocaleDateString("en-CA");

  const selectedDate = new Date(date);

  selectedDate.setHours(
    now.getHours(),
    now.getMinutes(),
    now.getSeconds(),
    now.getMilliseconds(),
  );

  try {
    if (!country || !headline || !description || !sourceLink || !source) {
      return { error: "empty input detected", success: "" };
    }

    if (admin.permission !== country && admin.permission !== "alpha") {
      return {
        error: `you are only authorised to create blog for ${admin.permission}`,
      };
    }

    const { error: insertError } = await supabase.from("blogs").insert({
      country: country,
      headline: headline,
      description: description,
      source: source,
      source_link: sourceLink,
      created_at: selectedDate.toISOString(),
    });

    if (insertError) {
      return {
        error:
          "failed to create blog. check your internet connetion and try again",
        success: "",
      };
    }

    return { success: "blog created success", error: "" };
  } catch (err) {
    console.error(err);
    return { error: "server error", success: "" };
  }
};
