"use client";

import { useActionState, useEffect, useState } from "react";
import { DeleteButton } from "./Delete";
import { EditBlog } from "./action";
import { Edit, ExternalLink, Trash2, X } from "lucide-react";
import { useErrorModal, useSuccessModal } from "@/app/contexts/feedbackContext";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { newsType, storyType } from "./Blogs";
import Image from "next/image";

type Props = {
  story: storyType;
  news: newsType;
};

const initialState = {
  error: "",
  success: "",
};

export function ManageBlog({ news, story }: Props) {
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

  const description = story.description;
  const paragraphs = description
    .split(". ")
    .map((i) => i.trim())
    .filter(Boolean);

  return (
    <>
      <article>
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
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "0.5rem",
            margin: "0.5rem",
          }}
        >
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
            title
            <input
              type="input"
              name="headline"
              defaultValue={story.headline}
              placeholder="update headline..."
            />
          </label>
          <label>
            description
            <textarea
              name="description"
              defaultValue={story.description}
              placeholder="update description..."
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
  );
}
