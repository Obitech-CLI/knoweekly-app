"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { blogType } from "./Blogs";
import { Link2, LinkIcon } from "lucide-react";

type Props = {
  blog: blogType;
};

export function Blog({ blog }: Props) {
  const description = blog.description;
  const paragraphs = description
    .split(". ")
    .map((i) => i.trim())
    .filter(Boolean);
  return (
    <article key={blog.id}>
      {blog.country === "united states" && (
        <span>
          {new Date(blog.created_at).toLocaleDateString("en-US", {
            year: "numeric",
            month: "long",
            day: "numeric",
          })}
        </span>
      )}
      {blog.country === "canada" && (
        <span>
          {new Date(blog.created_at).toLocaleDateString("en-CA", {
            year: "numeric",
            month: "long",
            day: "numeric",
          })}
        </span>
      )}
      {blog.country === "united kingdom" && (
        <span>
          {new Date(blog.created_at).toLocaleDateString("en-GB", {
            year: "numeric",
            month: "long",
            day: "numeric",
          })}
        </span>
      )}
      {blog.country === "australia" && (
        <span>
          {new Date(blog.created_at).toLocaleDateString("en-AU", {
            year: "numeric",
            month: "long",
            day: "numeric",
          })}
        </span>
      )}
      <h2>{blog.headline}</h2>
      <Image alt="" src={blog.image} height={800} width={800} loading="eager" />
      {paragraphs.map((it, i) => (
        <h3 key={i}>{it}</h3>
      ))}
      <p>
        <strong>source: </strong>
        {blog.source}
      </p>
      <Link href={blog.source_link}>
        read full story <Link2 />
      </Link>
    </article>
  );
}
