"use client";

import { useActionState, useEffect, useState } from "react";
import { DeleteButton } from "./Delete";
import { EditBlog } from "./action";
import { Edit, ExternalLink, SearchIcon, Trash2, X } from "lucide-react";
import { useErrorModal, useSuccessModal } from "@/app/contexts/feedbackContext";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { newsType } from "./Blogs";
import Image from "next/image";
import { storyType } from "@/app/types/type";
import { useSearch } from "@/app/contexts/searchContext";

type Props = {
  stories: storyType[];
  news: newsType;
};

const initialState = {
  error: "",
  success: "",
};

export function ManageBlog({ news, stories }: Props) {
  const [editing, setEditing] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const [state, action, pending] = useActionState(EditBlog, initialState);

  const { setSuccessMsg } = useSuccessModal();
  const { setErrorMsg } = useErrorModal();

  const router = useRouter();

  useEffect(() => {
    if (state.success) {
      setSuccessMsg(state.success);
      setEditing(false);
      router.refresh();
    }
    if (state.error) {
      setErrorMsg(state.error);
    }
  }, [state]);

  useEffect(() => {
    document.body.style.overflow = editing || deleting ? "hidden" : "";

    return () => {
      document.body.style.overflow = "auto";
    };
  }, [editing, deleting]);

  const date = new Date(news.created_at).toLocaleDateString();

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
        <>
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

            <p>
              <strong>source: </strong>
              {story.source}
            </p>
            <Link href={story.source_url}>
              read full story <ExternalLink />
            </Link>
            <div>
              <button type="button" onClick={() => setEditing(true)}>
                <Edit color="navy" />
                edit
              </button>
              <button type="button" onClick={() => setDeleting(true)}>
                <Trash2 color="red" />
                delete
              </button>
            </div>
          </article>

          {editing && (
            <form action={action} className="update-form">
              <button type="button" onClick={() => setEditing(false)}>
                <X />
              </button>
              <h3>update blog</h3>
              <input type="hidden" name="newsid" defaultValue={news.id} />
              <input type="hidden" name="id" defaultValue={story.id} />
              <input type="hidden" name="date" defaultValue={date} />
              <input type="hidden" name="country" defaultValue={news.country} />
              <label>
                headline
                <input
                  type="input"
                  name="headline"
                  defaultValue={story.headline}
                  placeholder="update headline..."
                />
              </label>
              <label>
                what happened
                <textarea
                  name="what-happened"
                  defaultValue={story.what_happened}
                  placeholder="update what happened..."
                />
              </label>
              <label>
                context / background
                <textarea
                  name="context"
                  defaultValue={story.context}
                  placeholder="update context / background..."
                />
              </label>
              <label>
                why it matters
                <textarea
                  name="matters"
                  defaultValue={story.why_it_matters}
                  placeholder="update why it matters..."
                />
              </label>
              <label>
                who is affected
                <textarea
                  name="affected"
                  defaultValue={story.who_is_affected.join(". ")}
                  placeholder="update why it matters..."
                />
              </label>
              <label>
                what next
                <textarea
                  name="what-next"
                  defaultValue={story.what_next}
                  placeholder="update what next..."
                />
              </label>
              <label>
                source
                <input
                  type="input"
                  name="source"
                  defaultValue={story.source}
                  placeholder="update source..."
                />
              </label>
              <label>
                source link
                <input
                  type="input"
                  name="source-link"
                  defaultValue={story.source_url}
                  placeholder="update source link..."
                />
              </label>
              <button type="submit" disabled={pending}>
                {pending ? "updating..." : "update"}
              </button>
            </form>
          )}
          {deleting && (
            <DeleteButton
              newsId={news.id}
              storyId={story.id}
              setDeleting={setDeleting}
            />
          )}
        </>
      ))}
    </>
  );
}
