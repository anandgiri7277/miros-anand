"use client";

import Image from "next/image";
import { useState, type FormEvent } from "react";
import { CalendarIcon, ShareIcon, UsersIcon } from "@/components/icons";
import { BlogCard, BlogCompactCard } from "@/components/sections/journal/BlogCard";
import { Button } from "@/components/ui/Button";
import { CmsHeading } from "@/components/ui/CmsHeading";
import { CmsRichText } from "@/components/ui/CmsRichText";
import type { BlogCommentItem, BlogPostItem, CommentFormContent, HeadingTag } from "@/types/content";

interface BlogDetailsSectionProps {
  post: BlogPostItem;
  commentsHeading: string;
  commentsHeadingTag?: HeadingTag;
  commentForm: CommentFormContent;
  relatedHeading: string;
  relatedHeadingTag?: HeadingTag;
  relatedPosts: BlogPostItem[];
}

export function BlogDetailsSection({
  post,
  commentsHeading,
  commentsHeadingTag,
  commentForm,
  relatedHeading,
  relatedHeadingTag,
  relatedPosts,
}: BlogDetailsSectionProps) {
  const [copied, setCopied] = useState(false);
  const [comments, setComments] = useState<BlogCommentItem[]>(post.comments);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [commentText, setCommentText] = useState("");
  const [errors, setErrors] = useState<{ name?: string; email?: string; comment?: string }>({});
  const [submitted, setSubmitted] = useState(false);

  async function handleShare() {
    const url =
      typeof window !== "undefined" ? `${window.location.origin}/journal/${post.slug}` : "";
    try {
      if (typeof navigator !== "undefined" && navigator.share) {
        await navigator.share({
          title: post.title,
          text: post.excerpt,
          url,
        });
        return;
      }
      if (typeof navigator !== "undefined" && navigator.clipboard && url) {
        await navigator.clipboard.writeText(url);
      }
    } catch {
      // Ignore cancellation or clipboard restrictions
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const nextErrors: { name?: string; email?: string; comment?: string } = {};
    if (!name.trim()) nextErrors.name = "Please enter your name.";
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (!commentText.trim()) nextErrors.comment = "Please enter a comment.";

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setSubmitted(false);
      return;
    }

    let newComment: BlogCommentItem = {
      id: `comment-user-${Date.now()}`,
      author: name.trim(),
      avatar: {
        src: "/assets/blog/comment-avatar-01.jpg",
        alt: `${name.trim()} portrait`,
        width: 1024,
        height: 1024,
      },
      text: commentText.trim(),
    };

    const cmsBaseUrl = process.env.NEXT_PUBLIC_CMS_API_URL;
    if (cmsBaseUrl) {
      try {
        const res = await fetch(`${cmsBaseUrl.replace(/\/$/, "")}/blog-comments`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            slug: post.slug,
            author: name.trim(),
            email: email.trim(),
            text: commentText.trim(),
          }),
        });
        if (res.ok) {
          const payload = await res.json();
          if (payload?.comment) {
            newComment = payload.comment;
          }
        }
      } catch {
        // Fallback to local optimistic comment
      }
    }

    setComments((prev) => [newComment, ...prev]);
    setName("");
    setEmail("");
    setCommentText("");
    setErrors({});
    setSubmitted(true);
  }

  function handleReset() {
    setName("");
    setEmail("");
    setCommentText("");
    setErrors({});
    setSubmitted(false);
  }

  const inputClass = (hasError?: boolean) =>
    `w-full h-[48px] px-space-16 font-secondary font-normal text-input text-ink-primary placeholder:text-ink-placeholder transition-colors duration-150 focus:outline-none ${
      hasError
        ? "bg-surface-page border border-[#e5322d] focus:border-[#e5322d]"
        : "bg-surface-input border border-transparent hover:border-[#b0b0b0] focus:bg-surface-page focus:border-stroke-action-primary"
    }`;

  return (
    <>
      {/* Article & Body */}
      <article className="w-full bg-surface-page px-space-24 md:px-space-48 lg:px-space-48 xl:px-space-160 py-[56px] lg:py-space-120">
        <div className="mx-auto flex w-full max-w-[1040px] flex-col gap-space-24 lg:gap-space-32">
          <div className="flex flex-col gap-space-24 lg:gap-space-32">
            <h2 className="order-2 lg:order-1 font-primary font-light text-[32px] leading-[37px] lg:text-h1 text-ink-primary">
              {post.title}
            </h2>

            <div className="order-1 lg:order-2 flex flex-wrap items-center gap-space-8">
              {post.categories.map((category) => (
                <span
                  key={category}
                  className="border border-stroke-brand-subtle px-space-8 py-[6px] lg:px-space-12 lg:py-space-8 font-secondary font-semibold text-tag uppercase text-ink-primary"
                >
                  {category}
                </span>
              ))}
            </div>

            <div className="order-3 flex items-center justify-between gap-space-16">
              <div className="flex items-center gap-space-20">
                <span className="inline-flex items-center gap-space-4 font-secondary font-semibold uppercase text-[12px] leading-[18px] tracking-[1.8px] lg:text-meta text-ink-secondary">
                  <UsersIcon className="size-4 text-ink-secondary shrink-0" />
                  <span>{post.author}</span>
                </span>
                <span className="inline-flex items-center gap-[6px] font-secondary font-semibold uppercase text-[12px] leading-[18px] tracking-[1.8px] lg:text-meta text-ink-secondary">
                  <CalendarIcon className="size-4 text-ink-primary shrink-0" />
                  <span>{post.date}</span>
                </span>
              </div>

              <button
                type="button"
                onClick={handleShare}
                aria-label={`Share ${post.title}`}
                className="inline-flex items-center gap-[10px] font-secondary font-normal text-[14px] leading-[20px] lg:text-body-md text-ink-primary transition-colors duration-150 hover:text-ink-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stroke-action-primary"
              >
                <span>{copied ? "Copied" : "Share"}</span>
                <ShareIcon className="size-5 text-ink-primary shrink-0" />
              </button>
            </div>
          </div>

          <div className="flex flex-col gap-[36px] lg:gap-space-48">
            <div className="space-y-space-24 font-secondary font-normal text-[16px] leading-[26px] lg:text-body-lg text-ink-secondary">
              <CmsRichText blocks={post.introParagraphs} />
            </div>

            <div className="flex flex-col gap-space-24 lg:gap-space-32">
              <div className="flex flex-col gap-space-24">
                <h3 className="font-primary font-normal text-[25px] leading-[29px] lg:text-h3 text-ink-primary">
                  {post.sectionHeading}
                </h3>
                <div className="relative h-[341px] lg:h-[580px] w-full overflow-hidden bg-surface-page-warm">
                  <Image
                    src={post.sectionImage.src}
                    alt={post.sectionImage.alt}
                    fill
                    sizes="(max-width: 1040px) 100vw, 1040px"
                    className="object-cover"
                  />
                </div>
              </div>

              <div className="space-y-space-24 font-secondary font-normal text-[16px] leading-[26px] lg:text-body-lg text-ink-secondary">
                <CmsRichText blocks={post.closingParagraphs} />
              </div>
            </div>
          </div>
        </div>
      </article>

      {/* Top Comments + Leave a Comment */}
      <section
        aria-label="Reader comments"
        className="w-full bg-surface-brand-subtle px-space-24 md:px-space-48 xl:px-space-160 py-[56px] lg:py-space-120"
      >
        <div className="mx-auto flex w-full max-w-container flex-col lg:flex-row gap-space-56 lg:gap-[80px]">
          <div className="flex flex-1 min-w-0 flex-col gap-space-24 lg:gap-space-56">
            <CmsHeading
              as={commentsHeadingTag}
              defaultAs="h2"
              className="font-primary font-normal text-[25px] leading-[29px] lg:font-light lg:text-h1 text-ink-primary"
            >
              {commentsHeading}
            </CmsHeading>

            <div className="flex flex-col gap-space-24 lg:gap-space-48">
              {comments.map((comment) => (
                <div key={comment.id} className="flex items-start gap-[20px] lg:gap-space-24">
                  <div className="relative size-[60px] lg:size-[73px] shrink-0 overflow-hidden rounded-full bg-surface-page">
                    <Image
                      src={comment.avatar.src}
                      alt={comment.avatar.alt}
                      fill
                      sizes="73px"
                      className="object-cover"
                    />
                  </div>
                  <div className="flex flex-col gap-space-4 lg:gap-space-8">
                    <p className="font-secondary font-normal text-[16px] leading-[26px] lg:text-lead text-ink-primary">
                      {comment.author}
                    </p>
                    <p className="font-secondary font-normal text-[13px] leading-[20px] lg:text-body-lg text-ink-secondary">
                      {comment.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-1 min-w-0 flex-col gap-space-24 lg:gap-space-56">
            <h2 className="font-primary font-normal text-[25px] leading-[29px] lg:font-light lg:text-h1 text-ink-primary">
              {commentForm.heading}
            </h2>

            <form
              onSubmit={handleSubmit}
              noValidate
              className="flex flex-col gap-space-20 lg:gap-space-32"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-[20px] lg:gap-space-32">
                <div className="flex flex-col gap-space-8">
                  <label htmlFor="comment-name" className="sr-only">
                    Name
                  </label>
                  <input
                    id="comment-name"
                    type="text"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                    }}
                    placeholder={commentForm.namePlaceholder}
                    className={inputClass(Boolean(errors.name))}
                  />
                  {errors.name && (
                    <p role="alert" className="font-secondary text-[13px] text-[#e5322d]">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div className="flex flex-col gap-space-8">
                  <label htmlFor="comment-email" className="sr-only">
                    Email
                  </label>
                  <input
                    id="comment-email"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                    }}
                    placeholder={commentForm.emailPlaceholder}
                    className={inputClass(Boolean(errors.email))}
                  />
                  {errors.email && (
                    <p role="alert" className="font-secondary text-[13px] text-[#e5322d]">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="flex flex-col gap-space-8">
                <label htmlFor="comment-body" className="sr-only">
                  Comment
                </label>
                <textarea
                  id="comment-body"
                  value={commentText}
                  onChange={(e) => {
                    setCommentText(e.target.value);
                    if (errors.comment) setErrors((prev) => ({ ...prev, comment: undefined }));
                  }}
                  placeholder={commentForm.commentPlaceholder}
                  className={`w-full h-[160px] min-h-[160px] resize-y px-space-16 py-space-12 font-secondary font-normal text-input text-ink-primary placeholder:text-ink-placeholder transition-colors duration-150 focus:outline-none ${
                    errors.comment
                      ? "bg-surface-page border border-[#e5322d] focus:border-[#e5322d]"
                      : "bg-surface-input border border-transparent hover:border-[#b0b0b0] focus:bg-surface-page focus:border-stroke-action-primary"
                  }`}
                />
                {errors.comment && (
                  <p role="alert" className="font-secondary text-[13px] text-[#e5322d]">
                    {errors.comment}
                  </p>
                )}
              </div>

              {submitted && (
                <p
                  role="status"
                  aria-live="polite"
                  className="border border-stroke-action-primary bg-[#f5f8f3] px-space-16 py-space-12 font-secondary text-body-md text-ink-primary"
                >
                  {commentForm.successMessage}
                </p>
              )}

              <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-space-24 pt-space-4 lg:pt-0">
                <Button type="submit" variant="primary" className="w-full sm:w-[210px]">
                  {commentForm.submitLabel}
                </Button>
                <Button
                  type="button"
                  variant="secondary"
                  onClick={handleReset}
                  className="w-full sm:w-[210px]"
                >
                  {commentForm.resetLabel}
                </Button>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* Read More Stories */}
      <section
        aria-label="Related stories"
        className="w-full bg-surface-page px-space-24 md:px-space-48 xl:px-space-160 pt-[56px] pb-[56px] lg:py-space-120"
      >
        <div className="mx-auto flex w-full max-w-container flex-col gap-space-24 lg:gap-space-56">
          <CmsHeading
            as={relatedHeadingTag}
            defaultAs="h2"
            className="font-primary font-normal text-[25px] leading-[29px] lg:font-light lg:text-h1 text-ink-primary"
          >
            {relatedHeading}
          </CmsHeading>

          {/* Mobile Compact Cards */}
          <div className="flex flex-col gap-space-24 lg:hidden">
            {relatedPosts.map((rel) => (
              <BlogCompactCard key={rel.slug} post={rel} />
            ))}
          </div>

          {/* Desktop 3-Column Full Cards */}
          <div className="hidden lg:grid lg:grid-cols-3 gap-space-40">
            {relatedPosts.map((rel) => (
              <BlogCard key={rel.slug} post={rel} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
