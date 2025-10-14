<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class TrainingReport extends Model
{
    use HasFactory, SoftDeletes;

    protected $fillable = [
        'application_id',
        'student_report',
        'company_letter',
        'university_status',
        'last_updated',
    ];

    protected $dates = [
        'last_updated',
        'deleted_at'
    ];

    // العلاقات
    public function application()
    {
        return $this->belongsTo(Application::class, 'application_id');
    }

    public function trainingOpportunity()
    {
        return $this->belongsTo(TrainingOpportunity::class, 'opportunity_id');
    }
}
