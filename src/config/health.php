<?php

use App\Health\Checks\CacheCheck;
use App\Health\Checks\DatabaseCheck;

return [
    'checks' => [
        DatabaseCheck::class,
        CacheCheck::class,
    ],
];
