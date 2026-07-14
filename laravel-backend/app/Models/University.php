<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class University extends Model
{
    /** @use HasFactory<\Database\Factories\UniversityFactory> */
    use HasFactory;
    use SoftDeletes;

    protected $fillable = [
        'name',
        ' user_id',
        'image_url',

    ];

    public function user()  {
        return $this->belongsTo(User::class);

    }
   
}
