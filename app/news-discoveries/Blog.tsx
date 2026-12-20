"use client";

import Link from "next/link";
import { ExternalLink } from "lucide-react";
import { newsType, storyType } from "./Blogs";
import Image from "next/image";

type Props = {
  story: storyType;
  news: newsType;
};

export function Blog({ news, story }: Props) {
  const description = story.description;
  const paragraphs = description
    .split(". ")
    .map((i) => i.trim())
    .filter(Boolean);
  return (
    <article key={story.id}>
      <span>
        {new Date(news.created_at).toLocaleDateString("en-GB", {
          year: "numeric",
          month: "long",
          day: "numeric",
        })}
      </span>

      <span className="blog-country">{news.country.toUpperCase()}</span>

      <h2>{story.headline}</h2>

      {story.image && (
        <Image src={story.image} alt="" width={300} height={200} />
      )}

      {paragraphs.map((it, i) => (
        <h3 key={i}>{it}</h3>
      ))}
      <p>
        <strong>source: </strong>
        {story.source}
      </p>
      <Link href={story.source_url}>
        read full story <ExternalLink />
      </Link>
    </article>
  );
}
