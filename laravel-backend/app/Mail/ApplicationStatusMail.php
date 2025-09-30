<?php

namespace App\Mail;

use Illuminate\Bus\Queueable;
use Illuminate\Mail\Mailable;
use Illuminate\Queue\SerializesModels;

class ApplicationStatusMail extends Mailable
{
    use Queueable, SerializesModels;

    public $studentName;
    public $messageText;

    /**
     * Create a new message instance.
     */
    public function __construct($studentName, $messageText)
    {
        $this->studentName = $studentName;
        $this->messageText = $messageText;
    }

    public function build()
    {
        return $this->subject('تحديث حالة طلب التدريب')
            ->from(config('mail.from.address'), 'تدرّب')
            ->view('emails.application_status')
            ->with([
                'studentName' => $this->studentName,
                'messageText' => $this->messageText,
            ]);
    }
}
