<?php

namespace App\Jobs;

use App\Mail\SendCustomerAccountUpdateMail;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Foundation\Queue\Queueable;
use Illuminate\Support\Facades\Mail;

class SendCustomerAccountUpdatJob implements ShouldQueue
{
    use Queueable;

    /**
     * Create a new job instance.
     */
    protected $customer;
    public function __construct($customer)
    {
        $this->customer = $customer;
    }
    /**
     * Execute the job.
     */
    public function handle(): void
    {
        Mail::to($this->customer->email)->send(new SendCustomerAccountUpdateMail($this->customer));
    }
}
