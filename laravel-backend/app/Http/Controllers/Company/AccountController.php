<?php

namespace App\Http\Controllers\Company;

use App\Http\Controllers\Controller;
use App\Models\Company;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Storage;

class AccountController extends Controller
{
    public function profile()
    {
        $user = Auth::user();
        $company = $user->company;

        if (!$company) {
            return response()->json(['error' => 'Company not found'], 404);
        }

        return response()->json([
            'id' => $company->company_id,
            'name' => $user->name,
            'email' => $user->email,
            'specialty' => $company->specialty ?? '',
            'description' => $company->description ?? '',
            'phone' => $company->phone ?? '',
            'location' => $company->location ?? '',
            'commercialNumber' => $company->commercial_registration_number ?? '',
            'img' => $company->image ? asset('storage/' . $company->image) : '', 
        ]);
    }

    public function updateProfile(Request $request)
    {
        $user = Auth::user();
        $company = $user->company;

        if (!$company) {
            return response()->json(['error' => 'Company not found'], 404);
        }

        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'specialty' => 'nullable|string|max:255',
            'description' => 'nullable|string',
            'phone' => 'nullable|string|max:20',
            'location' => 'nullable|string|max:255',
            'commercialNumber' => 'nullable|string|max:50',
            'img' => 'nullable|image|mimes:jpeg,png,jpg,gif|max:2048',
        ]);

        $user->update([
            'name' => $validated['name'],
        ]);

        $companyData = [
            'specialty' => $validated['specialty'] ?? $company->specialty,
            'description' => $validated['description'] ?? $company->description,
            'phone' => $validated['phone'] ?? $company->phone,
            'location' => $validated['location'] ?? $company->location,
            'commercial_registration_number' => $validated['commercialNumber'] ?? $company->commercial_registration_number,
        ];

        if ($request->hasFile('img')) {
            if ($company->image && Storage::disk('public')->exists($company->image)) {
                Storage::disk('public')->delete($company->image);
            }

            $imagePath = $request->file('img')->store('company_images', 'public');
            $companyData['image'] = $imagePath; 
        }

        $company->update($companyData);

        return response()->json([
            'success' => true,
            'message' => 'تم تحديث الملف الشخصي بنجاح',
            'data' => [
                'id' => $company->company_id,
                'name' => $user->name,
                'email' => $user->email,
                'specialty' => $company->specialty,
                'description' => $company->description,
                'phone' => $company->phone,
                'location' => $company->location,
                'commercialNumber' => $company->commercial_registration_number,
                'img' => $company->image ? asset('storage/' . $company->image) : '', 
            ]
        ]);
    }
}