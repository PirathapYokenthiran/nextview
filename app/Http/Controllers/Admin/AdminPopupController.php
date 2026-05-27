<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Popup;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class AdminPopupController extends Controller
{
    public function index(Request $request): Response
    {
        $popups = Popup::orderBy('position')
            ->orderBy('created_at', 'desc')
            ->paginate(15)
            ->withQueryString();

        return Inertia::render('Admin/Popups/Index', [
            'popups' => $popups,
            'typeLabels' => Popup::typeLabels(),
        ]);
    }

    public function create(): Response
    {
        return Inertia::render('Admin/Popups/Edit', [
            'popup' => null,
            'typeLabels' => Popup::typeLabels(),
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'popup_type' => 'required|in:announcement,offer,news,notice',
            'title' => 'required|string|max:255',
            'message' => 'nullable|string',
            'button_link' => 'nullable|string|max:500',
            'button_text' => 'nullable|string|max:255',
            'image' => 'nullable|string|max:500',
            'position' => 'nullable|integer|min:0',
            'show_on_pages' => 'nullable|string|max:500',
            'start_date' => 'nullable|date',
            'end_date' => 'nullable|date|after_or_equal:start_date',
            'status' => 'boolean',
        ]);

        $validated['status'] = $request->boolean('status');
        $validated['position'] = (int) ($validated['position'] ?? 0);

        Popup::create($validated);

        return redirect()->route('admin.popups.index')->with('success', 'Popup created.');
    }

    public function edit(Popup $popup): Response
    {
        return Inertia::render('Admin/Popups/Edit', [
            'popup' => $popup,
            'typeLabels' => Popup::typeLabels(),
        ]);
    }

    public function update(Request $request, Popup $popup): RedirectResponse
    {
        $validated = $request->validate([
            'popup_type' => 'required|in:announcement,offer,news,notice',
            'title' => 'required|string|max:255',
            'message' => 'nullable|string',
            'button_link' => 'nullable|string|max:500',
            'button_text' => 'nullable|string|max:255',
            'image' => 'nullable|string|max:500',
            'position' => 'nullable|integer|min:0',
            'show_on_pages' => 'nullable|string|max:500',
            'start_date' => 'nullable|date',
            'end_date' => 'nullable|date|after_or_equal:start_date',
            'status' => 'boolean',
        ]);

        $validated['status'] = $request->boolean('status');
        $validated['position'] = (int) ($validated['position'] ?? 0);

        $popup->update($validated);

        return redirect()->route('admin.popups.index')->with('success', 'Popup updated.');
    }

    public function destroy(Popup $popup): RedirectResponse
    {
        $popup->delete();

        return redirect()->route('admin.popups.index')->with('success', 'Popup deleted.');
    }
}
