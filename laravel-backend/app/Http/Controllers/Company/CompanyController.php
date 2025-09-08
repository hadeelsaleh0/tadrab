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
            'name' => 'required|String|max:255',
            'email' => 'required|email|unique:users,email',
            'password' => 'required',
            'companyId' => 'required|numeric',
            'image' => 'required|image|mimes:jpeg,png,jpg,gif',
            'description' => 'required|string|max:500',
            'businessField'=>'required|string|max:100' ,
            'address'=>'required|string|max:150',
            'phone' => 'required|numeric',
        ]);

        $user = User::create([
            'name' => $request->name,
            'email' => $request->email,
            'password' => Hash::make($request->password),
            'role' => 'company',
        ]);

         $imagePath = $request->file('image')->store('companies', 'public');

        $company = company::create([
            'field_of_work' => $request->businessField,
            'description' => $request->description,
            'image' => $request->image,
            'location' =>  $request->address,
            'phone' => $request->phone,
            'commercial_registration_number' =>     $request->companyId,
            'user_id' => $user->id,
        ]);

        return response()->json([
            'status' => 'success',
            'message' => 'تم إنشا  حساب الشركة بنجاح',
            'data' => $company,
        ]);
    }
}
