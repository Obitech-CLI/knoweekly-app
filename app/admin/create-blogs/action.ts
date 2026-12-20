"use server";

import { Admin } from "@/app/lib/admin";
import { supabase } from "@/app/lib/supabase/supabase";

export const CreateBlog = async (prevData: any, formData: FormData) => {
  const date = (formData.get("date") as string).trim();
  const country = (formData.get("country") as string).trim().toLowerCase();
  const stories = formData.get("stories") as string;

  const data = JSON.parse(stories);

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
    if (!country || !stories) {
      return { error: "empty input detected", success: "" };
    }

    if (admin.permission !== country && admin.permission !== "alpha") {
      return {
        error: `you are only authorised to create blog for ${admin.permission}`,
      };
    }

    const { error: insertError } = await supabase.from("blogs").insert({
      country: country,
      created_at: selectedDate.toISOString(),
      stories: data,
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

export const AddNewsImage = async (prevData: any, formData: FormData) => {
  const date = formData.get("date") as string;
  const country = formData.get("country") as string;
  const file = formData.get("file") as File;

  const selectedDate = new Date(date);

  if (isNaN(selectedDate.getTime())) {
    return { error: "invalid date", success: "" };
  }

  const dateString = selectedDate.toISOString().split("T")[0];

  const nextDay = new Date(selectedDate);
  nextDay.setUTCDate(nextDay.getUTCDate() + 1);

  try {
    const admin = await Admin();

    if (!country) {
      return { error: "select a country", success: "" };
    }

    if (admin.permission !== "alpha" && admin.permission !== country) {
      return {
        error: `you are only authorised to edit blog for ${admin.permission}`,
        success: "",
      };
    }

    if (!file || file.size === 0) {
      return { error: "select an image to continue", success: "" };
    }

    if (!file.type.startsWith("image/")) {
      return { error: "only image files are allowed", success: "" };
    }

    const match = file.name.match(/^story(10|[1-9])\.[a-z0-9]+$/i);

    if (!match) {
      return {
        error:
          "image file name does not follow the rules of naming story images. rename your story image file to follow this example 'story1 - story10'",
        success: "",
      };
    }

    const imgNum = Number(match[1]);
    const fileMainName = `story${imgNum}`;

    const { data, error } = await supabase
      .from("blogs")
      .select("*")
      .eq("country", country)
      .gte("created_at", `${dateString}T00:00:00.000Z`)
      .lt("created_at", nextDay.toISOString())
      .maybeSingle();

    if (error) {
      return {
        error: "something went wrong. please try again",
        success: "",
      };
    }

    if (!data) {
      return { error: "no stories found", success: "" };
    }

    const storyIndex = data.stories.findIndex(
      (story: any) => story.id === imgNum,
    );

    if (storyIndex === -1) {
      return {
        error: `the number of stories available is ${data.stories.length}, there is no story for ${fileMainName}`,
        success: "",
      };
    }

    if (data.stories[storyIndex].image) {
      return {
        error: `${fileMainName} image already exists`,
        success: "",
      };
    }

    const fileName = `${Date.now()}-${file.name}`;
    const filePath = `${country}/${dateString}/${fileName}`;

    const { error: storageError } = await supabase.storage
      .from("blog_images")
      .upload(filePath, file, {
        contentType: file.type,
      });

    if (storageError) {
      return {
        error: "something went wrong. try again",
        success: "",
      };
    }

    const { data: imgUrl } = supabase.storage
      .from("blog_images")
      .getPublicUrl(filePath);

    const updatedContent = data.stories.map((story: any) =>
      story.id === imgNum ? { ...story, image: imgUrl.publicUrl } : story,
    );

    const { error: updateError } = await supabase
      .from("blogs")
      .update({ stories: updatedContent })
      .eq("country", country)
      .gte("created_at", `${dateString}T00:00:00.000Z`)
      .lt("created_at", nextDay.toISOString());

    if (updateError) {
      return {
        error: `failed to add ${fileMainName} image. try again`,
        success: "",
      };
    }

    return {
      success: `${fileMainName} image added successfully`,
      error: "",
    };
  } catch (err) {
    console.error(err);
    return { error: "server error", success: "" };
  }
};

/*export const AddNewsImage = async (prevData: any, formData: FormData) => {
  const date = formData.get("date") as string;
  const country = formData.get("country") as string;
  const file = formData.get("file") as File;

  const selectedDate = new Date(date);

  const dateString = selectedDate.toISOString().split("T")[0];

  const admin = await Admin();

  const fileNameLength = file.name.length;

  try {
    if (!country) {
      return {
        error: "select a country",
        success: "",
      };
    }
    if (admin.permission !== "alpha" && admin.permission !== country) {
      return {
        error: `you are only authorised to edit blog for ${admin.permission}`,
        success: "",
      };
    }

    if (
      (file.name.slice(0, 6).trim().toLowerCase() !== "story" &&
        fileNameLength !== 10) ||
      fileNameLength !== 11
    ) {
      return {
        error:
          "image file name does not follow the rules of naming story images. rename your story image file to follow this example 'story1 - story10'",
        success: "",
      };
    }

    let imgNum: string;

    if (fileNameLength === 11) {
      imgNum = file.name.toLowerCase().slice(-5, -3);
    } else {
      imgNum = file.name.toLowerCase().slice(-5, -4);
    }

    let fileMainName: string;

    if (fileNameLength === 11) {
      fileMainName = file.name.slice(0, 7).toLowerCase();
    } else {
      fileMainName = file.name.slice(0, 6).toLowerCase();
    }

    if (file.size === 0) {
      return {
        error: "select an image to continue",
        success: "",
      };
    }

    const { data, error } = await supabase
      .from("blogs")
      .select("*")
      .eq("country", country)
      .gte("created_at", `${dateString}T00:00:00`)
      .lt("created_at", `${dateString}T23:59:59.999`)
      .maybeSingle();

    if (error) {
      return { error: "something went wrong. please try again", success: "" };
    }

    if (!data || data.length === 0) {
      return {
        error: "no stories found",
        success: "",
      };
    }

    const numberOfStories = data.stories.length;

    if (imgNum > numberOfStories) {
      return {
        error: `the number of stories available is ${numberOfStories}, there is no story for ${fileMainName}`,
        success: "",
      };
    }

    if (data.stories[Number(imgNum) - 1].image) {
      return {
        error: `${fileMainName} image already exists`,
        success: "",
      };
    }

    const fileName = `${Date.now()}-${file.name}`;

    const { error: storageError } = await supabase.storage
      .from("blog_images")
      .upload(`${country}/${date}/${fileName}`, file, {
        contentType: file.type,
      });

    if (storageError) {
      return { error: "something went wrong. try again", success: "" };
    }

    const { data: imgUrl } = supabase.storage
      .from("blog_images")
      .getPublicUrl(`${country}/${date}/${fileName}`);

    const updatedStory = {
      id: imgNum,
      headline: data.stories[Number(imgNum) - 1].headline,
      image: imgUrl.publicUrl,
      description: data.stories[Number(imgNum) - 1].description,
      source: data.stories[Number(imgNum) - 1].source,
      source_url: data.stories[Number(imgNum) - 1].source_url,
    };

    const updatedContent = data.stories.map((story: any) =>
      story.id == imgNum ? updatedStory : story,
    );

    const { error: updateError } = await supabase
      .from("blogs")
      .update({
        stories: updatedContent,
      })
      .eq("country", country)
      .gte("created_at", `${dateString}T00:00:00Z`)
      .lt("created_at", `${dateString}T23:59:59.999Z`);

    if (updateError) {
      return {
        error: `failed to add ${fileMainName} image. try again`,
        success: "",
      };
    }

    return {
      success: `${fileMainName} image added successfully`,
      error: "",
    };
  } catch (err) {
    console.error(err);
    return { error: "server error", success: "" };
  }
};*/
