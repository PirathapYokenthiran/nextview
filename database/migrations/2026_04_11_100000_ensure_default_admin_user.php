<?php

use App\Models\User;
use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\Hash;

return new class extends Migration
{
    /**
     * Ensure the default admin account exists (dashboard login).
     * Email: admin@gmail.com  Password: 12345678
     */
    public function up(): void
    {
        User::updateOrCreate(
            ['email' => 'admin@gmail.com'],
            [
                'name' => 'Admin',
                'password' => Hash::make('12345678'),
                'is_admin' => true,
                'email_verified_at' => now(),
            ]
        );
    }

    public function down(): void
    {
        // Intentionally left empty: do not delete admin on rollback.
    }
};
