import { router } from '@inertiajs/react';

interface PaginationLink {
    url: string | null;
    label: string;
    active: boolean;
}

/** Page buttons for a Laravel paginator ("« Prejšnja 1 2 3 Naslednja »"). Hidden when there is only one page. */
export default function PaginationLinks({ links }: { links?: PaginationLink[] }) {
    if (!links || links.length <= 3) {
        return null;
    }

    return (
        <div className="mt-4 flex flex-wrap justify-center gap-1">
            {links.map((link, index) => (
                <button
                    key={index}
                    type="button"
                    onClick={() => link.url && router.get(link.url, {}, { preserveState: true })}
                    disabled={!link.url}
                    className={`min-w-[2.25rem] px-3 py-2 text-sm rounded ${
                        link.active
                            ? 'bg-plutz-tan text-plutz-dark font-semibold'
                            : link.url
                            ? 'bg-stone-800 text-stone-300 hover:bg-plutz-tan/20'
                            : 'bg-stone-800 text-stone-600 cursor-not-allowed'
                    }`}
                    dangerouslySetInnerHTML={{ __html: link.label }}
                />
            ))}
        </div>
    );
}
