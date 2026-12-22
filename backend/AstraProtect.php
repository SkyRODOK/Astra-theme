<?php

namespace Pterodactyl\Support;

use Illuminate\Support\Facades\Auth;

class AstraProtect
{
    private static ?array $cache = null;

    public static function storageFile(): string
    {
        return storage_path('app/astra-protect.json');
    }

    public static function defaultModules(): array
    {
        return [
            // A. Menu & Sistem Admin
            'admin_settings' => true,
            'admin_mail' => true,
            'admin_advanced' => true,
            'admin_locations' => true,
            'admin_nodes' => true,
            'admin_nests_eggs' => true,
            'admin_mounts' => true,
            'admin_databases' => true,
            'admin_sidebar_hide' => true,

            // B. User & API Keys
            'admin_users' => true,
            'admin_api_isolation' => true,
            'client_api_limit' => true,
            'client_two_factor' => true,

            // C. Server Admin (Anti-Rusuh)
            'server_list_isolation' => true,
            'server_delete' => true,
            'server_reinstall' => true,
            'server_suspend' => true,
            'server_details_build_startup' => true,
            'server_transfer' => true,
            'server_databases' => true,

            // D. Client Server & File Manager
            'client_server_view' => true,
            'client_files' => true,
        ];
    }

    public static function defaultConfig(): array
    {
        return [
            'master_enabled' => true,
            'protect_owner_only' => true,
            'owner_ids' => [1],
            'modules' => self::defaultModules(),
        ];
    }

    public static function clearCache(): void
    {
        self::$cache = null;
    }

    public static function config(): array
    {
        if (self::$cache !== null) {
            return self::$cache;
        }

        $defaults = self::defaultConfig();
        $path = self::storageFile();
        $loaded = [];

        if (is_file($path) && is_readable($path)) {
            $raw = @file_get_contents($path);
            $decoded = is_string($raw) ? json_decode($raw, true) : null;
            if (is_array($decoded)) {
                $loaded = $decoded;
            }
        }

        $ownerIds = $loaded['owner_ids'] ?? $defaults['owner_ids'];
        if (!is_array($ownerIds)) {
            $ownerIds = [1];
        }
        $cleanOwners = [];
        foreach ($ownerIds as $oid) {
            $intId = (int) $oid;
            if ($intId > 0) {
                $cleanOwners[] = $intId;
            }
        }
        if (empty($cleanOwners)) {
            $cleanOwners = [1];
        }
        $cleanOwners = array_values(array_unique($cleanOwners));

        $modules = $defaults['modules'];
        if (isset($loaded['modules']) && is_array($loaded['modules'])) {
            foreach ($modules as $key => $defVal) {
                if (array_key_exists($key, $loaded['modules'])) {
                    $modules[$key] = (bool) $loaded['modules'][$key];
                }
            }
        }

        self::$cache = [
            'master_enabled' => array_key_exists('master_enabled', $loaded) ? (bool) $loaded['master_enabled'] : true,
            'protect_owner_only' => array_key_exists('protect_owner_only', $loaded) ? (bool) $loaded['protect_owner_only'] : true,
            'owner_ids' => $cleanOwners,
            'modules' => $modules,
        ];

        return self::$cache;
    }

    public static function save(array $input): array
    {
        $current = self::config();
        $defaults = self::defaultModules();

        $master = array_key_exists('master_enabled', $input)
            ? (bool) $input['master_enabled']
            : $current['master_enabled'];

        $ownerOnly = array_key_exists('protect_owner_only', $input)
            ? (bool) $input['protect_owner_only']
            : $current['protect_owner_only'];

        $ownerIds = $current['owner_ids'];
        if (array_key_exists('owner_ids', $input)) {
            $rawOwners = is_array($input['owner_ids'])
                ? $input['owner_ids']
                : preg_split('/[\s,;]+/', (string) $input['owner_ids'], -1, PREG_SPLIT_NO_EMPTY);
            $parsed = [];
            foreach ($rawOwners as $oid) {
                $v = (int) trim((string) $oid);
                if ($v > 0) {
                    $parsed[] = $v;
                }
            }
            if (!empty($parsed)) {
                $ownerIds = array_values(array_unique($parsed));
            }
        }

        $modules = $current['modules'];
        if (isset($input['modules']) && is_array($input['modules'])) {
            foreach ($defaults as $key => $defVal) {
                if (array_key_exists($key, $input['modules'])) {
                    $modules[$key] = (bool) $input['modules'][$key];
                }
            }
        }

        $next = [
            'master_enabled' => $master,
            'protect_owner_only' => $ownerOnly,
            'owner_ids' => $ownerIds,
            'modules' => $modules,
        ];

        $path = self::storageFile();
        $dir = dirname($path);
        if (!is_dir($dir)) {
            @mkdir($dir, 0775, true);
        }

        $fp = @fopen($path, 'c+');
        if ($fp !== false) {
            try {
                if (flock($fp, LOCK_EX)) {
                    rewind($fp);
                    ftruncate($fp, 0);
                    fwrite($fp, json_encode($next, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES) . "\n");
                    fflush($fp);
                    flock($fp, LOCK_UN);
                }
            } finally {
                fclose($fp);
            }
        }

        self::$cache = $next;
        return $next;
    }

    public static function isOwner($user = null): bool
    {
        if ($user === null) {
            $user = Auth::user();
        }
        if (!$user || !isset($user->id)) {
            return false;
        }
        $cfg = self::config();
        return in_array((int) $user->id, $cfg['owner_ids'], true);
    }

    public static function enabled(string $module): bool
    {
        $cfg = self::config();
        if (!$cfg['master_enabled']) {
            return false;
        }
        return (bool) ($cfg['modules'][$module] ?? false);
    }

    public static function shouldBlock(string $module, $user = null): bool
    {
        if (!self::enabled($module)) {
            return false;
        }
        if ($user === null) {
            $user = Auth::user();
        }
        if (!$user) {
            return true;
        }
        return !self::isOwner($user);
    }

    public static function canSeeAdminMenu($user, string $module): bool
    {
        if (!$user) {
            return false;
        }
        if (self::isOwner($user)) {
            return true;
        }
        if (!self::enabled('admin_sidebar_hide')) {
            return true;
        }
        if ($module === 'admin_api_isolation') {
            return (bool) ($user->root_admin ?? false);
        }
        return !self::enabled($module);
    }
}
