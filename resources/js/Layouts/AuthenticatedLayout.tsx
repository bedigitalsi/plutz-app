import Dropdown from '@/Components/Dropdown';
import MobileNav from '@/Components/MobileNav';
import NavIcon, { NavIconName } from '@/Components/NavIcons';
import { useTranslation } from '@/hooks/useTranslation';
import { Link, usePage } from '@inertiajs/react';
import { PropsWithChildren, ReactNode, useCallback, useState } from 'react';

export default function Authenticated({
    header,
    children,
    className,
}: PropsWithChildren<{ header?: ReactNode; className?: string }>) {
    const { auth } = usePage().props;
    const user = auth.user;
    const permissions: string[] = (auth as any).permissions ?? [];
    const { t } = useTranslation();
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const closeMobileMenu = useCallback(() => setMobileMenuOpen(false), []);

    const can = (permission: string) => permissions.includes(permission);

    const allNavLinks: { label: string; route: string; match: string | string[]; icon: NavIconName; permission?: string }[] = [
        { label: t('nav.dashboard'), route: 'dashboard', match: 'dashboard', icon: 'dashboard' },
        { label: t('nav.calendar'), route: 'calendar.index', match: 'calendar.*', icon: 'calendar', permission: 'inquiries.view' },
        { label: t('nav.income'), route: 'incomes.index', match: 'incomes.*', icon: 'income', permission: 'income.view' },
        { label: t('nav.group_costs'), route: 'group-costs.index', match: 'group-costs.*', icon: 'fund', permission: 'group_costs.view' },
        { label: t('nav.expenses'), route: 'expenses.index', match: 'expenses.*', icon: 'expenses', permission: 'expenses.view' },
        { label: t('nav.inquiries'), route: 'inquiries.index', match: 'inquiries.*', icon: 'inquiries', permission: 'inquiries.view' },
        { label: t('nav.contracts'), route: 'contracts.index', match: 'contracts.*', icon: 'contracts', permission: 'contracts.manage' },
        { label: t('nav.settings'), route: 'settings.index', match: ['settings.*', 'ical-feeds.*', 'cost-types.*', 'performance-types.*', 'contract-templates.*', 'users.*'], icon: 'settings', permission: 'settings.manage' },
    ];

    const navLinks = allNavLinks.filter(link => !link.permission || can(link.permission));

    const isActive = (match: string | string[]) => {
        if (Array.isArray(match)) return match.some(m => route().current(m));
        return route().current(match);
    };

    const initials = (user.name ?? '').split(' ').map((n: string) => n[0]).join('').toUpperCase().slice(0, 2);

    return (
        <div className={`min-h-screen ${className || 'bg-plutz-dark'}`}>
            {/* Top Navigation */}
            <header className="border-b border-plutz-tan/20 bg-plutz-dark/80 backdrop-blur-md sticky top-0 z-50">
                <div className="max-w-[1200px] mx-auto px-6 py-4 flex items-center justify-between">
                    {/* Logo */}
                    <div className="flex items-center">
                        <Link href={route('dashboard')}>
                            <img src="/images/logo-plutz-25.svg" alt="Plutz Logo" className="h-9 w-auto" />
                        </Link>
                    </div>

                    {/* Desktop Nav */}
                    <div className="flex items-center gap-6">
                        <nav className="hidden lg:flex items-center gap-5 text-xs font-medium uppercase tracking-wider text-stone-500">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.route}
                                    href={route(link.route)}
                                    className={`hover:text-plutz-tan transition-colors ${
                                        isActive(link.match) 
                                            ? 'text-plutz-tan border-b-2 border-plutz-tan pb-1' 
                                            : ''
                                    }`}
                                >
                                    {link.label}
                                </Link>
                            ))}
                        </nav>

                        {/* Right side: notification + avatar */}
                        <div className="flex items-center gap-3 pl-6 border-l border-plutz-tan/20">
                            {/* User dropdown */}
                            <div className="relative">
                                <Dropdown>
                                    <Dropdown.Trigger>
                                        <button className="flex items-center gap-2 text-stone-400 hover:text-plutz-tan transition-colors">
                                            <div className="size-10 rounded-full border-2 border-plutz-tan p-0.5 overflow-hidden flex items-center justify-center bg-plutz-surface">
                                                <span className="text-sm font-semibold text-plutz-tan">
                                                    {initials}
                                                </span>
                                            </div>
                                        </button>
                                    </Dropdown.Trigger>
                                    <Dropdown.Content>
                                        <div className="px-4 py-2 border-b border-plutz-tan/10">
                                            <p className="text-sm font-medium text-plutz-cream">{user.name}</p>
                                            <p className="text-xs text-stone-500">{user.email}</p>
                                        </div>
                                        <Dropdown.Link href={route('profile.edit')}>{t('nav.profile')}</Dropdown.Link>
                                        <Dropdown.Link href={route('logout')} method="post" as="button">{t('nav.logout')}</Dropdown.Link>
                                    </Dropdown.Content>
                                </Dropdown>
                            </div>
                        </div>

                        {/* Mobile hamburger */}
                        <button
                            type="button"
                            onClick={() => setMobileMenuOpen(true)}
                            aria-label={t('nav.open_menu')}
                            aria-haspopup="dialog"
                            aria-expanded={mobileMenuOpen}
                            aria-controls="mobile-nav"
                            className="lg:hidden -mr-2 -my-1 flex h-12 w-12 items-center justify-center rounded-full text-stone-400 hover:text-plutz-tan transition-colors"
                        >
                            <NavIcon name="menu" className="h-6 w-6" strokeWidth={2} />
                        </button>
                    </div>
                </div>
            </header>

            {/* Mobile menu: outside the header, whose backdrop-filter would trap a fixed panel */}
            <MobileNav
                open={mobileMenuOpen}
                onClose={closeMobileMenu}
                items={navLinks.map((link) => ({
                    label: link.label,
                    href: route(link.route),
                    icon: link.icon,
                    active: !!isActive(link.match),
                }))}
                user={user}
                initials={initials}
            />

            {header && (
                <div className="bg-plutz-surface border-b border-plutz-tan/10">
                    <div className="mx-auto max-w-[1200px] px-6 py-6">
                        {header}
                    </div>
                </div>
            )}

            <main>{children}</main>
        </div>
    );
}
