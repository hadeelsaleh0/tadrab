<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Student extends Model
{
    /** @use HasFactory<\Database\Factories\StudentFactory> */
    use HasFactory;
    use SoftDeletes;
     protected $fillable = [
         'university_id_number',
        'user_id',
        'major',
        'faculty',
        'cv',
        'image',
    ];
      public function user()  {
        return $this->belongsTo(User::class);
    }
     public function evaluations()  {
        return $this->belongsTo(evaluation::class);
    }
     public function application()  {
        return $this->belongsTo(application::class);
    }
}
