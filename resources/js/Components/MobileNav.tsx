import NavIcon, { NavIconName } from '@/Components/NavIcons';
import { useTranslation } from '@/hooks/useTranslation';
import { Dialog, DialogPanel, Transition, TransitionChild } from '@headlessui/react';
import { Link, router } from '@inertiajs/react';
import { useEffect } from 'react';

export interface MobileNavItem {
    label: string;
    href: string;
    icon: NavIconName;
    active: boolean;
}

/**
 * Full-screen navigation for phones and tablets (below the `lg` breakpoint).
 * Slides in from the right over the page. The Dialog gives us the focus trap,
 * Escape to close and the body scroll lock.
 */
export default function MobileNav({
    open,
    onClose,
    items,
    user,
    initials,
}: {
    open: boolean;
    onClose: () => void;
    items: MobileNavItem[];
    user: { name: string; email: string };
    initials: string;
}) {
    const { t } = useTranslation();

    // Close when Inertia starts a visit (link tap, back button) and when the
    // window grows to the desktop layout, where this menu does not exist.
    useEffect(() => {
        if (!open) return;

        const removeStart = router.on('start', onClose);
        const removeNavigate = router.on('navigate', onClose);

        const desktop = window.matchMedia('(min-width: 1024px)');
        const onDesktop = (e: MediaQueryListEvent) => e.matches && onClose();
        desktop.addEventListener('change', onDesktop);

        return () => {
            removeStart();
            removeNavigate();
            desktop.removeEventListener('change', onDesktop);
        };
    }, [open, onClose]);

    return (
        <Transition show={open}>
            <Dialog as="div" className="relative z-[60] lg:hidden" onClose={onClose}>
                <TransitionChild
                    enter="transform transition duration-300 ease-out motion-reduce:transition-none"
                    enterFrom="translate-x-full"
                    enterTo="translate-x-0"
                    leave="transform transition duration-200 ease-in motion-reduce:transition-none"
                    leaveFrom="translate-x-0"
                    leaveTo="translate-x-full"
                >
                    <DialogPanel
                        id="mobile-nav"
                        aria-label={t('nav.menu')}
                        className="fixed inset-0 overflow-y-auto overscroll-contain bg-plutz-dark"
                        style={{
                            backgroundImage:
                                'radial-gradient(120% 60% at 100% 0%, rgba(164,137,112,0.16), rgba(164,137,112,0) 60%)',
                        }}
                    >
                        <div
                            className="flex min-h-full flex-col"
                            style={{
                                paddingTop: 'env(safe-area-inset-top)',
                                paddingBottom: 'env(safe-area-inset-bottom)',
                                paddingLeft: 'env(safe-area-inset-left)',
                                paddingRight: 'env(safe-area-inset-right)',
                            }}
                        >
                            {/* Top bar: same height and paddings as the page header, so the X lands where the hamburger was */}
                            <div className="flex items-center justify-between border-b border-plutz-tan/20 px-6 py-4">
                                <Link href={route('dashboard')} onClick={onClose}>
                                    <img src="/images/logo-plutz-25.svg" alt="Plutz Logo" className="h-9 w-auto" />
                                </Link>
                                <button
                                    type="button"
                                    onClick={onClose}
                                    aria-label={t('nav.close_menu')}
                                    className="-mr-2 -my-1 flex h-12 w-12 items-center justify-center rounded-full text-stone-300 transition-colors hover:text-plutz-tan focus:outline-none focus-visible:ring-2 focus-visible:ring-plutz-tan active:bg-plutz-tan/10"
                                >
                                    <NavIcon name="close" className="h-6 w-6" strokeWidth={2} />
                                </button>
                            </div>

                            <nav aria-label={t('nav.menu')} className="px-4 pb-6 pt-5">
                                <p className="px-3 pb-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-stone-500">
                                    {t('nav.menu')}
                                </p>
                                <ul className="space-y-1.5">
                                    {items.map((item) => (
                                        <li key={item.href}>
                                            <Link
                                                href={item.href}
                                                onClick={onClose}
                                                aria-current={item.active ? 'page' : undefined}
                                                className={`group flex min-h-[56px] items-center gap-4 rounded-2xl px-3 py-2 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-plutz-tan ${
                                                    item.active
                                                        ? 'bg-plutz-tan/[0.14] ring-1 ring-inset ring-plutz-tan/30'
                                                        : 'active:bg-white/5'
                                                }`}
                                            >
                                                <span
                                                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-colors ${
                                                        item.active
                                                            ? 'bg-plutz-tan text-plutz-dark'
                                                            : 'bg-plutz-surface text-plutz-tan ring-1 ring-inset ring-plutz-tan/15'
                                                    }`}
                                                >
                                                    <NavIcon name={item.icon} className="h-[22px] w-[22px]" />
                                                </span>
                                                <span
                                                    className={`min-w-0 flex-1 truncate text-[17px] leading-6 ${
                                                        item.active
                                                            ? 'font-semibold text-plutz-tan-light'
                                                            : 'font-medium text-plutz-cream'
                                                    }`}
                                                >
                                                    {item.label}
                                                </span>
                                                {item.active ? (
                                                    <span className="mr-1.5 h-2 w-2 shrink-0 rounded-full bg-plutz-tan" />
                                                ) : (
                                                    <NavIcon name="chevron" className="h-5 w-5 shrink-0 text-stone-600" />
                                                )}
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            </nav>

                            {/* User block, pinned to the bottom when there is room */}
                            <div className="mt-auto px-4 pb-5">
                                <div className="rounded-2xl border border-plutz-tan/15 bg-plutz-surface p-3">
                                    <div className="flex items-center gap-3 px-1 pb-3">
                                        <div className="flex size-11 shrink-0 items-center justify-center rounded-full border-2 border-plutz-tan bg-plutz-dark">
                                            <span className="text-sm font-semibold text-plutz-tan">{initials}</span>
                                        </div>
                                        <div className="min-w-0">
                                            <p className="truncate font-serif text-lg leading-6 text-plutz-cream">{user.name}</p>
                                            <p className="truncate text-sm text-stone-400">{user.email}</p>
                                        </div>
                                    </div>
                                    <div className="grid grid-cols-2 gap-2">
                                        <Link
                                            href={route('profile.edit')}
                                            onClick={onClose}
                                            aria-current={route().current('profile.*') ? 'page' : undefined}
                                            className={`flex min-h-[48px] items-center justify-center gap-2 rounded-xl px-3 text-base font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-plutz-tan ${
                                                route().current('profile.*')
                                                    ? 'bg-plutz-tan/[0.14] text-plutz-tan-light ring-1 ring-inset ring-plutz-tan/30'
                                                    : 'bg-white/5 text-plutz-cream active:bg-white/10'
                                            }`}
                                        >
                                            <NavIcon name="profile" className="h-5 w-5 text-plutz-tan" />
                                            {t('nav.profile')}
                                        </Link>
                                        <Link
                                            href={route('logout')}
                                            method="post"
                                            as="button"
                                            className="flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-white/5 px-3 text-base font-medium text-plutz-cream transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-plutz-tan active:bg-white/10"
                                        >
                                            <NavIcon name="logout" className="h-5 w-5 text-plutz-tan" />
                                            {t('nav.logout')}
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </DialogPanel>
                </TransitionChild>
            </Dialog>
        </Transition>
    );
}
