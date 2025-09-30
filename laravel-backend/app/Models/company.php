<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class company extends Model
{
    /** @use HasFactory<\Database\Factories\CompanyFactory> */
    use HasFactory;
    use SoftDeletes;


     protected $fillable = [
        'field_of_work',
        'description',
        'image',
        'phone',
        'location',
        'commercial_registration_number',
        'user_id'
    ];		
    public function user(){
        return $this->belongsTo(User::class, 'user_id', 'id');
    }
    public function TrainingOpportunities(){
        return $this->hasMany(TrainingOpportunity::class, 'company_id', 'id');
    }
}
