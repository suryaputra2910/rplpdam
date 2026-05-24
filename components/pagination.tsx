'use client';

import { useRouter, useSearchParams } from "next/navigation";

type Props = {
    currentPage: number;
    count: number;
    perPage: number;
    colorActive?: string;
    colorPage?: string;
    optionPerPage?: number[];
    id?: string;
};

const Pagination = ({
    currentPage,
    count,
    perPage,
    colorActive = "bg-blue-500",
    colorPage = "bg-gray-300",
    optionPerPage = [10, 20, 50],
}: Props) => {
    const router = useRouter();
    const searchParams = useSearchParams();

    const totalPages = Math.ceil(count / perPage);

    const createPageLink = (page: number) => {
        const params = new URLSearchParams(searchParams.toString());
        params.set("page", page.toString());
        router.push(`?${params.toString()}`);
    };

    const changePerPage = (value: number) => {
        const params = new URLSearchParams(searchParams.toString());
        params.set("quantity", value.toString());
        params.set("page", "1");
        router.push(`?${params.toString()}`);
    };

    return (
        <div className="mt-4 flex flex-col gap-3 items-center">

            {/* Page Buttons */}
            <div className="flex gap-2 flex-wrap justify-center">
                {Array.from({ length: totalPages }, (_, i) => {
                    const page = i + 1;

                    return (
                        <button
                            key={page}
                            onClick={() => createPageLink(page)}
                            className={`px-3 py-1 rounded text-white ${
                                currentPage === page
                                    ? colorActive
                                    : colorPage
                            }`}
                        >
                            {page}
                        </button>
                    );
                })}
            </div>

            {/* Per Page Selector */}
            <div>
                <select
                    value={perPage}
                    onChange={(e) => changePerPage(Number(e.target.value))}
                    className="border px-2 py-1 rounded"
                >
                    {optionPerPage.map((opt) => (
                        <option key={opt} value={opt}>
                            {opt} / page
                        </option>
                    ))}
                </select>
            </div>
        </div>
    );
};

export default Pagination;
