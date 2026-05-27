import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, usePage } from '@inertiajs/react';
import { getSiteName } from '@/utils/site';

export default function Dashboard() {
    const { auth, settings = {} } = usePage().props;
    const siteName = getSiteName(settings);
    const userName = auth?.user?.name ?? 'User';

    return (
        <AuthenticatedLayout
            header={
                <h2 className="text-xl font-semibold leading-tight text-gray-800">
                    Dashboard
                </h2>
            }
        >
            <Head title={`Dashboard - ${siteName}`} />

            <div className="py-10">
                <div className="mx-auto max-w-7xl sm:px-6 lg:px-8">
                    <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
                        <div className="border-b border-gray-100 bg-gradient-to-r from-vbox-dark via-vbox-maroon to-vbox-dark-red px-6 py-8 sm:px-8">
                            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-vbox-red">Welcome</p>
                            <h3 className="mt-2 text-2xl font-bold text-white sm:text-3xl">
                                Hello, {userName}
                            </h3>
                            <p className="mt-2 max-w-xl text-sm text-white/75">
                                You are signed in to {siteName}. Use the links below to continue.
                            </p>
                        </div>

                        <div className="grid gap-4 p-6 sm:grid-cols-2 lg:grid-cols-3 sm:p-8">
                            <Link
                                href="/"
                                className="rounded-xl border border-gray-200 bg-gray-50 p-5 transition hover:border-vbox-red/30 hover:shadow-md"
                            >
                                <p className="font-semibold text-vbox-dark">View website</p>
                                <p className="mt-1 text-sm text-gray-500">Go to the public homepage</p>
                            </Link>
                            <Link
                                href={route('profile.edit')}
                                className="rounded-xl border border-gray-200 bg-gray-50 p-5 transition hover:border-vbox-red/30 hover:shadow-md"
                            >
                                <p className="font-semibold text-vbox-dark">Your profile</p>
                                <p className="mt-1 text-sm text-gray-500">Update account details</p>
                            </Link>
                            <Link
                                href="/admin"
                                className="rounded-xl border border-gray-200 bg-gray-50 p-5 transition hover:border-vbox-red/30 hover:shadow-md"
                            >
                                <p className="font-semibold text-vbox-dark">Admin panel</p>
                                <p className="mt-1 text-sm text-gray-500">Manage site content</p>
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
