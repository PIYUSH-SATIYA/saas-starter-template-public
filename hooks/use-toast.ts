"use client";

import { toast as sonnerToast } from "sonner";

type ToastVariant = "default" | "destructive" | "success";

interface ToastProps {
    title?: string;
    description?: string;
    variant?: ToastVariant;
    duration?: number;
}

function toast({
    title,
    description,
    variant = "default",
    duration,
}: ToastProps) {
    const message = title || description || "";
    const options = {
        description: title && description ? description : undefined,
        duration: duration,
    };

    switch (variant) {
        case "destructive":
            return sonnerToast.error(message, options);
        case "success":
            return sonnerToast.success(message, options);
        default:
            return sonnerToast(message, options);
    }
}

// Enhanced toast functions for different types
toast.success = (message: string, options?: Omit<ToastProps, "variant">) => {
    return sonnerToast.success(message, {
        description: options?.description,
        duration: options?.duration,
    });
};

toast.error = (message: string, options?: Omit<ToastProps, "variant">) => {
    return sonnerToast.error(message, {
        description: options?.description,
        duration: options?.duration,
    });
};

toast.info = (message: string, options?: Omit<ToastProps, "variant">) => {
    return sonnerToast.info(message, {
        description: options?.description,
        duration: options?.duration,
    });
};

toast.warning = (message: string, options?: Omit<ToastProps, "variant">) => {
    return sonnerToast.warning(message, {
        description: options?.description,
        duration: options?.duration,
    });
};

toast.loading = (message: string, options?: Omit<ToastProps, "variant">) => {
    return sonnerToast.loading(message, {
        description: options?.description,
        duration: options?.duration,
    });
};

function useToast() {
    return {
        toast,
        dismiss: (toastId?: string | number) => {
            if (toastId) {
                sonnerToast.dismiss(toastId);
            } else {
                sonnerToast.dismiss();
            }
        },
    };
}

export { useToast, toast };
