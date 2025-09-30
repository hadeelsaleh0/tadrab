<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Application extends Model
{
    /** @use HasFactory<\Database\Factories\ApplicationFactory> */
    use HasFactory;
    use SoftDeletes;

    protected $primaryKey = 'application_id'; 

    protected $fillable = [
        'opportunity_id',
        'student_id',
        'status',
        'applied_at',
    ];			
    
    public function evaluation(){
        return $this->hasOne(\App\Models\evaluation::class, 'application_id', 'application_id');
    }
    public function training_opportunity()
    {
        return $this->belongsTo(\App\Models\TrainingOpportunity::class, 'opportunity_id', 'opportunity_id');
    }

    public function student()
    {
        return $this->belongsTo(\App\Models\Student::class, 'student_id');
    }
     public function TrainingReport(){
        return $this->belongsTo(TrainingReport::class, 'opportunity_id');
    }
}
