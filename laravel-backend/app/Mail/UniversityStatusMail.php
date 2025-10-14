<?php
// filepath: n:\Graduation\Tadrab\laravel-backend\app\Mail\UniversityStatusMail.php

namespace App\Mail;

use Illuminate\Bus\Queueable;
use Illuminate\Mail\Mailable;
use Illuminate\Queue\SerializesModels;

class UniversityStatusMail extends Mailable
{
    use Queueable, SerializesModels;

    public $studentName;
    public $messageText;
    public $universityStatus;

    /**
     * Create a new message instance.
     */
    public function __construct($studentName, $messageText, $universityStatus)
    {
        $this->studentName = $studentName;
        $this->messageText = $messageText;
        $this->universityStatus = $universityStatus;
    }

    public function build()
    {
        return $this->subject('تحديث حالة طلب التدريب من الجامعة')
            ->from(config('mail.from.address'), 'تدرّب')
            ->view('emails.university_status')
            ->with([
                'studentName' => $this->studentName,
                'messageText' => $this->messageText,
                'universityStatus' => $this->universityStatus,
            ]);
    }
}