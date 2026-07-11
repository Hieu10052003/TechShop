"use client";

import { Toaster as SonnerToaster, toast as sonnerToast } from "sonner";
import {
  CheckCircle2,
  Info,
  AlertTriangle,
  XCircle,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Global Toaster mount + re-export of typed toast helpers.
 *
 * Mount in root layout:
 *   import { Toaster } from "@/components/ui/toast";
 *   <Toaster />
 *
 * Use anywhere:
 *   import { toast } from "@/components/ui/toast";
 *   toast.success("Đã thêm vào giỏ hàng");
 *   toast.cart.add("iPhone 15 Pro");
 */

interface ToastAction {
  label: string;
  onClick: () => void;
}

const iconMap = {
  success: CheckCircle2,
  error: XCircle,
  warning: AlertTriangle,
  info: Info,
} as const;

type ToastKind = keyof typeof iconMap;

const colorMap: Record<ToastKind, string> = {
  success: "text-emerald-500",
  error: "text-red-500",
  warning: "text-amber-500",
  info: "text-blue-500",
};

function buildOptions(description?: string, action?: ToastAction) {
  return {
    description,
    action: action
      ? {
          label: action.label,
          onClick: action.onClick,
        }
      : undefined,
  };
}

export const toast = {
  success(message: string, opts?: { description?: string; action?: ToastAction }) {
    return sonnerToast.success(message, buildOptions(opts?.description, opts?.action));
  },
  error(message: string, opts?: { description?: string; action?: ToastAction }) {
    return sonnerToast.error(message, buildOptions(opts?.description, opts?.action));
  },
  warning(message: string, opts?: { description?: string; action?: ToastAction }) {
    return sonnerToast.warning(message, buildOptions(opts?.description, opts?.action));
  },
  info(message: string, opts?: { description?: string; action?: ToastAction }) {
    return sonnerToast(message, buildOptions(opts?.description, opts?.action));
  },
  // Custom domain helpers
  cart: {
    add(productName: string) {
      return sonnerToast.success("Đã thêm vào giỏ hàng", {
        description: productName,
        action: {
          label: "Xem giỏ",
          onClick: () => {
            window.location.href = "/cart";
          },
        },
      });
    },
    remove(productName: string) {
      return sonnerToast("Đã xoá khỏi giỏ hàng", {
        description: productName,
      });
    },
  },
  wishlist: {
    add(productName: string) {
      return sonnerToast.success("Đã thêm vào yêu thích", {
        description: productName,
      });
    },
    remove(productName: string) {
      return sonnerToast("Đã xoá khỏi yêu thích", {
        description: productName,
      });
    },
  },
  promise<T>(
    promise: Promise<T>,
    messages: { loading: string; success: string; error: string }
  ) {
    return sonnerToast.promise(promise, messages);
  },
};

export function Toaster() {
  return (
    <SonnerToaster
      position="top-right"
      expand
      richColors
      closeButton
      duration={3500}
      toastOptions={{
        classNames: {
          toast: cn(
            "!rounded-2xl !bg-white !border !border-zinc-200 !shadow-xl !shadow-zinc-200/50",
            "!p-4 group"
          ),
          title: "!text-sm !font-bold !text-zinc-900",
          description: "!text-xs !text-zinc-500 !mt-0.5",
          actionButton:
            "!bg-primary !text-primary-foreground !rounded-lg !text-xs !font-bold !px-3 !h-8",
          cancelButton: "!rounded-lg !text-xs",
          closeButton: "!bg-zinc-100 !text-zinc-500 !rounded-lg",
        },
      }}
    />
  );
}

// Export icon map for advanced use cases
export { iconMap as toastIcons, colorMap as toastColors };
