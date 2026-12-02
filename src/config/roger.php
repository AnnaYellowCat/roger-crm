<?php

return [
    /*
     * Базовый хост для всех API. Заглушка.
     * Дальше все клиенты ходят на {roger.host}/api/...
     */
    'host' => rtrim(env('ROGER_HOST', env('APP_URL', 'http://localhost')), '/'),
];
