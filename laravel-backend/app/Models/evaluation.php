<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class evaluation extends Model
{
    /** @use HasFactory<\Database\Factories\EvaluationFactory> */
    use HasFactory;
    use SoftDeletes;

    protected $primaryKey = 'evaluation_id';

     protected $fillable = [
        'student_id',
        'opportunity_id',
        'application_id',
        'rating',
        'feedback',
        'evaluation_date',
        'certificate_path', 
    ];		
    
    public function student(){
        return $this->belongsTo(student::class);
    }
    public function application(){
        return $this->belongsTo(application::class, 'application_id', 'application_id');
    }
    public function training_opportunity(){
        return $this->belongsTo(TrainingOpportunity::class, 'opportunity_id', 'opportunity_id');
    }
}
