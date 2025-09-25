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

     protected $fillable = [
        'opportunity_id',
        'student_id',
        'status',
        'applied_at',
    ];			
    
    public function evaluation(){
        return $this->hasMany(evaluation::class);
    }
    public function training_opportunity(){
        return $this->belongsTo(TrainingOpportunity::class,'opportunity_id');
    }
    public function student(){
        return $this->belongsTo(student::class, 'student_id');
    }
     public function TrainingReport(){
        return $this->belongsTo(TrainingReport::class, 'opportunity_id');
    }
}
