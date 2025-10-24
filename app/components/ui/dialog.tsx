import * as React from "react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";
import type { ComponentProps, ElementRef, FC, PropsWithChildren } from "react";

export const Dialog = DialogPrimitive.Root as unknown as FC<
  ComponentProps<typeof DialogPrimitive.Root>
>;
export const DialogTrigger = DialogPrimitive.Trigger as unknown as FC<
  ComponentProps<typeof DialogPrimitive.Trigger>
>;
export const DialogPortal = DialogPrimitive.Portal as unknown as FC<
  ComponentProps<typeof DialogPrimitive.Portal>
>;
export const DialogClose = DialogPrimitive.Close as unknown as FC<
  ComponentProps<typeof DialogPrimitive.Close>
>;

export const DialogOverlay: FC<
  ComponentProps<typeof DialogPrimitive.Overlay>
> = ({ className = "", ...props }) => (
  <DialogPrimitive.Overlay
    className={cn("fixed inset-0 z-50 bg-black/50", className)}
    {...props}
  />
);

export const DialogContent: FC<
  PropsWithChildren<
    ComponentProps<typeof DialogPrimitive.Content> & {
      className?: string;
      showCloseButton?: boolean;
    }
  >
> = ({ children, className = "", showCloseButton = true, ...props }) => (
  <DialogPortal>
    <DialogOverlay />
    <DialogPrimitive.Content
      className={cn(
        "fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50 w-full max-w-lg rounded bg-white p-6 shadow-lg",
        className
      )}
      {...props}
    >
      {children}
      {showCloseButton && (
        <DialogClose className="absolute top-4 right-4">
          <X />
          <span className="sr-only">Close</span>
        </DialogClose>
      )}
    </DialogPrimitive.Content>
  </DialogPortal>
);

export const DialogHeader: FC<PropsWithChildren<{ className?: string }>> = ({
  children,
  className = "",
}) => <div className={cn("mb-4", className)}>{children}</div>;

export const DialogTitle: FC<PropsWithChildren<{ className?: string }>> = ({
  children,
  className = "",
}) => (
  <DialogPrimitive.Title className={cn("text-lg font-semibold", className)}>
    {children}
  </DialogPrimitive.Title>
);

export const DialogFooter: FC<PropsWithChildren<{ className?: string }>> = ({
  children,
  className = "",
}) => <div className={cn("flex justify-end gap-2", className)}>{children}</div>;

export default Dialog;
