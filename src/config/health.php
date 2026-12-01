<?php

return [
    'checks' => [
        \App\Health\Checks\DatabaseCheck::class,
        \App\Health\Checks\CacheCheck::class,
    ],
];