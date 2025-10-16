import { dashboard, login, register } from '@/routes';
import { type SharedData } from '@/types';
import { Head, Link, usePage } from '@inertiajs/react';

export default function Welcome() {
    const { auth } = usePage<SharedData>().props;

    return (
        <>
            <Head title="Welcome">
                <link rel="preconnect" href="https://fonts.bunny.net" />
                <link
                    href="https://fonts.bunny.net/css?family=instrument-sans:400,500,600"
                    rel="stylesheet"
                />
            </Head>
            <div className="flex min-h-screen flex-col items-center bg-[#FDFDFC] p-6 text-[#1b1b18] lg:justify-center lg:p-8 dark:bg-[#0a0a0a]">
                <header className="mb-6 w-full max-w-[335px] text-sm not-has-[nav]:hidden lg:max-w-4xl">
                    <nav className="flex items-center justify-end gap-4">
                        {auth.user ? (
                            <Link
                                href={dashboard()}
                                className="inline-block rounded-sm border border-[#19140035] px-5 py-1.5 text-sm leading-normal text-[#1b1b18] hover:border-[#1915014a] dark:border-[#3E3E3A] dark:text-[#EDEDEC] dark:hover:border-[#62605b]"
                            >
                                Dashboard
                            </Link>
                        ) : (
                            <>
                                <Link
                                    href={login()}
                                    className="inline-block rounded-sm border border-transparent px-5 py-1.5 text-sm leading-normal text-[#1b1b18] hover:border-[#19140035] dark:text-[#EDEDEC] dark:hover:border-[#3E3E3A]"
                                >
                                    Log in
                                </Link>
                                <Link
                                    href={register()}
                                    className="inline-block rounded-sm border border-[#19140035] px-5 py-1.5 text-sm leading-normal text-[#1b1b18] hover:border-[#1915014a] dark:border-[#3E3E3A] dark:text-[#EDEDEC] dark:hover:border-[#62605b]"
                                >
                                    Register
                                </Link>
                            </>
                        )}
                    </nav>
                </header>
                <main className="flex w-full max-w-[335px] flex-col items-center text-center lg:max-w-4xl">
                    <h1 className="mb-6 text-4xl leading-tight font-semibold lg:text-5xl text-white">
                        EduQuest
                    </h1>
                    <p className="mb-6 text-sm leading-relaxed lg:text-base text-white/90">
                        Selamat datang di EduQuest, platform terbaik Anda untuk
                        kuis interaktif dan petualangan belajar. Selami dunia
                        pengetahuan, tantang diri Anda dengan kuis yang menarik,
                        dan lacak kemajuan Anda saat memulai perjalanan
                        pendidikan yang seru. Baik Anda seorang pelajar,
                        pendidik, maupun pembelajar seumur hidup, EduQuest hadir
                        untuk menjadikan pembelajaran menyenangkan dan
                        bermanfaat. Bergabunglah dengan kami hari ini dan
                        mulailah pencarian pengetahuan Anda!
                    </p>
                    <Link
                        href={auth.user ? dashboard() : register()}
                        className="rounded-sm bg-[#191400] px-8 py-3 text-sm font-medium text-[#FDFDFC] hover:bg-[#191400cc] dark:bg-[#EDEDEC] dark:text-[#1b1b18] dark:hover:bg-[#EDEDECcc]"
                    >
                        {auth.user ? 'Go to Dashboard' : 'Get Started'}
                    </Link>
                </main>
                <div className="hidden h-14.5 lg:block"></div>
            </div>
        </>
    );
}
