<?php

namespace Pterodactyl\Http\Controllers;

use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Routing\Controller;
use Illuminate\Support\Facades\Auth;
use Pterodactyl\Support\AstraProtect;

class AstraControlController extends Controller
{
    private function themeStorageFile(): string
    {
        return storage_path('app/astra-theme.json');
    }

    private function publicConfigFile(): string
    {
        return public_path('themes/astra-theme/config.json');
    }

    private function readThemeConfig(): array
    {
        $base = [];
        $pub = $this->publicConfigFile();
        if (is_file($pub) && is_readable($pub)) {
            $d = json_decode((string) @file_get_contents($pub), true);
            if (is_array($d)) {
                $base = $d;
            }
        }

        $store = $this->themeStorageFile();
        if (is_file($store) && is_readable($store)) {
            $d2 = json_decode((string) @file_get_contents($store), true);
            if (is_array($d2)) {
                $base = array_merge($base, $d2);
            }
        }

        unset($base['allowUserCustomize']);
        return $base;
    }

    public function getThemeConfig(): JsonResponse
    {
        $cfg = $this->readThemeConfig();
        $user = Auth::user();
        $isAdmin = $user && (bool) ($user->root_admin ?? false);

        if (!$isAdmin) {
            unset($cfg['pinHash'], $cfg['requirePin']);
        }

        return response()->json([
            'ok' => true,
            'config' => $cfg,
        ]);
    }

    public function saveThemeConfig(Request $request): JsonResponse
    {
        $user = Auth::user();
        if (!$user || !(bool) ($user->root_admin ?? false)) {
            return response()->json(['error' => 'Akses ditolak: Hanya Admin yang dapat mengubah pengaturan tema.'], 403);
        }

        $incoming = $request->input('config');
        if (!is_array($incoming)) {
            return response()->json(['error' => 'Payload konfigurasi tema tidak valid.'], 422);
        }

        // Preserve server-side PIN settings and forbid non-admin customization
        $current = $this->readThemeConfig();
        unset($incoming['pinHash'], $incoming['requirePin'], $incoming['allowUserCustomize']);

        $allowedKeys = [
            'brandLeft', 'brandRight', 'brandSubtitle', 'announcement',
            'supportDiscord', 'supportWhatsapp', 'supportDocs',
            'chatEnabled', 'chatTitle', 'chatSubtitle', 'chatRules',
            'preset', 'primary', 'secondary', 'bg1', 'bg2', 'surfaceHex', 'inkHex', 'text', 'muted',
            'blur', 'opacity', 'radius', 'bgMode', 'bgUrl', 'bgOverlay',
            'retroIcons', 'cyberCharts', 'showQuickActions', 'showQuickSearch',
            'showPixelAvatar', 'showTopbar', 'showSidebar', 'serverGrid',
            'showClock', 'showPing', 'glass', 'manga', 'retro', 'bubbles',
            'protectContext', 'customCss',
        ];

        $merged = $current;
        foreach ($allowedKeys as $k) {
            if (array_key_exists($k, $incoming)) {
                $merged[$k] = $incoming[$k];
            }
        }
        unset($merged['allowUserCustomize']);

        $json = json_encode($merged, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES) . "\n";

        $store = $this->themeStorageFile();
        $dir = dirname($store);
        if (!is_dir($dir)) {
            @mkdir($dir, 0775, true);
        }
        @file_put_contents($store, $json, LOCK_EX);

        // Best-effort sync to public config.json (skipped cleanly if file is chattr +i)
        $pub = $this->publicConfigFile();
        if (is_writable($pub)) {
            @file_put_contents($pub, $json, LOCK_EX);
        }

        return response()->json([
            'ok' => true,
            'config' => $merged,
        ]);
    }

    public function getProtectConfig(): JsonResponse
    {
        $user = Auth::user();
        if (!$user || !(bool) ($user->root_admin ?? false)) {
            return response()->json(['error' => 'Akses ditolak: Hanya Admin yang dapat melihat pengaturan proteksi.'], 403);
        }

        $cfg = AstraProtect::config();
        $isOwner = AstraProtect::isOwner($user);
        $canEdit = $cfg['protect_owner_only'] ? $isOwner : true;

        return response()->json([
            'ok' => true,
            'protect' => $cfg,
            'is_owner' => $isOwner,
            'can_edit' => $canEdit,
        ]);
    }

    public function saveProtectConfig(Request $request): JsonResponse
    {
        $user = Auth::user();
        if (!$user || !(bool) ($user->root_admin ?? false)) {
            return response()->json(['error' => 'Akses ditolak: Hanya Admin yang dapat mengubah proteksi panel.'], 403);
        }

        $current = AstraProtect::config();
        $isOwner = AstraProtect::isOwner($user);
        if ($current['protect_owner_only'] && !$isOwner) {
            return response()->json(['error' => 'Akses ditolak: Pengaturan proteksi saat ini dikunci khusus Owner Panel.'], 403);
        }

        $payload = $request->input('protect');
        if (!is_array($payload)) {
            return response()->json(['error' => 'Payload proteksi tidak valid.'], 422);
        }

        // Only Owner can change owner_ids or protect_owner_only
        if (!$isOwner) {
            unset($payload['owner_ids'], $payload['protect_owner_only']);
        }

        $saved = AstraProtect::save($payload);

        return response()->json([
            'ok' => true,
            'protect' => $saved,
            'is_owner' => AstraProtect::isOwner($user),
            'can_edit' => $saved['protect_owner_only'] ? AstraProtect::isOwner($user) : true,
        ]);
    }
}
