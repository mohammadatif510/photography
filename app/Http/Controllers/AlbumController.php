<?php

namespace App\Http\Controllers;

use App\Models\Album;
use Illuminate\Http\Request;

class AlbumController extends Controller
{
    
    public function index()
    {
        $albums = Album::all();
        return inertia('Album/Index', [
            'albums' => $albums,
        ]);
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'title' => 'required|string|max:255',
            'description' => 'nullable|string',
        ]);

        return redirect()->route('album')->with('success', 'Album created successfully.');
    }

    public function update(Request $request, $id)
    {
        $data = $request->validate([
            'title' => 'required|string|max:255',
            'description' => 'nullable|string',
        ]);

        return redirect()->route('album')->with('success', 'Album updated successfully.');
    }

    public function destroy($id)
    {
        return redirect()->route('album')->with('success', 'Album deleted successfully.');
    }
}
