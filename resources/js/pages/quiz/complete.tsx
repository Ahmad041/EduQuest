import AppLayout from '@/layouts/app-layout';
import { dashboard } from '@/routes';
import { type BreadcrumbItem } from '@/types';
import { Head, router } from '@inertiajs/react';
import { Spinner } from '@/components/ui/spinner';

// Import komponen UI yang diperlukan
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { useState } from 'react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Quiz',
        href: dashboard().url,
    },
];
type Question = {
    questionText: string;
    answerOptions: {
        answerText: string;
        isCorrect: boolean;
    }[];
};

const quizQuestions: Question[] = [
    {
        questionText:
            'Manakah dari berikut ini yang merupakan library frontend JavaScript?',
        answerOptions: [
            { answerText: 'Laravel', isCorrect: false },
            { answerText: 'React', isCorrect: true },
            { answerText: 'Django', isCorrect: false },
            { answerText: 'Node.js', isCorrect: false },
        ],
    },
    {
        questionText: 'Utility-first CSS framework yang populer adalah...',
        answerOptions: [
            { answerText: 'Bootstrap', isCorrect: false },
            { answerText: 'Bulma', isCorrect: false },
            { answerText: 'Foundation', isCorrect: false },
            { answerText: 'Tailwind CSS', isCorrect: true },
        ],
    },
    {
        questionText: 'Perintah `git push` digunakan untuk?',
        answerOptions: [
            {
                answerText: 'Mengambil perubahan dari remote repository',
                isCorrect: false,
            },
            { answerText: 'Melihat status perubahan', isCorrect: false },
            {
                answerText: 'Mengirim commit ke remote repository',
                isCorrect: true,
            },
            { answerText: 'Membuat branch baru', isCorrect: false },
        ],
    },
    {
        questionText: 'Apa fungsi utama dari Laravel Eloquent?',
        answerOptions: [
            { answerText: 'Management Asset', isCorrect: false },
            { answerText: 'ORM (Object-Relational Mapping)', isCorrect: true },
            { answerText: 'Real-time Event Broadcasting', isCorrect: false },
            { answerText: 'Template Engine', isCorrect: false },
        ],
    },
    {
        questionText:
            'Perintah `php artisan make:model Post -m` akan membuat...',
        answerOptions: [
            { answerText: 'Model dan Controller', isCorrect: false },
            { answerText: 'Model dan Migration', isCorrect: true },
            { answerText: 'Model dan Middleware', isCorrect: false },
            { answerText: 'Model dan Seeder', isCorrect: false },
        ],
    },
    {
        questionText:
            'Di Laravel, method `belongsToMany` digunakan untuk relasi:',
        answerOptions: [
            { answerText: 'One to One', isCorrect: false },
            { answerText: 'One to Many', isCorrect: false },
            { answerText: 'Many to Many', isCorrect: true },
            { answerText: 'Polymorphic', isCorrect: false },
        ],
    },
    {
        questionText: 'Hook `useEffect` dalam React biasanya digunakan untuk:',
        answerOptions: [
            { answerText: 'Manajemen state lokal', isCorrect: false },
            { answerText: 'Menangani side effects', isCorrect: true },
            { answerText: 'Optimasi performa komponen', isCorrect: false },
            { answerText: 'Manipulasi DOM langsung', isCorrect: false },
        ],
    },
    {
        questionText:
            'Cara yang benar untuk update state object dalam React functional component adalah:',
        answerOptions: [
            { answerText: 'this.state.name = "value"', isCorrect: false },
            { answerText: 'setState({name: "value"})', isCorrect: false },
            {
                answerText: 'setUser(prev => ({...prev, name: "value"}))',
                isCorrect: true,
            },
            { answerText: 'useState({name: "value"})', isCorrect: false },
        ],
    },
    {
        questionText:
            'Dalam React, key prop diperlukan saat melakukan render list untuk:',
        answerOptions: [
            { answerText: 'Meningkatkan performa rendering', isCorrect: true },
            { answerText: 'Menampilkan nomor indeks', isCorrect: false },
            { answerText: 'Style conditional', isCorrect: false },
            { answerText: 'Event handling', isCorrect: false },
        ],
    },

    {
        questionText:
            'Metode HTTP mana yang umum digunakan untuk mengambil data dari Laravel API ke React?',
        answerOptions: [
            { answerText: 'POST', isCorrect: false },
            { answerText: 'PUT', isCorrect: false },
            { answerText: 'GET', isCorrect: true },
            { answerText: 'DELETE', isCorrect: false },
        ],
    },
    {
        questionText:
            'Untuk mengatasi CORS issue saat menghubungkan React frontend dengan Laravel backend, perlu menginstal:',
        answerOptions: [
            { answerText: 'laravel-cors package', isCorrect: false },
            { answerText: 'fruitcake/laravel-cors package', isCorrect: true },
            { answerText: 'react-cors middleware', isCorrect: false },
            { answerText: 'axios-cors plugin', isCorrect: false },
        ],
    },
];

const QuizGame = () => {
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [score, setScore] = useState(0);
    const [showScore, setShowScore] = useState(false);
    const [selectedAnswer, setSelectedAnswer] = useState<boolean | null>(null);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const handleAnswerClick = (isCorrect: boolean) => {
        setSelectedAnswer(isCorrect);
        let newScore = score;
        if (isCorrect) {
            setScore(score + 1);
             newScore = score + 1;
            setScore(newScore);
        }

        setTimeout(() => {
            const nextQuestionIndex = currentQuestionIndex + 1;
            if (nextQuestionIndex < quizQuestions.length) {
                setCurrentQuestionIndex(nextQuestionIndex);
                setSelectedAnswer(null);
            } else {
                // KUIS SELESAI! Kirim skor ke backend.
                setIsSubmitting(true); // Mulai loading
                router.post(
                    route('quiz.complete'),
                    { score: newScore }, // Kirim skor final
                    {
                        onSuccess: () => {
                            setShowScore(true); // Tampilkan skor setelah berhasil
                        },
                        onFinish: () => {
                            setIsSubmitting(false); // Selesai loading
                        }
                    }
                );
            }
        }, 1000);
    };

    const restartQuiz = () => {
        setCurrentQuestionIndex(0);
        setScore(0);
        setShowScore(false);
        setSelectedAnswer(null);
    };
    // Menghitung progress dalam persentase
    const progressValue =
        ((currentQuestionIndex + 1) / quizQuestions.length) * 100;
    return (
        <Card className="mx-auto w-full max-w-2xl">
            {/* ... CardHeader ... */}
            <CardContent>
                {showScore ? (
                    <div className="flex flex-col items-center gap-4">
                        <h2 className="text-xl font-semibold">
                            Kuis Selesai! Skor Anda: {score} dari{' '}
                            {quizQuestions.length}
                        </h2>
                        <p className='text-sm text-green-600'>Poin berhasil ditambahkan ke akun Anda!</p>
                        <Button onClick={restartQuiz}>Ulangi Kuis</Button>
                    </div>
                ) : isSubmitting ? (
        // Ganti blok 'isSubmitting' Anda dengan ini
        <div className="flex flex-col items-center justify-center gap-4 p-8">
            <Spinner size="lg" /> {/* Panggil komponen di sini */}
            <h2 className="text-xl font-semibold text-muted-foreground">
                Menyimpan skormu...
            </h2>
        </div>
    ) : (
                    // ... (JSX untuk menampilkan pertanyaan, tidak ada perubahan di sini)
                )
                }
            </CardContent>
        </Card>
    );
};

// Komponen Dashboard utama Anda
export default function Dashboard() {
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Quiz Game" />
            <div className="flex h-full flex-1 flex-col items-center justify-center gap-4 p-4">
                {/* Panggil komponen kuis di sini */}
                <QuizGame />
            </div>
        </AppLayout>
    );
}
