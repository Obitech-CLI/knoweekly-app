"use client";

import Link from "next/link";
import { ExternalLink, SearchIcon } from "lucide-react";
import { newsType } from "./Blogs";
import Image from "next/image";
import { useState } from "react";
import { useSearch } from "../contexts/searchContext";
import { storyType } from "../types/type";

type Props = {
  stories: storyType[];
  news: newsType;
};

export function Blog({ news, stories }: Props) {
  const { search, setSearch } = useSearch();

  const filteredStories = stories.filter((story) =>
    story.headline.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <>
      <div className="search">
        <label>
          <SearchIcon />
          <input
            type="search"
            placeholder="enter a keyword..."
            onChange={(e) => setSearch(e.target.value)}
          />
        </label>
      </div>
      {filteredStories.length === 0 && (
        <div className="no-match">
          <p>no keyword match found</p>
        </div>
      )}
      {filteredStories.map((story) => (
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

          <div className="what-happened">
            <span>what happened?</span>
            {story.what_happened
              .split(". ")
              .map((i) => i.trim())
              .filter(Boolean)
              .map((item, index) => (
                <h3 key={index}>{item}</h3>
              ))}
          </div>

          {story.context && (
            <div className="context">
              <span>background / context</span>
              {story.context
                .split(". ")
                .map((i) => i.trim())
                .filter(Boolean)
                .map((item, index) => (
                  <h3 key={index}>{item}</h3>
                ))}
            </div>
          )}

          {story.why_it_matters && (
            <div className="matters">
              <span>why it matters?</span>
              {story.why_it_matters
                .split(". ")
                .map((i) => i.trim())
                .filter(Boolean)
                .map((item, index) => (
                  <h3 key={index}>{item}</h3>
                ))}
            </div>
          )}

          {story.who_is_affected?.length > 0 && (
            <div>
              <span>who is affected?</span>
              <ul>
                {story.who_is_affected.map((w, i) => (
                  <li key={i}>{w}</li>
                ))}
              </ul>
            </div>
          )}

          {story.what_next && (
            <div className="what-next">
              <span>what next?</span>
              {story.what_next
                .split(". ")
                .map((i) => i.trim())
                .filter(Boolean)
                .map((item, index) => (
                  <h3 key={index}>{item}</h3>
                ))}
            </div>
          )}

          <div className="source">
            <span>source</span>
            <p>{story.source}</p>
          </div>
          <Link href={story.source_url}>
            read full story <ExternalLink />
          </Link>
        </article>
      ))}
    </>
  );
}
