"use client";

import { Button } from "@/components/ui/button";
import { ChevronLeft } from "lucide-react";
import { useRouter } from "next/navigation";

export function BackButton() {
    const router = useRouter();

    return (
        <Button
            variant="ghost"
            onClick={() => router.back()}
            className="mb-8 glass hover:bg-white/10 transition-all duration-300 rounded-xl px-4 py-2"
        >
            <ChevronLeft className="mr-2 h-4 w-4" />
            Back
        </Button>
    );
}
