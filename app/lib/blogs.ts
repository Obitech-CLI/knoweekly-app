"use server";

import { supabase } from "./supabase/supabase";

export const getBlogs = async (
  country?: string,
  search?: string,
  selectedDate?: string,
) => {
  const today = new Date().toISOString().split("T")[0];
  const date = selectedDate || today;

  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);

  const dateYesterday = yesterday.toLocaleDateString("en-CA");

  console.log(today);
  console.log(dateYesterday);

  try {
    if (!country) {
      return { error: "select a country" };
    }
    let query = supabase
      .from("blogs")
      .select("*")
      .eq("country", country)
      .gte("created_at", `${date}T00:00:00`)
      .lt("created_at", `${date}T23:59:59.999`)
      .order("created_at", { ascending: false });

    if (search) {
      query = query.ilike("headline", `%${search}%`);
    }

    const { data, error } = await query;

    if (error) {
      return {
        error: `failed to discover news for 
        ${country}. check your internet connection and try again`,
        today: true,
      };
    }

    if (data.length === 0) {
      let query = supabase
        .from("blogs")
        .select("*")
        .eq("country", country)
        .gte("created_at", `${dateYesterday}T00:00:00`)
        .lt("created_at", `${dateYesterday}T23:59:59.999`)
        .order("created_at", { ascending: false });

      if (search) {
        query = query.ilike("headline", `%${search}%`);
      }

      const { data, error } = await query;

      if (error) {
        return {
          error: `failed to discover news for 
        ${country}. please check your internet connection and try again`,
          today: false,
        };
      }

      if (data.length === 0) {
        return {
          error: `no news discoveries found for ${country}`,
          today: false,
        };
      }

      return {
        news: data,
        today: false,
      };
    }

    return { news: data, today: true };
  } catch (err) {
    console.error(err);
    return { error: "server error" };
  }
};
