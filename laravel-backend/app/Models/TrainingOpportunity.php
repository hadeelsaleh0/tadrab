<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class TrainingOpportunity extends Model
{
    /** @use HasFactory<\Database\Factories\TrainingOpportunityFactory> */
    use HasFactory;
    use SoftDeletes;

    protected $table = 'training_opportunities'; 
    protected $primaryKey = 'opportunity_id';
    protected $keyType = 'int';

    protected $fillable = [
        'company_id',
        'title',
        'description',
        'start_date',
        'end_date',
        'posted_date',
        'training_type',
        'max_trainees',
        'status',
    ];

    public function company()
    {
        return $this->belongsTo(Company::class, 'company_id', 'id'); 
    }
     function evaluation(){
        return $this->hasMany(evaluation::class);
    }
     function application(){
        return $this->hasMany(application::class);
    }
}
