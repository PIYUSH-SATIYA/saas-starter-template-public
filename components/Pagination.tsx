import React from "react";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface PaginationProps {
    currentPage: number;
    totalPages: number;
    onPageChange: (page: number) => void;
}

export function Pagination({
    currentPage,
    totalPages,
    onPageChange,
}: PaginationProps) {
    if (totalPages <= 1) return null;

    const renderPageNumbers = () => {
        const pages = [];
        const maxVisiblePages = 5;
        let start = Math.max(1, currentPage - Math.floor(maxVisiblePages / 2));
        let end = Math.min(totalPages, start + maxVisiblePages - 1);

        if (end - start + 1 < maxVisiblePages) {
            start = Math.max(1, end - maxVisiblePages + 1);
        }

        for (let i = start; i <= end; i++) {
            pages.push(
                <Button
                    key={i}
                    onClick={() => onPageChange(i)}
                    variant={i === currentPage ? "default" : "outline"}
                    className={`w-10 h-10 ${
                        i === currentPage
                            ? "gradient-primary text-white"
                            : "glass hover:bg-white/10"
                    }`}
                >
                    {i}
                </Button>
            );
        }

        return pages;
    };

    return (
        <div className="flex items-center justify-center space-x-2 mt-8">
            <Button
                onClick={() => onPageChange(currentPage - 1)}
                disabled={currentPage === 1}
                className="glass hover:bg-white/10 disabled:opacity-50"
                variant="outline"
            >
                <ChevronLeft className="w-4 h-4 mr-1" />
                Previous
            </Button>

            {currentPage > 3 && (
                <>
                    <Button
                        onClick={() => onPageChange(1)}
                        variant="outline"
                        className="glass hover:bg-white/10 w-10 h-10"
                    >
                        1
                    </Button>
                    {currentPage > 4 && (
                        <span className="text-muted-foreground px-2">...</span>
                    )}
                </>
            )}

            {renderPageNumbers()}

            {currentPage < totalPages - 2 && (
                <>
                    {currentPage < totalPages - 3 && (
                        <span className="text-muted-foreground px-2">...</span>
                    )}
                    <Button
                        onClick={() => onPageChange(totalPages)}
                        variant="outline"
                        className="glass hover:bg-white/10 w-10 h-10"
                    >
                        {totalPages}
                    </Button>
                </>
            )}

            <Button
                onClick={() => onPageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
                className="glass hover:bg-white/10 disabled:opacity-50"
                variant="outline"
            >
                Next
                <ChevronRight className="w-4 h-4 ml-1" />
            </Button>
        </div>
    );
}
