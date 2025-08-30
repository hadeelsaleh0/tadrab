<?php

return [

   

    // CORS يتحكم إذا كان موقع أو تطبيق ويب (مثل React) يقدر يرسل طلبات HTTP إلى السيرفر (Laravel) من دومين أو بورت مختلف.

    // باختصار: هذا الملف يسمح لتطبيق React أو أي واجهة خارجية بالتواصل مع Laravel بدون مشاكل CORS.
    'paths' => ['api/*'],

    'allowed_methods' => ['*'],

    'allowed_origins' => ['http://localhost:3000'], 
    'allowed_origins_patterns' => [],
    'allowed_headers' => ['*'],
    'exposed_headers' => [],
    'max_age' => 0,
    'supports_credentials' => false,

];
