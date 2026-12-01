import { SVGProps } from 'react';

/**
 * Small stroke icons for the navigation (24px grid, currentColor).
 * Inline on purpose: no icon library in the bundle.
 */
export type NavIconName =
    | 'dashboard'
    | 'calendar'
    | 'income'
    | 'fund'
    | 'expenses'
    | 'inquiries'
    | 'contracts'
    | 'settings'
    | 'profile'
    | 'logout'
    | 'close'
    | 'menu'
    | 'chevron';

const paths: Record<NavIconName, JSX.Element> = {
    dashboard: (
        <>
            <rect x="3" y="3" width="7.5" height="9" rx="1.5" />
            <rect x="13.5" y="3" width="7.5" height="5" rx="1.5" />
            <rect x="13.5" y="12" width="7.5" height="9" rx="1.5" />
            <rect x="3" y="16" width="7.5" height="5" rx="1.5" />
        </>
    ),
    calendar: (
        <>
            <rect x="3" y="4.5" width="18" height="16.5" rx="2" />
            <path d="M8 2.5v4M16 2.5v4M3 10h18" />
            <path d="M8 14h.01M12 14h.01M16 14h.01M8 17.5h.01M12 17.5h.01" />
        </>
    ),
    income: (
        <>
            <path d="M19 7V6a2 2 0 0 0-2-2H5a2 2 0 0 0 0 4h14a1 1 0 0 1 1 1v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6" />
            <path d="M16.5 13.5h.01" />
        </>
    ),
    fund: (
        <>
            <ellipse cx="9" cy="7" rx="6" ry="3" />
            <path d="M3 7v5c0 1.66 2.69 3 6 3 .7 0 1.37-.06 2-.17" />
            <path d="M3 12v5c0 1.66 2.69 3 6 3 .7 0 1.37-.06 2-.17" />
            <path d="M15 7v2.5" />
            <circle cx="16.5" cy="16.5" r="4.5" />
            <path d="M16.5 14.5v4M14.5 16.5h4" />
        </>
    ),
    expenses: (
        <>
            <path d="M5 3h14v18l-2.33-1.5L14.33 21 12 19.5 9.67 21l-2.34-1.5L5 21V3Z" />
            <path d="M9 8h6M9 12h6M9 16h3" />
        </>
    ),
    inquiries: (
        <>
            <path d="M3 13h5l1.5 3h5L16 13h5" />
            <path d="M5.6 5.2 3 13v5a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-5l-2.6-7.8A2 2 0 0 0 16.5 4h-9a2 2 0 0 0-1.9 1.2Z" />
        </>
    ),
    contracts: (
        <>
            <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h4" />
            <path d="M14 3v4a1 1 0 0 0 1 1h4M14 3l5 5v3" />
            <path d="M9 12h4M9 8h2" />
            <path d="m18.4 14.6 1.5 1.5-4.6 4.6-2.1.6.6-2.1 4.6-4.6Z" />
        </>
    ),
    settings: (
        <>
            <circle cx="12" cy="12" r="3" />
            <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.01a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.01a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z" />
        </>
    ),
    profile: (
        <>
            <circle cx="12" cy="8" r="4" />
            <path d="M4 21a8 8 0 0 1 16 0" />
        </>
    ),
    logout: (
        <>
            <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
            <path d="m16 17 5-5-5-5M21 12H9" />
        </>
    ),
    close: <path d="M6 6l12 12M18 6 6 18" />,
    menu: <path d="M4 7h16M4 12h16M4 17h16" />,
    chevron: <path d="m9 6 6 6-6 6" />,
};

export default function NavIcon({
    name,
    className = 'h-6 w-6',
    ...props
}: { name: NavIconName } & SVGProps<SVGSVGElement>) {
    return (
        <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.6}
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
            className={className}
            {...props}
        >
            {paths[name]}
        </svg>
    );
}
