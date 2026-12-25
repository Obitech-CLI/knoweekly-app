"use server";

import { Admin } from "@/app/lib/admin";
import { supabase } from "@/app/lib/supabase/supabase";

export const DeleteBlog = async (prevData: any, formData: FormData) => {
  const newsId = formData.get("newsid") as string;
  const confirm = (formData.get("confirm") as string).trim().toLowerCase();
  const id = formData.get("id") as string;

  const admin = await Admin();
  try {
    if (!newsId) {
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

    const { data, error } = await supabase
      .from("blogs")
      .select("stories")
      .eq("id", newsId)
      .single();

    if (error)
      return { error: "something went wrong. please try again", success: "" };

    const updatedContent = data.stories.filter((story: any) => story.id !== id);

    const { error: updateError } = await supabase
      .from("blogs")
      .update({ stories: updatedContent })
      .eq("id", newsId);

    if (updateError) {
      return { error: "failed to delete blog. please try again", success: "" };
    }

    return { success: "blog deleted success", error: "" };
  } catch (err) {
    console.error(err);
    return { error: "server error", success: "" };
  }
};

export const EditBlog = async (prevData: any, formData: FormData) => {
  const newsId = formData.get("newsid") as string;
  const id = formData.get("id") as string;
  const country = formData.get("country") as string;
  const affected = formData.get("affected") as string;

  const admin = await Admin();

  try {
    if (admin.permission !== "alpha" && admin.permission !== country) {
      return {
        error: `you are only authorised to edit blog for ${admin.permission}`,
      };
    }

    const { data, error } = await supabase
      .from("blogs")
      .select("stories")
      .eq("id", newsId)
      .single();

    if (error)
      return { error: "something went wrong. please try again", success: "" };

    const updatedStory = {
      id,
      headline: (formData.get("headline") as string).trim(),
      what_happened: (formData.get("what-happened") as string).trim(),
      context: (formData.get("context") as string).trim(),
      why_it_matters: (formData.get("matters") as string).trim(),
      who_is_affected: affected.split(". "),
      what_next: (formData.get("what-next") as string).trim(),
      source: (formData.get("source") as string).trim(),
      source_url: (formData.get("source-link") as string).trim(),
      image: data.stories[Number(id) - 1].image,
    };

    console.log(JSON.stringify(updatedStory));

    const updatedContent = data.stories.map((story: any) =>
      story.id === Number(id) ? updatedStory : story,
    );

    const { error: updateError } = await supabase
      .from("blogs")
      .update({
        stories: updatedContent,
      })
      .eq("id", newsId);

    if (updateError) {
      return { error: "failed to update blog. try again", success: "" };
    }

    return { success: "blog updated success", error: "" };
  } catch (err) {
    console.error(err);
    return { error: "server error", success: "" };
  }
};
