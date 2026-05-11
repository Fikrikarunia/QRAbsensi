<?php

namespace Database\Seeders;

use App\Models\User;
// use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // User::factory(10)->create();

        User::factory()->create([
            'name' => 'Admin Dosen',
            'email' => 'admin@qr-attend.com',
            'password' => Hash::make('password'),
            'role' => 'admin',
        ]);

        User::factory()->create([
            'name' => 'Siswa Test',
            'email' => 'mahasiswa@qr-attend.com',
            'password' => Hash::make('password'),
            'role' => 'mahasiswa',
            'npm' => '2350081130',
        ]);
    }
}
