<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Setting;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Str;
use Inertia\Inertia;
use Inertia\Response;

class AdminSettingController extends Controller
{
    private const GENERAL_KEYS = [
        'site_name',
        'site_email',
        'contact_phone',
        'footer_text',
        'site_logo',
    ];

    public function edit(): Response
    {
        $settings = Setting::where('group', 'general')
            ->pluck('value', 'key')
            ->toArray();

        return Inertia::render('Admin/Settings', [
            'settings' => $settings,
        ]);
    }

    public function update(Request $request): RedirectResponse
    {
        $request->validate([
            'site_name' => 'nullable|string|max:255',
            'site_email' => 'nullable|email',
            'contact_phone' => 'nullable|string|max:50',
            'footer_text' => 'nullable|string',
            'site_logo' => 'nullable|string|max:500',
        ]);

        foreach (self::GENERAL_KEYS as $key) {
            if ($key === 'site_logo' || ! $request->exists($key)) {
                continue;
            }

            Setting::updateOrCreate(
                ['key' => $key],
                ['value' => trim((string) ($request->input($key) ?? '')), 'group' => 'general']
            );
        }

        return redirect()
            ->route('admin.settings.edit')
            ->with('success', 'Settings updated.');
    }

    public function uploadLogo(Request $request): RedirectResponse
    {
        $request->validate([
            'image' => 'required|image|mimes:jpeg,png,jpg,gif,webp|max:5120',
        ]);

        $oldLogo = Setting::getByKey('site_logo', '');
        $path = $this->storeUploadedImage($request->file('image'));

        Setting::updateOrCreate(
            ['key' => 'site_logo'],
            ['value' => $path, 'group' => 'general']
        );

        if ($oldLogo && $oldLogo !== $path && $this->isLocalImagePath($oldLogo)) {
            $this->deleteLocalImage($oldLogo);
        }

        return redirect()
            ->route('admin.settings.edit')
            ->with('success', 'Logo uploaded.');
    }

    public function removeLogo(): RedirectResponse
    {
        $oldLogo = Setting::getByKey('site_logo', '');

        Setting::updateOrCreate(
            ['key' => 'site_logo'],
            ['value' => '', 'group' => 'general']
        );

        if ($oldLogo && $this->isLocalImagePath($oldLogo)) {
            $this->deleteLocalImage($oldLogo);
        }

        return redirect()
            ->route('admin.settings.edit')
            ->with('success', 'Logo removed.');
    }

    private function storeUploadedImage(UploadedFile $file): string
    {
        $base = Str::slug(pathinfo($file->getClientOriginalName(), PATHINFO_FILENAME));
        if ($base === '') {
            $base = 'logo';
        }

        $name = $base . '_' . time() . '.' . strtolower($file->getClientOriginalExtension());
        $dir = public_path('images');

        if (! is_dir($dir)) {
            mkdir($dir, 0755, true);
        }

        $file->move($dir, $name);

        return '/images/' . $name;
    }

    private function isLocalImagePath(string $path): bool
    {
        return (bool) preg_match('#^/images/[a-zA-Z0-9._\-]+$#', $path);
    }

    private function deleteLocalImage(string $path): void
    {
        if (! $this->isLocalImagePath($path)) {
            return;
        }

        $file = public_path(ltrim($path, '/'));

        if (is_file($file)) {
            @unlink($file);
        }
    }
}
