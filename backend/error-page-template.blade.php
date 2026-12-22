@php
  $geRuntimeMsg = '';
  if (isset($exception) && method_exists($exception, 'getMessage')) {
      $rawMsg = trim((string) $exception->getMessage());
      if ($rawMsg !== '') {
          $geRuntimeMsg = $rawMsg;
      }
  }
  $geDisplayMsg = $geRuntimeMsg !== '' ? $geRuntimeMsg : $geMessage;
  $geIsProtect = ((string) $geCode === '403');
@endphp
<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>{{ $geCode }} — {{ $geTitle }}</title>
  <link rel="icon" type="image/svg+xml" href="/themes/astra-theme/favicon-retro.svg">
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Chakra+Petch:wght@600;700&family=Plus+Jakarta+Sans:wght@400;600;700&family=JetBrains+Mono:wght@500;600&display=swap">
  <style>
    * { box-sizing: border-box; }
    html, body {
      margin: 0; min-height: 100vh;
      font-family: 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif;
      color: #f1f7fd; background: #051c33;
      display: flex; align-items: center; justify-content: center;
      padding: 20px; overflow: hidden;
    }
    .bg {
      position: fixed; inset: 0; z-index: -1;
      background: url("/themes/astra-theme/backdrop-ocean.svg") center/cover no-repeat, linear-gradient(155deg, #0b3c6b, #051c33);
    }
    .bg::after {
      content: ""; position: absolute; inset: 0;
      background: radial-gradient(circle at 50% 40%, rgba(5, 18, 34, 0.36), rgba(3, 12, 24, 0.78));
    }
    .card {
      position: relative;
      width: min(470px, 100%);
      padding: 32px 28px;
      text-align: center;
      border-radius: 16px;
      border: 1.5px solid #071322;
      background: linear-gradient(180deg, rgba(255,255,255,0.08) 0%, rgba(12, 36, 62, 0.78) 28%, rgba(8, 24, 43, 0.88) 100%);
      backdrop-filter: blur(18px) saturate(145%);
      -webkit-backdrop-filter: blur(18px) saturate(145%);
      box-shadow: inset 0 1px 0 rgba(255,255,255,0.24), 4px 5px 0 rgba(7,19,34,0.78), 0 20px 52px rgba(3,12,24,0.56);
    }
    .shield-box {
      width: 58px; height: 58px; margin: 0 auto 14px;
      border-radius: 15px;
      display: flex; align-items: center; justify-content: center;
      background: {{ $geIsProtect ? 'linear-gradient(145deg, rgba(255, 123, 84, 0.24), rgba(56, 207, 255, 0.16))' : 'linear-gradient(145deg, rgba(56, 207, 255, 0.22), rgba(52, 211, 153, 0.16))' }};
      border: 1.5px solid #071322;
      box-shadow: inset 0 1px 0 rgba(255,255,255,0.28), 0 8px 22px rgba(0,0,0,0.35);
    }
    .badge {
      display: inline-flex; align-items: center; gap: 6px;
      padding: 4px 12px; border-radius: 999px;
      font-family: 'JetBrains Mono', monospace;
      font-size: 10.5px; font-weight: 700; letter-spacing: 0.9px; text-transform: uppercase;
      background: {{ $geIsProtect ? 'rgba(255, 123, 84, 0.18)' : 'rgba(56, 207, 255, 0.16)' }};
      border: 1px solid {{ $geIsProtect ? 'rgba(255, 123, 84, 0.5)' : 'rgba(56, 207, 255, 0.45)' }};
      color: {{ $geIsProtect ? '#ffd6c9' : '#bdf2ff' }};
    }
    .code {
      margin: 10px 0 4px;
      font-family: 'Chakra Petch', system-ui, sans-serif;
      font-size: 62px; font-weight: 700; line-height: 1;
      color: {{ $geIsProtect ? '#ff7b54' : '#38cfff' }};
      text-shadow: -2px -2px 0 #071322, 2px -2px 0 #071322, -2px 2px 0 #071322, 2px 2px 0 #071322, 0 4px 16px rgba(0,0,0,0.52);
    }
    h1 {
      margin: 6px 0 10px;
      font-family: 'Chakra Petch', system-ui, sans-serif;
      font-size: 20px; font-weight: 700; color: #ffffff;
    }
    .msg-box {
      margin: 0 0 22px;
      padding: 12px 14px;
      border-radius: 11px;
      border: 1px solid rgba(255,255,255,0.12);
      border-left: 3.5px solid {{ $geIsProtect ? '#ff7b54' : '#38cfff' }};
      background: rgba(5, 17, 30, 0.6);
      font-size: 13px; line-height: 1.6; color: #dceef9;
      text-align: left;
    }
    .actions { display: flex; gap: 10px; justify-content: center; flex-wrap: wrap; }
    .btn {
      display: inline-flex; align-items: center; gap: 7px;
      padding: 10px 18px; border-radius: 10px; text-decoration: none;
      font-size: 13px; font-weight: 700; color: #ffffff; cursor: pointer;
      border: 1.5px solid #071322;
      background: linear-gradient(135deg, #32b8f0, #1577b8);
      box-shadow: inset 0 1px 0 rgba(255,255,255,0.28), 0 4px 12px rgba(3,12,24,0.35);
      transition: transform 0.14s ease, filter 0.14s ease;
    }
    .btn-alt { background: rgba(255,255,255,0.08); border-color: rgba(255,255,255,0.2); }
    .btn:hover { filter: brightness(1.1); transform: translateY(-1px); }
  </style>
</head>
<body>
  <div class="bg"></div>
  <main class="card">
    <div class="shield-box">
      <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 16 16" shape-rendering="crispEdges">
        <path fill="#081524" d="M6,1h4v1h-4zM3,2h3v1h-3zM10,2h3v1h-3zM2,3h1v1h-1zM13,3h1v1h-1zM1,4h1v1h-1zM14,4h1v1h-1zM1,5h1v1h-1zM14,5h1v1h-1zM1,6h1v1h-1zM14,6h1v1h-1zM1,7h1v1h-1zM14,7h1v1h-1zM2,8h1v1h-1zM13,8h1v1h-1zM2,9h1v1h-1zM13,9h1v1h-1zM3,10h1v1h-1zM12,10h1v1h-1zM4,11h1v1h-1zM11,11h1v1h-1zM5,12h1v1h-1zM10,12h1v1h-1zM6,13h4v1h-4z"/>
        <path fill="#bdf2ff" d="M6,2h4v1h-4zM3,3h2v1h-2zM11,3h2v1h-2zM2,4h1v1h-1zM13,4h1v1h-1z"/>
        <path fill="{{ $geIsProtect ? '#ff7b54' : '#38cfff' }}" d="M5,3h6v1h-6zM3,4h2v1h-2zM10,4h3v1h-3zM3,5h2v1h-2zM10,5h3v1h-3zM2,6h3v1h-3zM10,6h4v1h-4zM2,7h4v1h-4zM9,7h5v1h-5zM3,8h10v1h-10z"/>
        <path fill="#f1f7fd" d="M5,4h5v1h-5zM5,5h1v1h-1zM9,5h1v1h-1zM5,6h1v1h-1zM9,6h1v1h-1zM6,7h3v1h-3z"/>
        <path fill="#34d399" d="M6,5h3v1h-3zM6,6h3v1h-3z"/>
        <path fill="#1668a8" d="M3,9h10v1h-10zM4,10h8v1h-8zM5,11h6v1h-6zM6,12h4v1h-4z"/>
      </svg>
    </div>
    <span class="badge">{{ $geIsProtect ? 'ASTRA PROTECT SHIELD' : 'ASTRA THEME' }}</span>
    <div class="code">{{ $geCode }}</div>
    <h1>{{ $geTitle }}</h1>
    <div class="msg-box">{{ $geDisplayMsg }}</div>
    <div class="actions">
      <a class="btn" href="/">Kembali ke Dashboard</a>
      <button class="btn btn-alt" type="button" onclick="window.history.length > 1 ? window.history.back() : window.location.reload()">Kembali</button>
    </div>
  </main>
</body>
</html>
