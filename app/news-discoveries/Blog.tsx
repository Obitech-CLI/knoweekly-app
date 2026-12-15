"use client";

import Link from "next/link";
import { blogType } from "./Blogs";
import { ExternalLink } from "lucide-react";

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
      <span>
        {new Date(blog.created_at).toLocaleDateString("en-GB", {
          year: "numeric",
          month: "long",
          day: "numeric",
        })}
      </span>

      <span className="blog-country">{blog.country.toUpperCase()}</span>
      <h2>{blog.headline}</h2>
      {paragraphs.map((it, i) => (
        <h3 key={i}>{it}</h3>
      ))}
      <p>
        <strong>source: </strong>
        {blog.source}
      </p>
      <Link href={blog.source_link}>
        read full story <ExternalLink />
      </Link>
    </article>
  );
}
