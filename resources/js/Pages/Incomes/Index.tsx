import React, { useState } from 'react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, router } from '@inertiajs/react';
import PaginationLinks from '@/Components/PaginationLinks';
import { useTranslation } from '@/hooks/useTranslation';

interface Income {
    id: number;
    income_date: string;
    amount: number;
    currency: string;
    invoice_issued: boolean;
    contact_person: string;
    performance_type: {
        name: string;
    };
    inquiry?: {
        id: number;
        location_name: string;
    };
    distributions: any[];
}

interface PerformanceType {
    id: number;
    name: string;
}

interface Props {
    totals: { sum: number; count: number };
    incomes: {
        data: Income[];
        links: any[];
    };
    performanceTypes: PerformanceType[];
    filters: any;
}

export default function Index({ incomes, totals, performanceTypes, filters }: Props) {
    const { t } = useTranslation();
    const [dateFrom, setDateFrom] = useState(filters.date_from || '');
    const [dateTo, setDateTo] = useState(filters.date_to || '');
    const [performanceTypeId, setPerformanceTypeId] = useState(filters.performance_type_id || '');

    const handleFilter = () => {
        router.get(route('incomes.index'), 
            { date_from: dateFrom, date_to: dateTo, performance_type_id: performanceTypeId }, 
            { preserveState: true }
        );
    };

    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleDateString('sl-SI', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
        });
    };

    const getTotalIncome = () => {
        return Number(totals?.sum ?? 0).toFixed(2);
    };

    return (
        <AuthenticatedLayout className="bg-plutz-dark">
            <Head title={t('incomes.title')} />
            <div className="max-w-[1200px] mx-auto w-full p-6 pb-0">
                <div className="flex items-center justify-between mb-2">
                    <h2 className="text-2xl font-serif text-plutz-cream">{t('incomes.title')}</h2>
                    <Link href={route('incomes.create')} className="text-plutz-tan hover:text-plutz-tan-light text-sm font-medium">{t('incomes.new_income')}</Link>
                </div>
            </div>


            <div className="max-w-[1200px] mx-auto w-full p-6">
                    {/* Filters - hidden on mobile */}
                    <div className="mb-6 rounded-lg bg-plutz-surface p-4 shadow-sm hidden md:block">
                        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                            <div>
                                <label className="block text-sm font-medium text-stone-400">{t('incomes.from_date')}</label>
                                <input
                                    type="date"
                                    value={dateFrom}
                                    onChange={(e) => setDateFrom(e.target.value)}
                                    className="mt-1 block w-full rounded-md border-plutz-tan/20 shadow-sm focus:border-plutz-tan focus:ring-plutz-tan sm:text-sm"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-stone-400">{t('incomes.to_date')}</label>
                                <input
                                    type="date"
                                    value={dateTo}
                                    onChange={(e) => setDateTo(e.target.value)}
                                    className="mt-1 block w-full rounded-md border-plutz-tan/20 shadow-sm focus:border-plutz-tan focus:ring-plutz-tan sm:text-sm"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-stone-400">{t('incomes.performance_type')}</label>
                                <select
                                    value={performanceTypeId}
                                    onChange={(e) => setPerformanceTypeId(e.target.value)}
                                    className="mt-1 block w-full rounded-md border-plutz-tan/20 shadow-sm focus:border-plutz-tan focus:ring-plutz-tan sm:text-sm"
                                >
                                    <option value="">{t('incomes.all')}</option>
                                    {performanceTypes.map((type) => (
                                        <option key={type.id} value={type.id}>{type.name}</option>
                                    ))}
                                </select>
                            </div>
                        </div>
                        <div className="mt-4">
                            <button
                                onClick={handleFilter}
                                className="rounded-md bg-plutz-tan px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-plutz-tan/90"
                            >
                                {t('incomes.apply_filters')}
                            </button>
                        </div>
                    </div>

                    {/* Summary */}
                    {(totals?.count ?? 0) > 0 && (
                        <div className="mb-6 rounded-lg bg-plutz-surface p-4 shadow-sm">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm text-stone-400">{t('incomes.total_income')}</p>
                                    <p className="text-2xl font-bold text-green-400">{getTotalIncome()} EUR</p>
                                </div>
                                <div>
                                    <p className="text-sm text-stone-400">{t('incomes.count')}</p>
                                    <p className="text-2xl font-bold text-plutz-cream">{totals?.count ?? 0}</p>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Income List */}
                    {incomes.data.length === 0 ? (
                        <div className="rounded-lg bg-plutz-surface p-8 text-center shadow-sm">
                            <p className="text-stone-500">{t('incomes.no_incomes')}</p>
                        </div>
                    ) : (
                        <div className="overflow-x-auto rounded-lg bg-plutz-surface shadow-sm">
                            <table className="min-w-full divide-y divide-plutz-tan/10">
                                <thead className="bg-stone-900/50">
                                    <tr>
                                        <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-stone-500">{t('incomes.date')}</th>
                                        <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-stone-500 hidden md:table-cell">{t('incomes.contact_event')}</th>
                                        <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-stone-500">{t('incomes.type')}</th>
                                        <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-stone-500">{t('incomes.amount')}</th>
                                        <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-stone-500 hidden md:table-cell">{t('incomes.status')}</th>
                                        <th className="px-4 py-3 text-right text-xs font-medium uppercase tracking-wider text-stone-500 hidden md:table-cell">{t('common.actions')}</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-plutz-tan/10 bg-plutz-surface">
                                    {incomes.data.map((income) => (
                                        <tr key={income.id} className="hover:bg-stone-900/50 cursor-pointer" onClick={() => router.get(route('incomes.show', income.id))}>
                                            <td className="whitespace-nowrap px-4 py-3 text-sm text-plutz-cream">
                                                {formatDate(income.income_date)}
                                            </td>
                                            <td className="px-4 py-3 text-sm text-plutz-cream hidden md:table-cell">
                                                <div>
                                                    <p className="font-medium">{income.contact_person}</p>
                                                    {income.inquiry && (
                                                        <p className="text-xs text-stone-500">{income.inquiry.location_name}</p>
                                                    )}
                                                </div>
                                            </td>
                                            <td className="whitespace-nowrap px-4 py-3 text-sm text-stone-500">
                                                {income.performance_type.name}
                                            </td>
                                            <td className="whitespace-nowrap px-4 py-3 text-sm font-semibold text-green-400">
                                                {parseFloat(income.amount.toString()).toFixed(2)} {income.currency}
                                            </td>
                                            <td className="whitespace-nowrap px-4 py-3 text-sm hidden md:table-cell">
                                                <div className="flex gap-2">
                                                    {income.invoice_issued && (
                                                        <span className="inline-flex rounded-full bg-plutz-tan/20 px-2 py-1 text-xs text-plutz-tan">
                                                            {t('incomes.invoice')}
                                                        </span>
                                                    )}
                                                    {income.distributions.length > 0 && (
                                                        <span className="inline-flex rounded-full bg-green-500/100/10 px-2 py-1 text-xs text-green-400">
                                                            {t('incomes.distributed')}
                                                        </span>
                                                    )}
                                                </div>
                                            </td>
                                            <td className="whitespace-nowrap px-4 py-3 text-right text-sm hidden md:table-cell">
                                                <Link
                                                    href={route('incomes.show', income.id)}
                                                    className="text-plutz-tan hover:text-plutz-tan"
                                                >
                                                    {t('common.view')}
                                                </Link>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}

                    <PaginationLinks links={incomes.links} />
                </div>
        </AuthenticatedLayout>
    );
}
