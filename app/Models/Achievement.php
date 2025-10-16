<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use App\Models\User;

class Achievement extends Model
{
    // Nama tabel akan otomatis terdeteksi sebagai 'achievements'
    protected $guarded = ['id'];

    // Relasi Many-to-Many ke User
    public function users()
    {

        // Gunakan method Many-to-Many di sini
        return $this->belongsToMany(User::class)->withTimestamps();
    }
}
