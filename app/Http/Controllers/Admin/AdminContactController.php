<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\ContactMessage;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class AdminContactController extends Controller
{
    public function index(Request $request): Response
    {
        $messages = ContactMessage::latest()
            ->paginate(15)
            ->withQueryString();

        return Inertia::render('Admin/Contacts/Index', [
            'messages' => $messages,
            'unreadCount' => ContactMessage::query()->where('is_read', false)->count(),
        ]);
    }

    public function show(ContactMessage $contact): Response
    {
        $contact->update(['is_read' => true]);

        return Inertia::render('Admin/Contacts/Show', [
            'message' => $contact,
        ]);
    }

    public function markRead(ContactMessage $contact): RedirectResponse
    {
        $contact->update(['is_read' => true]);

        return back()->with('success', 'Marked as read.');
    }

    public function destroy(ContactMessage $contact): RedirectResponse
    {
        $contact->delete();

        return redirect()
            ->route('admin.contacts.index')
            ->with('success', 'Message deleted successfully.');
    }
}
