<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('tasks', function (Blueprint $table) {
            $table->id();
            $table->foreignId('course_id')->constrained()->onDelete('cascade'); // Relasi ke tabel courses
            $table->string('name');
            $table->text('description')->nullable();
            $table->string('task_type'); // Cth: 'QUIZ', 'READING', 'ASSIGNMENT'
            $table->integer('sequence'); // Urutan untuk pembelajaran bertahap
            $table->integer('exp_reward')->default(0); // Tambahkan reward EXP di sini!
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('tasks');
    }
};