<?php

namespace App\Jobs;

use App\Mail\SendCustomerAccountOpeningMail;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Foundation\Queue\Queueable;
use Illuminate\Support\Facades\Mail;

class SendCustomerAccountOpeningJob implements ShouldQueue
{
    use Queueable;

    /**
     * Create a new job instance.
     */
    public $customer;
    public function __construct($customer)
    {
        $this->customer = $customer;
    }

    /**
     * Execute the job.
     */
    public function handle(): void
    {
        Mail::to($this->customer->email)->send(new SendCustomerAccountOpeningMail($this->customer));
    }
}
