"use client";

import * as React from "react";
import { useState } from "react";
import {
  Share2,
  Copy,
  Check,
  MessageCircle,
  Mail,
  Link as LinkIcon,
} from "lucide-react";
import { toast } from "@/components/ui/toast";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface ShareButtonsProps {
  /** Product name / title */
  title: string;
  /** Override URL. Default: window.location.href */
  url?: string;
  /** Description for share text */
  description?: string;
  /** Layout. Default: "popover" */
  layout?: "popover" | "inline";
  /** Button size. Default: "md" */
  size?: "sm" | "md" | "lg";
}

function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M9.198 21.5h4v-8.01h3.604l.396-3.98h-4V7.5a1 1 0 0 1 1-1h3v-4h-3a5 5 0 0 0-5 5v2.01h-2l-.396 3.98h2.396v8.01Z" />
    </svg>
  );
}

const sizeMap = {
  sm: "h-9 px-3 text-xs",
  md: "h-10 px-4 text-sm",
  lg: "h-11 px-5 text-sm",
} as const;

const iconSizeMap = {
  sm: "h-3.5 w-3.5",
  md: "h-4 w-4",
  lg: "h-4 w-4",
} as const;

/**
 * Share buttons for product/article pages.
 * Supports Facebook, Zalo, Email, Copy link.
 *
 * Usage:
 *   <ShareButtons title="iPhone 15 Pro Max" />
 *   <ShareButtons title="..." layout="inline" />
 */
export function ShareButtons({
  title,
  url,
  description,
  layout = "popover",
  size = "md",
}: ShareButtonsProps) {
  const [copied, setCopied] = useState(false);
  const shareUrl = url ?? (typeof window !== "undefined" ? window.location.href : "");
  const shareText = description ?? title;

  const shareLinks = {
    facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`,
    zalo: `https://sp.zalo.me/share_inline?u=${encodeURIComponent(shareUrl)}&t=${encodeURIComponent(shareText)}`,
    email: `mailto:?subject=${encodeURIComponent(title)}&body=${encodeURIComponent(shareText + "\n" + shareUrl)}`,
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      toast.success("Đã sao chép liên kết", {
        description: "Bạn có thể chia sẻ ở bất kỳ đâu",
      });
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error("Không thể sao chép", { description: "Thử lại sau" });
    }
  };

  const buttonClass = cn(
    "inline-flex items-center justify-center gap-2 rounded-xl",
    "border-2 transition-colors font-bold",
    sizeMap[size]
  );

  if (layout === "inline") {
    return (
      <div className="flex items-center gap-2 flex-wrap">
        <span className="text-xs font-bold text-zinc-500 uppercase tracking-wider">
          Chia sẻ:
        </span>
        <a
          href={shareLinks.facebook}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(buttonClass, "bg-blue-600 border-blue-600 text-white hover:bg-blue-700 hover:border-blue-700")}
          aria-label="Chia sẻ Facebook"
        >
          <FacebookIcon className={iconSizeMap[size]} />
          Facebook
        </a>
        <a
          href={shareLinks.zalo}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(buttonClass, "bg-sky-500 border-sky-500 text-white hover:bg-sky-600 hover:border-sky-600")}
          aria-label="Chia sẻ Zalo"
        >
          <MessageCircle className={iconSizeMap[size]} />
          Zalo
        </a>
        <a
          href={shareLinks.email}
          className={cn(buttonClass, "bg-zinc-700 border-zinc-700 text-white hover:bg-zinc-800 hover:border-zinc-800")}
          aria-label="Chia sẻ qua email"
        >
          <Mail className={iconSizeMap[size]} />
          Email
        </a>
        <button
          onClick={handleCopy}
          className={cn(buttonClass, "bg-white border-zinc-200 text-zinc-700 hover:border-primary hover:text-primary")}
          aria-label="Sao chép liên kết"
        >
          {copied ? (
            <>
              <Check className={cn(iconSizeMap[size], "text-emerald-500")} />
              Đã sao chép
            </>
          ) : (
            <>
              <LinkIcon className={iconSizeMap[size]} />
              Sao chép
            </>
          )}
        </button>
      </div>
    );
  }

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          className={cn(sizeMap[size], "rounded-xl font-bold gap-2")}
          aria-label="Chia sẻ"
        >
          <Share2 className={iconSizeMap[size]} />
          Chia sẻ
        </Button>
      </PopoverTrigger>
      <PopoverContent align="end" className="w-56 p-2">
        <div className="space-y-1">
          <a
            href={shareLinks.facebook}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-zinc-50 text-sm font-medium text-zinc-700 transition-colors"
          >
            <span className="h-7 w-7 rounded-full bg-blue-600 text-white flex items-center justify-center">
              <FacebookIcon className="h-3.5 w-3.5" />
            </span>
            Facebook
          </a>
          <a
            href={shareLinks.zalo}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-zinc-50 text-sm font-medium text-zinc-700 transition-colors"
          >
            <span className="h-7 w-7 rounded-full bg-sky-500 text-white flex items-center justify-center">
              <MessageCircle className="h-3.5 w-3.5" />
            </span>
            Zalo
          </a>
          <a
            href={shareLinks.email}
            className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-zinc-50 text-sm font-medium text-zinc-700 transition-colors"
          >
            <span className="h-7 w-7 rounded-full bg-zinc-700 text-white flex items-center justify-center">
              <Mail className="h-3.5 w-3.5" />
            </span>
            Email
          </a>
          <button
            onClick={handleCopy}
            className="w-full flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-zinc-50 text-sm font-medium text-zinc-700 transition-colors"
          >
            <span
              className={cn(
                "h-7 w-7 rounded-full text-white flex items-center justify-center transition-colors",
                copied ? "bg-emerald-500" : "bg-zinc-700"
              )}
            >
              {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
            </span>
            {copied ? "Đã sao chép" : "Sao chép liên kết"}
          </button>
        </div>
      </PopoverContent>
    </Popover>
  );
}
