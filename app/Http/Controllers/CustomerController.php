<?php

namespace App\Http\Controllers;

use App\Jobs\SendCustomerAccountOpeningJob;
use App\Jobs\SendCustomerAccountUpdatJob;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Inertia\Inertia;

class CustomerController extends Controller
{
    public function index()
    {
      
        $customers = auth()->user()->get();
        return Inertia::render('Customer/Index', [
            'customers' => $customers,
        ]);
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|email|max:255',
            'phone' => 'nullable|string|max:20',
        ]);

        $data['password'] = Hash::make('password');

        $customer = auth()->user()->create($data);
     
        SendCustomerAccountOpeningJob::dispatch($customer);

        return redirect()->route('customer')->with('success', 'Customer created successfully.');
    }

    public function update (Request $request, $id)
    {
        $data = $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|email|max:255',
            'phone' => 'nullable|string|max:20',
        ]);

        $customer = auth()->user()->findOrFail($id);
        $customer->update($data);

        SendCustomerAccountUpdatJob::dispatch($customer);

        return redirect()->route('customer')->with('success', 'Customer updated successfully.');
    }

    public function destroy($id)
    {
        $customer = auth()->user()->findOrFail($id);
        $customer->delete();

        return redirect()->route('customer')->with('success', 'Customer deleted successfully.');
    }
}
