<?php

namespace App\Http\Controllers\Company;

use App\Http\Controllers\Controller;
use App\Models\company;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;

class CompanyController extends Controller
{
    function registration(Request $request) {

        $request->validate([
            'name'          => 'required|string|max:255',
            'email'         => 'required|email|unique:users,email',
            'password'      => 'required|string|min:9',
            'companyId'     => 'nullable|numeric',
            'businessField' => 'required|string|max:100',
            'address'       => 'required|string|max:150',
        ],[
            'password.min' => 'كلمة المرور يجب أن تكون 9 أحرف أو أكثر',
        ]);

        $user = User::create([
            'name'     => $request->name,
            'email'    => $request->email,
            'password' => Hash::make($request->password),
        ]);
        
        $user->role = 'company';
        $user->save();

        $company = company::create([
            'field_of_work'                  => $request->businessField,
            'description'                    => null,
            'image'                          => null, 
            'location'                       => $request->address,
            'phone'                          => null,
            'commercial_registration_number' => $request->companyId ?: null,
            'user_id'                        => $user->id,
        ]);

        return response()->json([
            'status'  => 'success',
            'message' => 'تم إنشاء  حساب الشركة بنجاح',
            'data'    => $company,
        ]);
    }

    public function info(Request $request)
    {
        $user = $request->user();
        return response()->json(['name' => $user->name]);
    }
}
