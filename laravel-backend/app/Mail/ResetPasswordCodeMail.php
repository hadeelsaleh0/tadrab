<?php

namespace App\Mail;

use Illuminate\Bus\Queueable;
use Illuminate\Mail\Mailable;
use Illuminate\Queue\SerializesModels;

class ResetPasswordCodeMail extends Mailable
{
    use Queueable, SerializesModels;

    public $code;

    /**
     * Create a new message instance.
     */
    public function __construct($code)
    {
        $this->code = $code;
    }

    public function build()
    {
        return $this->subject('رمز التحقق لإعادة تعيين كلمة المرور')
            ->from(config('mail.from.address'), 'تدرّب')
            ->view('emails.reset-password-code-custom')
            ->with(['code' => $this->code]);
    }
}
