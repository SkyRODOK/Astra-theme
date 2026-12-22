<?php

namespace Pterodactyl\Http\Controllers;

use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Routing\Controller;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\DB;

class AstraChatController extends Controller
{
    private const MAX_MESSAGES = 150;
    private const MAX_LENGTH = 500;
    private const PRESENCE_TTL = 45;

    private function chatFile(): string
    {
        return storage_path('app/astra-chat.json');
    }

    private function presenceFile(): string
    {
        return storage_path('app/astra-chat-presence.json');
    }

    private function typingFile(): string
    {
        return storage_path('app/astra-chat-typing.json');
    }

    private function readActiveTypers(int $excludeUserId): array
    {
        $now = time();
        return $this->withLockedJson($this->typingFile(), [], function (array $map) use ($now, $excludeUserId) {
            $changed = false;
            foreach ($map as $uid => $entry) {
                if (!is_array($entry) || (($now - (int) ($entry['ts'] ?? 0)) > 5)) {
                    unset($map[$uid]);
                    $changed = true;
                }
            }
            $names = [];
            foreach ($map as $uid => $entry) {
                if ((int) $uid !== $excludeUserId && !empty($entry['username'])) {
                    $names[] = (string) $entry['username'];
                }
            }
            if ($changed) {
                return ['__save' => $map, '__return' => array_values($names)];
            }
            return array_values($names);
        });
    }

    public function typing(): JsonResponse
    {
        $user = Auth::user();
        if (!$user) {
            return response()->json(['error' => 'Unauthorized'], 401);
        }

        $now = time();
        $this->withLockedJson($this->typingFile(), [], function (array $map) use ($user, $now) {
            foreach ($map as $uid => $entry) {
                if (!is_array($entry) || (($now - (int) ($entry['ts'] ?? 0)) > 5)) {
                    unset($map[$uid]);
                }
            }
            $map[(string) $user->id] = [
                'username' => (string) ($user->username ?? 'user'),
                'ts' => $now,
            ];
            return ['__save' => $map, '__return' => true];
        });

        return response()->json(['ok' => true]);
    }

    private function defaultState(): array
    {
        return [
            'locked' => false,
            'slowmode' => 2,
            'messages' => [],
        ];
    }

    private function withLockedJson(string $path, array $default, callable $callback)
    {
        $dir = dirname($path);
        if (!is_dir($dir)) {
            @mkdir($dir, 0775, true);
        }

        $fp = @fopen($path, 'c+');
        if ($fp === false) {
            throw new \RuntimeException('Tidak dapat membuka file storage chat.');
        }

        try {
            if (!flock($fp, LOCK_EX)) {
                throw new \RuntimeException('Gagal mengunci file storage chat.');
            }

            rewind($fp);
            $raw = stream_get_contents($fp);
            $data = is_string($raw) && trim($raw) !== '' ? json_decode($raw, true) : null;
            if (!is_array($data)) {
                $data = $default;
            }

            $result = $callback($data);

            if (is_array($result) && array_key_exists('__save', $result)) {
                $toSave = $result['__save'];
                rewind($fp);
                ftruncate($fp, 0);
                fwrite($fp, json_encode($toSave, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES));
                fflush($fp);
                return $result['__return'] ?? null;
            }

            return $result;
        } finally {
            flock($fp, LOCK_UN);
            fclose($fp);
        }
    }

    private function touchPresence($user, bool $activeInChat = true): array
    {
        $now = time();
        $displayName = trim((string) (($user->name_first ?? '') . ' ' . ($user->name_last ?? '')));
        if ($displayName === '') {
            $displayName = (string) ($user->username ?? 'User');
        }

        return $this->withLockedJson($this->presenceFile(), [], function (array $presence) use ($user, $displayName, $now, $activeInChat) {
            foreach ($presence as $uid => $entry) {
                if (!is_array($entry) || (($now - (int) ($entry['ts'] ?? 0)) > self::PRESENCE_TTL)) {
                    unset($presence[$uid]);
                }
            }

            if ($activeInChat) {
                $presence[(string) $user->id] = [
                    'id' => (int) $user->id,
                    'username' => (string) ($user->username ?? 'user'),
                    'name' => $displayName,
                    'admin' => (bool) ($user->root_admin ?? false),
                    'ts' => $now,
                ];
            }

            $list = array_values($presence);
            usort($list, function ($a, $b) {
                if (($a['admin'] ?? false) !== ($b['admin'] ?? false)) {
                    return ($b['admin'] ?? false) <=> ($a['admin'] ?? false);
                }
                return strcasecmp((string) ($a['username'] ?? ''), (string) ($b['username'] ?? ''));
            });

            return [
                '__save' => $presence,
                '__return' => $list,
            ];
        });
    }

    public function stats(): JsonResponse
    {
        $user = Auth::user();
        if (!$user) {
            return response()->json(['error' => 'Unauthorized'], 401);
        }

        $online = $this->touchPresence($user, true);

        $panelStats = Cache::remember('astra_theme_panel_stats_v1', 30, function () {
            $users = 0;
            $nodes = 0;
            $servers = 0;
            try {
                $users = (int) DB::table('users')->count();
                $nodes = (int) DB::table('nodes')->count();
                $servers = (int) DB::table('servers')->count();
            } catch (\Throwable $e) {
                // Keep safe fallback if DB tables differ
            }
            return [
                'total_users' => $users,
                'nodes' => $nodes,
                'total_servers' => $servers,
            ];
        });

        return response()->json([
            'ok' => true,
            'online_users' => count($online),
            'total_users' => $panelStats['total_users'],
            'nodes' => $panelStats['nodes'],
            'total_servers' => $panelStats['total_servers'],
        ]);
    }

    public function index(Request $request): JsonResponse
    {
        $user = Auth::user();
        if (!$user) {
            return response()->json(['error' => 'Unauthorized'], 401);
        }

        $active = $request->query('active', '1') !== '0';
        $online = $this->touchPresence($user, $active);

        $state = $this->withLockedJson($this->chatFile(), $this->defaultState(), function (array $data) {
            return [
                'locked' => (bool) ($data['locked'] ?? false),
                'slowmode' => max(0, min(60, (int) ($data['slowmode'] ?? 2))),
                'messages' => is_array($data['messages'] ?? null) ? array_values($data['messages']) : [],
            ];
        });

        $afterId = (int) $request->query('after', 0);
        $messages = $state['messages'];
        if ($afterId > 0) {
            $messages = array_values(array_filter($messages, function ($m) use ($afterId) {
                return (int) ($m['id'] ?? 0) > $afterId;
            }));
        }

        $typing = $active ? $this->readActiveTypers((int) $user->id) : [];

        return response()->json([
            'ok' => true,
            'locked' => $state['locked'],
            'slowmode' => $state['slowmode'],
            'online' => $online,
            'typing' => $typing,
            'messages' => $messages,
            'me' => [
                'id' => (int) $user->id,
                'username' => (string) ($user->username ?? 'user'),
                'admin' => (bool) ($user->root_admin ?? false),
            ],
        ]);
    }

    public function store(Request $request): JsonResponse
    {
        $user = Auth::user();
        if (!$user) {
            return response()->json(['error' => 'Unauthorized'], 401);
        }

        $rawText = (string) $request->input('message', '');
        $clean = preg_replace('/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/u', '', $rawText);
        $clean = trim((string) $clean);

        if ($clean === '') {
            return response()->json(['error' => 'Pesan tidak boleh kosong.'], 422);
        }

        $len = function_exists('mb_strlen') ? mb_strlen($clean, 'UTF-8') : strlen($clean);
        if ($len > self::MAX_LENGTH) {
            return response()->json(['error' => 'Pesan maksimal ' . self::MAX_LENGTH . ' karakter.'], 422);
        }

        $replyToId = (int) $request->input('reply_to_id', 0);
        $isAdmin = (bool) ($user->root_admin ?? false);
        $displayName = trim((string) (($user->name_first ?? '') . ' ' . ($user->name_last ?? '')));
        if ($displayName === '') {
            $displayName = (string) ($user->username ?? 'User');
        }

        $outcome = $this->withLockedJson($this->chatFile(), $this->defaultState(), function (array $data) use ($user, $isAdmin, $displayName, $clean, $replyToId) {
            $locked = (bool) ($data['locked'] ?? false);
            $slowmode = max(0, min(60, (int) ($data['slowmode'] ?? 2)));
            $messages = is_array($data['messages'] ?? null) ? array_values($data['messages']) : [];

            if ($locked && !$isAdmin) {
                return ['__return' => ['status' => 403, 'body' => ['error' => 'Global Chat sedang dikunci oleh Admin.']]];
            }

            $now = time();
            if (!$isAdmin && $slowmode > 0) {
                for ($i = count($messages) - 1; $i >= 0; $i--) {
                    if ((int) ($messages[$i]['user_id'] ?? 0) === (int) $user->id) {
                        $delta = $now - (int) ($messages[$i]['ts'] ?? 0);
                        if ($delta < $slowmode) {
                            $wait = $slowmode - $delta;
                            return ['__return' => ['status' => 429, 'body' => ['error' => "Tunggu {$wait} detik sebelum mengirim pesan lagi."]]];
                        }
                        break;
                    }
                }
            }

            $replyMeta = null;
            if ($replyToId > 0) {
                foreach ($messages as $existing) {
                    if ((int) ($existing['id'] ?? 0) === $replyToId) {
                        $snippet = (string) ($existing['message'] ?? '');
                        if (function_exists('mb_substr')) {
                            $snippet = mb_substr($snippet, 0, 80, 'UTF-8');
                        } else {
                            $snippet = substr($snippet, 0, 80);
                        }
                        $replyMeta = [
                            'id' => $replyToId,
                            'username' => (string) ($existing['username'] ?? 'User'),
                            'snippet' => $snippet,
                        ];
                        break;
                    }
                }
            }

            $lastId = 0;
            if (!empty($messages)) {
                $lastId = (int) ($messages[count($messages) - 1]['id'] ?? 0);
            }

            $msg = [
                'id' => max($lastId + 1, (int) round(microtime(true) * 1000)),
                'user_id' => (int) $user->id,
                'username' => (string) ($user->username ?? 'user'),
                'name' => $displayName,
                'admin' => $isAdmin,
                'message' => $clean,
                'reply_to' => $replyMeta,
                'ts' => $now,
            ];

            $messages[] = $msg;
            if (count($messages) > self::MAX_MESSAGES) {
                $messages = array_slice($messages, -self::MAX_MESSAGES);
            }

            $data['locked'] = $locked;
            $data['slowmode'] = $slowmode;
            $data['messages'] = $messages;

            return [
                '__save' => $data,
                '__return' => ['status' => 201, 'body' => ['ok' => true, 'message' => $msg]],
            ];
        });

        $this->touchPresence($user, true);
        $this->withLockedJson($this->typingFile(), [], function (array $map) use ($user) {
            if (isset($map[(string) $user->id])) {
                unset($map[(string) $user->id]);
                return ['__save' => $map, '__return' => true];
            }
            return true;
        });

        return response()->json($outcome['body'], $outcome['status']);
    }

    public function destroy(int $id): JsonResponse
    {
        $user = Auth::user();
        if (!$user) {
            return response()->json(['error' => 'Unauthorized'], 401);
        }

        $isAdmin = (bool) ($user->root_admin ?? false);

        $outcome = $this->withLockedJson($this->chatFile(), $this->defaultState(), function (array $data) use ($id, $user, $isAdmin) {
            $messages = is_array($data['messages'] ?? null) ? array_values($data['messages']) : [];
            $found = false;
            $allowed = false;
            $kept = [];

            foreach ($messages as $m) {
                if ((int) ($m['id'] ?? 0) === $id) {
                    $found = true;
                    if ($isAdmin || (int) ($m['user_id'] ?? 0) === (int) $user->id) {
                        $allowed = true;
                        continue;
                    }
                }
                $kept[] = $m;
            }

            if (!$found) {
                return ['__return' => ['status' => 404, 'body' => ['error' => 'Pesan tidak ditemukan.']]];
            }
            if (!$allowed) {
                return ['__return' => ['status' => 403, 'body' => ['error' => 'Tidak punya izin menghapus pesan ini.']]];
            }

            $data['messages'] = $kept;
            return [
                '__save' => $data,
                '__return' => ['status' => 200, 'body' => ['ok' => true]],
            ];
        });

        return response()->json($outcome['body'], $outcome['status']);
    }

    public function clear(): JsonResponse
    {
        $user = Auth::user();
        if (!$user || !(bool) ($user->root_admin ?? false)) {
            return response()->json(['error' => 'Khusus Root Admin.'], 403);
        }

        $this->withLockedJson($this->chatFile(), $this->defaultState(), function (array $data) {
            $data['messages'] = [];
            return [
                '__save' => $data,
                '__return' => true,
            ];
        });

        return response()->json(['ok' => true]);
    }

    public function settings(Request $request): JsonResponse
    {
        $user = Auth::user();
        if (!$user || !(bool) ($user->root_admin ?? false)) {
            return response()->json(['error' => 'Khusus Root Admin.'], 403);
        }

        $locked = $request->has('locked') ? filter_var($request->input('locked'), FILTER_VALIDATE_BOOLEAN) : null;
        $slowmode = $request->has('slowmode') ? max(0, min(60, (int) $request->input('slowmode'))) : null;

        $saved = $this->withLockedJson($this->chatFile(), $this->defaultState(), function (array $data) use ($locked, $slowmode) {
            if ($locked !== null) {
                $data['locked'] = $locked;
            }
            if ($slowmode !== null) {
                $data['slowmode'] = $slowmode;
            }
            return [
                '__save' => $data,
                '__return' => [
                    'locked' => (bool) ($data['locked'] ?? false),
                    'slowmode' => (int) ($data['slowmode'] ?? 2),
                ],
            ];
        });

        return response()->json(['ok' => true] + $saved);
    }
}
