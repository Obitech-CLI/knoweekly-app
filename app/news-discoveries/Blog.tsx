"use client";

import Link from "next/link";
import { ChevronDown, ChevronUp, ExternalLink, SearchIcon } from "lucide-react";
import { newsType } from "./Blogs";
import Image from "next/image";
import { useSearch } from "../contexts/searchContext";
import { storyType } from "../types/type";
import { useState } from "react";

type Props = {
  stories: storyType[];
  news: newsType;
  today?: boolean;
};

export function Blog({ news, stories, today }: Props) {
  const { search, setSearch } = useSearch();

  const [showContext, setShowContext] = useState(false);
  const [showMatters, setShowMatters] = useState(false);
  const [showHappened, setShowHappened] = useState(false);
  const [showNext, setShowNext] = useState(false);
  const [showAffected, setShowAffected] = useState(false);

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

          {story.what_happened && (
            <div>
              <span
                onClick={() => {
                  if (today) {
                    setShowHappened(!showHappened);
                  }
                }}
                className={today ? "todayShow" : ""}
              >
                what happened?
                {today && <>{showHappened ? <ChevronDown /> : <ChevronUp />}</>}
              </span>
              {showHappened && today ? (
                <>
                  {story.what_happened
                    .split(". ")
                    .map((i) => i.trim())
                    .filter(Boolean)
                    .map((item, index) => (
                      <h3 key={index}>{item}</h3>
                    ))}
                </>
              ) : (
                <>
                  {!today && (
                    <>
                      {story.what_happened
                        .split(". ")
                        .map((i) => i.trim())
                        .filter(Boolean)
                        .map((item, index) => (
                          <h3 key={index}>{item}</h3>
                        ))}
                    </>
                  )}
                </>
              )}
            </div>
          )}

          {story.context && (
            <div>
              <span
                onClick={() => {
                  if (today) {
                    setShowContext(!showContext);
                  }
                }}
                className={today ? "todayShow" : ""}
              >
                background / context
                {today && <>{showContext ? <ChevronDown /> : <ChevronUp />}</>}
              </span>
              {showContext && today ? (
                <>
                  {story.context
                    .split(". ")
                    .map((i) => i.trim())
                    .filter(Boolean)
                    .map((item, index) => (
                      <h3 key={index}>{item}</h3>
                    ))}
                </>
              ) : (
                <>
                  {!today && (
                    <>
                      {story.context
                        .split(". ")
                        .map((i) => i.trim())
                        .filter(Boolean)
                        .map((item, index) => (
                          <h3 key={index}>{item}</h3>
                        ))}
                    </>
                  )}
                </>
              )}
            </div>
          )}

          {story.why_it_matters && (
            <div className="context">
              <span
                onClick={() => {
                  if (today) {
                    setShowMatters(!showMatters);
                  }
                }}
                className={today ? "todayShow" : ""}
              >
                why it matters?
                {today && <>{showMatters ? <ChevronDown /> : <ChevronUp />}</>}
              </span>
              {showMatters && today ? (
                <>
                  {story.why_it_matters
                    .split(". ")
                    .map((i) => i.trim())
                    .filter(Boolean)
                    .map((item, index) => (
                      <h3 key={index}>{item}</h3>
                    ))}
                </>
              ) : (
                <>
                  {!today && (
                    <>
                      {story.why_it_matters
                        .split(". ")
                        .map((i) => i.trim())
                        .filter(Boolean)
                        .map((item, index) => (
                          <h3 key={index}>{item}</h3>
                        ))}
                    </>
                  )}
                </>
              )}
            </div>
          )}

          {story.who_is_affected?.length > 0 && (
            <div>
              <span
                onClick={() => {
                  if (today) {
                    setShowAffected(!showAffected);
                  }
                }}
                className={today ? "todayShow" : ""}
              >
                who is affected?
                {today && <>{showAffected ? <ChevronDown /> : <ChevronUp />}</>}
              </span>
              {showAffected && today ? (
                <ul>
                  {story.who_is_affected.map((w, i) => (
                    <li key={i}>{w}</li>
                  ))}
                </ul>
              ) : (
                <>
                  {!today && (
                    <ul>
                      {story.who_is_affected.map((w, i) => (
                        <li key={i}>{w}</li>
                      ))}
                    </ul>
                  )}
                </>
              )}
            </div>
          )}

          {story.what_next && (
            <div>
              <span
                onClick={() => {
                  if (today) {
                    setShowNext(!showNext);
                  }
                }}
                className={today ? "todayShow" : ""}
              >
                what next?
                {today && <>{showNext ? <ChevronDown /> : <ChevronUp />}</>}
              </span>
              {showNext && today ? (
                <>
                  {story.what_next
                    .split(". ")
                    .map((i) => i.trim())
                    .filter(Boolean)
                    .map((item, index) => (
                      <h3 key={index}>{item}</h3>
                    ))}
                </>
              ) : (
                <>
                  {!today && (
                    <>
                      {story.what_next
                        .split(". ")
                        .map((i) => i.trim())
                        .filter(Boolean)
                        .map((item, index) => (
                          <h3 key={index}>{item}</h3>
                        ))}
                    </>
                  )}
                </>
              )}
            </div>
          )}

          <div className="source">
            <span style={{ padding: "0", border: "none" }}>source</span>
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
