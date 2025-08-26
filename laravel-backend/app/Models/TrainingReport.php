<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class TrainingReport extends Model
{
    /** @use HasFactory<\Database\Factories\TrainingReportFactory> */
    use HasFactory;
    use SoftDeletes;

     protected $fillable = [
        'application_id',
        'student_report',
        'company_letter	',
        'university_status',
        'last_updated',
    ];
    	function TrainingOpportunity(){
        return $this->belongsTo(TrainingOpportunity::class,'opportunity_id');
    }	
}
