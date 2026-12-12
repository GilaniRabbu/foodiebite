'use client';

import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface PaginationProps {
    currentPage: number;
    totalPages: number;
    onPageChange: (page: number) => void;
}

const Pagination: React.FC<PaginationProps> = ({
    currentPage,
    totalPages,
    onPageChange,
}) => {
    const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

    return (
        <div className="mt-6 flex items-center justify-center gap-1.5">
            <button
                onClick={() => onPageChange(currentPage - 1)}
                disabled={currentPage === 1}
                aria-label="Previous page"
                className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-md text-ink hover:bg-crust-soft disabled:cursor-not-allowed disabled:opacity-30"
            >
                <ChevronLeft size={20} />
            </button>

            {pages.map((page) => (
                <button
                    key={page}
                    onClick={() => onPageChange(page)}
                    aria-current={currentPage === page ? 'page' : undefined}
                    className={`h-10 min-w-10 cursor-pointer rounded-md border-[1.5px] px-3 font-display text-base transition-colors ${currentPage === page
                        ? 'border-ink bg-ink text-butter'
                        : 'border-transparent bg-transparent text-ink hover:border-crust-deep hover:bg-paper'
                        }`}
                >
                    {page}
                </button>
            ))}

            <button
                onClick={() => onPageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
                aria-label="Next page"
                className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-md text-ink hover:bg-crust-soft disabled:cursor-not-allowed disabled:opacity-30"
            >
                <ChevronRight size={20} />
            </button>
        </div>
    );
};

export default Pagination;
