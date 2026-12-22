(function () {
  'use strict';

  const STORAGE_KEY = 'astra_theme_override_v1';
  const PREFS_KEY = 'astra_theme_user_prefs_v1';
  const PINS_KEY = 'astra_theme_pinned_servers_v1';
  const SNIPS_KEY = 'astra_theme_console_snips_v1';
  const PIN_SALT = 'astra-theme-v1:';
  const BUILTIN_BG = '/themes/astra-theme/backdrop-ocean.svg';
  const BUILTIN_FAV = '/themes/astra-theme/favicon-retro.svg';
  const CHAT_API = '/astra-chat-api';
  const CONTROL_API = '/astra-api';

  const ICONS = {
    dashboard: '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#081524" d="M1,1h6v1h-6zM9,1h6v1h-6zM1,2h1v1h-1zM6,2h1v1h-1zM9,2h1v1h-1zM15,2h1v1h-1zM1,3h1v1h-1zM6,3h1v1h-1zM9,3h1v1h-1zM14,3h1v1h-1zM1,4h1v1h-1zM6,4h1v1h-1zM9,4h1v1h-1zM15,4h1v1h-1zM1,5h1v1h-1zM6,5h1v1h-1zM9,5h6v1h-6zM1,6h1v1h-1zM6,6h1v1h-1zM1,7h1v1h-1zM6,7h1v1h-1zM9,7h6v1h-6zM1,8h6v1h-6zM9,8h1v1h-1zM14,8h1v1h-1zM9,9h1v1h-1zM14,9h1v1h-1zM1,10h6v1h-6zM9,10h1v1h-1zM14,10h1v1h-1zM1,11h1v1h-1zM6,11h1v1h-1zM9,11h1v1h-1zM14,11h1v1h-1zM1,12h1v1h-1zM6,12h1v1h-1zM9,12h1v1h-1zM14,12h1v1h-1zM1,13h1v1h-1zM6,13h1v1h-1zM9,13h1v1h-1zM14,13h1v1h-1zM1,14h6v1h-6zM9,14h6v1h-6z"/><path fill="#bdf2ff" d="M2,2h4v1h-4zM2,3h1v1h-1zM2,4h1v1h-1zM10,8h4v1h-4zM10,9h1v1h-1zM10,10h1v1h-1z"/><path fill="#ff7b54" d="M10,2h5v1h-5zM10,3h2v1h-2zM13,3h1v1h-1zM10,4h5v1h-5z"/><path fill="#38cfff" d="M3,3h3v1h-3zM3,4h3v1h-3zM2,5h4v1h-4zM2,6h4v1h-4zM11,9h3v1h-3zM11,10h3v1h-3zM10,11h4v1h-4zM10,12h4v1h-4z"/><path fill="#ffd452" d="M12,3h1v1h-1z"/><path fill="#1668a8" d="M2,7h4v1h-4zM10,13h4v1h-4z"/><path fill="#34d399" d="M2,11h4v1h-4zM2,12h2v1h-2zM2,13h4v1h-4z"/><path fill="#f1f7fd" d="M4,12h2v1h-2z"/></svg>',
    chat: '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#081524" d="M2,1h12v1h-12zM1,2h1v1h-1zM14,2h1v1h-1zM1,3h1v1h-1zM14,3h1v1h-1zM1,4h1v1h-1zM14,4h1v1h-1zM1,5h1v1h-1zM14,5h1v1h-1zM1,6h1v1h-1zM14,6h1v1h-1zM1,7h1v1h-1zM14,7h1v1h-1zM1,8h1v1h-1zM14,8h1v1h-1zM2,9h5v1h-5zM9,9h5v1h-5zM2,10h1v1h-1zM5,10h1v1h-1zM2,11h1v1h-1zM4,11h1v1h-1zM2,12h2v1h-2z"/><path fill="#bdf2ff" d="M2,2h12v1h-12zM2,3h1v1h-1zM2,4h1v1h-1zM2,5h1v1h-1z"/><path fill="#38cfff" d="M3,3h11v1h-11zM3,4h2v1h-2zM7,4h1v1h-1zM10,4h1v1h-1zM13,4h1v1h-1zM3,5h11v1h-11zM2,6h3v1h-3zM11,6h3v1h-3zM2,7h12v1h-12zM3,11h1v1h-1z"/><path fill="#f1f7fd" d="M5,4h2v1h-2zM8,4h2v1h-2zM11,4h2v1h-2zM5,6h6v1h-6z"/><path fill="#1668a8" d="M2,8h12v1h-12zM3,10h2v1h-2z"/></svg>',
    server: '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#081524" d="M1,1h14v1h-14zM1,2h1v1h-1zM14,2h1v1h-1zM1,3h1v1h-1zM5,3h3v1h-3zM14,3h1v1h-1zM1,4h1v1h-1zM14,4h1v1h-1zM1,5h14v1h-14zM1,6h1v1h-1zM14,6h1v1h-1zM1,7h1v1h-1zM5,7h3v1h-3zM14,7h1v1h-1zM1,8h1v1h-1zM14,8h1v1h-1zM1,9h14v1h-14zM1,10h1v1h-1zM14,10h1v1h-1zM1,11h1v1h-1zM5,11h3v1h-3zM14,11h1v1h-1zM1,12h1v1h-1zM14,12h1v1h-1zM1,13h14v1h-14z"/><path fill="#bdf2ff" d="M2,2h12v1h-12zM2,3h1v1h-1zM2,6h12v1h-12zM2,7h1v1h-1zM2,10h12v1h-12zM2,11h1v1h-1z"/><path fill="#34d399" d="M3,3h1v1h-1zM3,7h1v1h-1z"/><path fill="#38cfff" d="M4,3h1v1h-1zM8,3h6v1h-6zM4,7h1v1h-1zM8,7h6v1h-6zM4,11h1v1h-1zM8,11h6v1h-6z"/><path fill="#1668a8" d="M2,4h12v1h-12zM2,8h12v1h-12zM2,12h12v1h-12z"/><path fill="#ff7b54" d="M3,11h1v1h-1z"/></svg>',
    terminal: '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#081524" d="M1,1h14v1h-14zM1,2h1v1h-1zM7,2h6v1h-6zM14,2h1v1h-1zM1,3h14v1h-14zM1,4h1v1h-1zM14,4h1v1h-1zM1,5h1v1h-1zM14,5h1v1h-1zM1,6h1v1h-1zM14,6h1v1h-1zM1,7h1v1h-1zM14,7h1v1h-1zM1,8h1v1h-1zM14,8h1v1h-1zM1,9h1v1h-1zM14,9h1v1h-1zM1,10h1v1h-1zM14,10h1v1h-1zM1,11h1v1h-1zM14,11h1v1h-1zM1,12h14v1h-14z"/><path fill="#ff7b54" d="M2,2h2v1h-2z"/><path fill="#ffd452" d="M4,2h1v1h-1z"/><path fill="#34d399" d="M5,2h2v1h-2z"/><path fill="#bdf2ff" d="M13,2h1v1h-1zM3,5h2v1h-2zM4,6h2v1h-2zM5,7h2v1h-2zM4,8h2v1h-2zM3,9h2v1h-2zM7,9h5v1h-5z"/><path fill="#1668a8" d="M2,4h12v1h-12zM2,5h1v1h-1zM5,5h9v1h-9zM2,6h2v1h-2zM6,6h8v1h-8zM2,7h3v1h-3zM7,7h7v1h-7zM2,8h2v1h-2zM6,8h8v1h-8zM2,9h1v1h-1zM5,9h2v1h-2zM12,9h2v1h-2zM2,10h12v1h-12zM2,11h12v1h-12z"/></svg>',
    folder: '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#081524" d="M1,2h7v1h-7zM1,3h1v1h-1zM7,3h1v1h-1zM1,4h1v1h-1zM8,4h6v1h-6zM1,5h1v1h-1zM14,5h1v1h-1zM1,6h1v1h-1zM14,6h1v1h-1zM1,7h1v1h-1zM14,7h1v1h-1zM1,8h1v1h-1zM14,8h1v1h-1zM1,9h1v1h-1zM14,9h1v1h-1zM1,10h1v1h-1zM14,10h1v1h-1zM1,11h1v1h-1zM14,11h1v1h-1zM1,12h14v1h-14z"/><path fill="#ffd452" d="M2,3h5v1h-5zM2,4h1v1h-1zM7,4h1v1h-1zM2,5h12v1h-12zM2,7h12v1h-12zM2,8h12v1h-12zM2,9h12v1h-12z"/><path fill="#f1f7fd" d="M3,4h4v1h-4z"/><path fill="#bdf2ff" d="M2,6h12v1h-12z"/><path fill="#ff7b54" d="M2,10h12v1h-12zM2,11h12v1h-12z"/></svg>',
    file: '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#081524" d="M2,1h9v1h-9zM2,2h1v1h-1zM10,2h2v1h-2zM2,3h1v1h-1zM12,3h1v1h-1zM2,4h1v1h-1zM13,4h1v1h-1zM2,5h1v1h-1zM10,5h4v1h-4zM2,6h1v1h-1zM13,6h1v1h-1zM2,7h1v1h-1zM13,7h1v1h-1zM2,8h1v1h-1zM13,8h1v1h-1zM2,9h1v1h-1zM13,9h1v1h-1zM2,10h1v1h-1zM13,10h1v1h-1zM2,11h1v1h-1zM13,11h1v1h-1zM2,12h1v1h-1zM13,12h1v1h-1zM2,13h12v1h-12z"/><path fill="#f1f7fd" d="M3,2h7v1h-7zM3,3h7v1h-7zM11,3h1v1h-1zM3,4h2v1h-2zM9,4h1v1h-1zM12,4h1v1h-1zM3,5h7v1h-7zM3,6h2v1h-2zM12,6h1v1h-1zM3,7h10v1h-10zM3,8h2v1h-2zM12,8h1v1h-1zM3,9h10v1h-10zM3,10h2v1h-2zM9,10h4v1h-4zM3,11h10v1h-10z"/><path fill="#bdf2ff" d="M10,3h1v1h-1zM10,4h2v1h-2z"/><path fill="#38cfff" d="M5,4h4v1h-4zM5,6h7v1h-7zM5,8h7v1h-7zM5,10h4v1h-4z"/><path fill="#7aa6c4" d="M3,12h10v1h-10z"/></svg>',
    database: '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#081524" d="M3,1h10v1h-10zM1,2h2v1h-2zM13,2h2v1h-2zM1,3h1v1h-1zM14,3h1v1h-1zM1,4h2v1h-2zM13,4h2v1h-2zM1,5h1v1h-1zM14,5h1v1h-1zM1,6h1v1h-1zM14,6h1v1h-1zM1,7h2v1h-2zM13,7h2v1h-2zM1,8h1v1h-1zM14,8h1v1h-1zM1,9h1v1h-1zM14,9h1v1h-1zM1,10h2v1h-2zM13,10h2v1h-2zM1,11h1v1h-1zM14,11h1v1h-1zM1,12h1v1h-1zM14,12h1v1h-1zM2,13h12v1h-12z"/><path fill="#bdf2ff" d="M3,2h10v1h-10zM2,3h1v1h-1zM13,3h1v1h-1zM2,5h2v1h-2zM13,5h1v1h-1zM2,8h2v1h-2zM13,8h1v1h-1zM2,11h2v1h-2zM13,11h1v1h-1z"/><path fill="#38cfff" d="M3,3h10v1h-10zM4,5h9v1h-9zM4,8h9v1h-9zM4,11h9v1h-9z"/><path fill="#1668a8" d="M3,4h10v1h-10zM2,6h12v1h-12zM3,7h10v1h-10zM2,9h12v1h-12zM3,10h10v1h-10zM2,12h12v1h-12z"/></svg>',
    clock: '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#081524" d="M4,1h8v1h-8zM2,2h2v1h-2zM12,2h2v1h-2zM1,3h1v1h-1zM14,3h1v1h-1zM1,4h1v1h-1zM5,4h6v1h-6zM14,4h1v1h-1zM1,5h1v1h-1zM5,5h1v1h-1zM10,5h1v1h-1zM14,5h1v1h-1zM1,6h1v1h-1zM5,6h1v1h-1zM9,6h2v1h-2zM14,6h1v1h-1zM1,7h1v1h-1zM5,7h1v1h-1zM9,7h2v1h-2zM14,7h1v1h-1zM1,8h1v1h-1zM5,8h1v1h-1zM14,8h1v1h-1zM1,9h1v1h-1zM5,9h1v1h-1zM10,9h1v1h-1zM14,9h1v1h-1zM1,10h1v1h-1zM5,10h6v1h-6zM14,10h1v1h-1zM1,11h1v1h-1zM14,11h1v1h-1zM2,12h2v1h-2zM12,12h2v1h-2zM4,13h8v1h-8z"/><path fill="#bdf2ff" d="M4,2h8v1h-8zM2,3h2v1h-2zM12,3h2v1h-2zM2,4h1v1h-1zM13,4h1v1h-1zM2,5h1v1h-1zM13,5h1v1h-1zM2,6h1v1h-1zM13,6h1v1h-1zM2,7h1v1h-1zM13,7h1v1h-1zM2,8h1v1h-1zM13,8h1v1h-1zM2,9h1v1h-1zM13,9h1v1h-1zM2,10h1v1h-1zM13,10h1v1h-1z"/><path fill="#f1f7fd" d="M4,3h8v1h-8zM3,4h2v1h-2zM11,4h2v1h-2zM3,5h2v1h-2zM6,5h4v1h-4zM11,5h2v1h-2zM3,6h2v1h-2zM6,6h2v1h-2zM11,6h2v1h-2zM3,7h2v1h-2zM6,7h2v1h-2zM11,7h2v1h-2zM3,8h2v1h-2zM6,8h2v1h-2zM11,8h2v1h-2zM3,9h2v1h-2zM6,9h4v1h-4zM11,9h2v1h-2zM3,10h2v1h-2zM11,10h2v1h-2zM4,11h8v1h-8z"/><path fill="#ff7b54" d="M8,6h1v1h-1zM8,7h1v1h-1zM8,8h3v1h-3z"/><path fill="#1668a8" d="M2,11h2v1h-2zM12,11h2v1h-2zM4,12h8v1h-8z"/></svg>',
    users: '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#081524" d="M4,1h4v1h-4zM3,2h1v1h-1zM8,2h1v1h-1zM11,2h3v1h-3zM3,3h1v1h-1zM8,3h1v1h-1zM10,3h1v1h-1zM14,3h1v1h-1zM3,4h1v1h-1zM8,4h1v1h-1zM10,4h1v1h-1zM14,4h1v1h-1zM4,5h4v1h-4zM11,5h3v1h-3zM2,6h8v1h-8zM1,7h1v1h-1zM10,7h3v1h-3zM1,8h1v1h-1zM9,8h1v1h-1zM13,8h1v1h-1zM1,9h1v1h-1zM9,9h1v1h-1zM13,9h1v1h-1zM1,10h1v1h-1zM9,10h1v1h-1zM13,10h1v1h-1zM1,11h1v1h-1zM9,11h1v1h-1zM13,11h1v1h-1zM1,12h13v1h-13z"/><path fill="#bdf2ff" d="M4,2h4v1h-4zM4,3h1v1h-1zM2,7h8v1h-8zM2,8h1v1h-1z"/><path fill="#38cfff" d="M5,3h3v1h-3zM4,4h4v1h-4zM3,8h6v1h-6zM2,9h7v1h-7zM2,10h7v1h-7z"/><path fill="#ff7b54" d="M11,3h3v1h-3zM11,4h3v1h-3zM10,8h3v1h-3zM10,9h3v1h-3zM10,10h3v1h-3zM10,11h3v1h-3z"/><path fill="#1668a8" d="M2,11h7v1h-7z"/></svg>',
    archive: '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#081524" d="M1,1h14v1h-14zM1,2h1v1h-1zM14,2h1v1h-1zM1,3h1v1h-1zM14,3h1v1h-1zM1,4h14v1h-14zM2,5h1v1h-1zM13,5h1v1h-1zM2,6h1v1h-1zM13,6h1v1h-1zM2,7h1v1h-1zM13,7h1v1h-1zM2,8h1v1h-1zM13,8h1v1h-1zM2,9h1v1h-1zM13,9h1v1h-1zM2,10h1v1h-1zM13,10h1v1h-1zM2,11h1v1h-1zM13,11h1v1h-1zM2,12h12v1h-12z"/><path fill="#bdf2ff" d="M2,2h12v1h-12z"/><path fill="#ff7b54" d="M2,3h12v1h-12z"/><path fill="#38cfff" d="M3,5h10v1h-10zM3,6h3v1h-3zM10,6h3v1h-3zM3,7h2v1h-2zM11,7h2v1h-2zM3,8h3v1h-3zM10,8h3v1h-3zM3,9h10v1h-10z"/><path fill="#ffd452" d="M6,6h4v1h-4zM5,7h1v1h-1zM10,7h1v1h-1zM6,8h4v1h-4z"/><path fill="#f1f7fd" d="M6,7h4v1h-4z"/><path fill="#1668a8" d="M3,10h10v1h-10zM3,11h10v1h-10z"/></svg>',
    globe: '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#081524" d="M4,1h8v1h-8zM2,2h2v1h-2zM12,2h2v1h-2zM1,3h1v1h-1zM6,3h1v1h-1zM9,3h1v1h-1zM14,3h1v1h-1zM1,4h1v1h-1zM6,4h1v1h-1zM9,4h1v1h-1zM14,4h1v1h-1zM1,5h1v1h-1zM6,5h4v1h-4zM14,5h1v1h-1zM1,6h1v1h-1zM14,6h1v1h-1zM1,7h14v1h-14zM1,8h1v1h-1zM14,8h1v1h-1zM1,9h1v1h-1zM6,9h4v1h-4zM14,9h1v1h-1zM1,10h1v1h-1zM6,10h1v1h-1zM9,10h1v1h-1zM14,10h1v1h-1zM1,11h1v1h-1zM6,11h1v1h-1zM9,11h1v1h-1zM14,11h1v1h-1zM2,12h2v1h-2zM12,12h2v1h-2zM4,13h8v1h-8z"/><path fill="#bdf2ff" d="M4,2h2v1h-2zM10,2h2v1h-2zM2,3h2v1h-2zM12,3h2v1h-2zM2,4h1v1h-1zM13,4h1v1h-1z"/><path fill="#38cfff" d="M6,2h4v1h-4zM4,3h2v1h-2zM7,3h2v1h-2zM10,3h2v1h-2zM3,4h3v1h-3zM7,4h2v1h-2zM10,4h3v1h-3zM2,5h4v1h-4zM10,5h4v1h-4zM2,6h2v1h-2zM12,6h2v1h-2zM2,8h2v1h-2zM12,8h2v1h-2zM4,10h2v1h-2zM10,10h2v1h-2zM4,11h2v1h-2zM10,11h2v1h-2z"/><path fill="#34d399" d="M4,6h8v1h-8zM4,8h8v1h-8z"/><path fill="#1668a8" d="M2,9h4v1h-4zM10,9h4v1h-4zM2,10h2v1h-2zM7,10h2v1h-2zM12,10h2v1h-2zM2,11h2v1h-2zM7,11h2v1h-2zM12,11h2v1h-2zM4,12h8v1h-8z"/></svg>',
    settings: '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#081524" d="M6,1h4v1h-4zM2,2h2v1h-2zM6,2h1v1h-1zM9,2h1v1h-1zM12,2h2v1h-2zM1,3h1v1h-1zM4,3h3v1h-3zM9,3h3v1h-3zM14,3h1v1h-1zM1,4h1v1h-1zM14,4h1v1h-1zM2,5h1v1h-1zM5,5h6v1h-6zM13,5h1v1h-1zM1,6h2v1h-2zM5,6h1v1h-1zM10,6h1v1h-1zM13,6h2v1h-2zM1,7h1v1h-1zM5,7h1v1h-1zM7,7h2v1h-2zM10,7h1v1h-1zM14,7h1v1h-1zM1,8h1v1h-1zM5,8h1v1h-1zM7,8h2v1h-2zM10,8h1v1h-1zM14,8h1v1h-1zM1,9h2v1h-2zM5,9h1v1h-1zM10,9h1v1h-1zM13,9h2v1h-2zM2,10h1v1h-1zM5,10h6v1h-6zM13,10h1v1h-1zM1,11h1v1h-1zM14,11h1v1h-1zM1,12h1v1h-1zM4,12h3v1h-3zM9,12h3v1h-3zM14,12h1v1h-1zM2,13h2v1h-2zM6,13h1v1h-1zM9,13h1v1h-1zM12,13h2v1h-2zM6,14h4v1h-4z"/><path fill="#bdf2ff" d="M7,2h2v1h-2zM2,3h2v1h-2zM12,3h2v1h-2zM2,4h1v1h-1zM13,4h1v1h-1zM2,7h1v1h-1zM13,7h1v1h-1z"/><path fill="#38cfff" d="M7,3h2v1h-2zM3,4h10v1h-10zM3,5h2v1h-2zM11,5h2v1h-2zM3,6h2v1h-2zM11,6h2v1h-2zM3,7h2v1h-2zM11,7h2v1h-2zM3,8h2v1h-2zM11,8h2v1h-2zM3,9h2v1h-2zM11,9h2v1h-2zM3,10h2v1h-2zM11,10h2v1h-2z"/><path fill="#f1f7fd" d="M6,6h4v1h-4zM6,7h1v1h-1zM9,7h1v1h-1zM6,8h1v1h-1zM9,8h1v1h-1zM6,9h4v1h-4z"/><path fill="#1668a8" d="M2,8h1v1h-1zM13,8h1v1h-1zM2,11h12v1h-12zM2,12h2v1h-2zM7,12h2v1h-2zM12,12h2v1h-2zM7,13h2v1h-2z"/></svg>',
    account: '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#081524" d="M5,1h6v1h-6zM4,2h1v1h-1zM11,2h1v1h-1zM4,3h1v1h-1zM11,3h1v1h-1zM4,4h1v1h-1zM11,4h1v1h-1zM4,5h1v1h-1zM11,5h1v1h-1zM5,6h6v1h-6zM3,7h10v1h-10zM2,8h1v1h-1zM13,8h1v1h-1zM1,9h1v1h-1zM14,9h1v1h-1zM1,10h1v1h-1zM14,10h1v1h-1zM1,11h1v1h-1zM14,11h1v1h-1zM1,12h1v1h-1zM14,12h1v1h-1zM1,13h14v1h-14z"/><path fill="#bdf2ff" d="M5,2h6v1h-6zM5,3h1v1h-1zM10,3h1v1h-1zM3,8h10v1h-10zM2,9h1v1h-1zM13,9h1v1h-1z"/><path fill="#38cfff" d="M6,3h4v1h-4zM5,4h6v1h-6zM3,9h10v1h-10zM2,10h12v1h-12z"/><path fill="#1668a8" d="M5,5h6v1h-6zM2,11h12v1h-12zM2,12h12v1h-12z"/></svg>',
    key: '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#081524" d="M9,1h5v1h-5zM8,2h1v1h-1zM14,2h1v1h-1zM7,3h1v1h-1zM11,3h1v1h-1zM15,3h1v1h-1zM7,4h1v1h-1zM10,4h2v1h-2zM15,4h1v1h-1zM7,5h1v1h-1zM14,5h1v1h-1zM6,6h1v1h-1zM9,6h5v1h-5zM5,7h1v1h-1zM8,7h1v1h-1zM4,8h1v1h-1zM7,8h1v1h-1zM3,9h1v1h-1zM6,9h1v1h-1zM2,10h1v1h-1zM5,10h1v1h-1zM1,11h1v1h-1zM4,11h1v1h-1zM1,12h1v1h-1zM4,12h2v1h-2zM1,13h1v1h-1zM5,13h1v1h-1zM2,14h4v1h-4z"/><path fill="#ffd452" d="M9,2h5v1h-5zM8,3h1v1h-1zM12,3h3v1h-3zM8,4h2v1h-2zM12,4h3v1h-3zM8,5h6v1h-6zM7,6h2v1h-2zM6,7h2v1h-2zM5,8h2v1h-2zM4,9h2v1h-2zM3,10h2v1h-2zM2,11h2v1h-2zM2,12h1v1h-1z"/><path fill="#f1f7fd" d="M9,3h2v1h-2z"/><path fill="#ff7b54" d="M3,12h1v1h-1zM2,13h3v1h-3z"/></svg>',
    shield: '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#081524" d="M6,1h4v1h-4zM3,2h3v1h-3zM10,2h3v1h-3zM2,3h1v1h-1zM13,3h1v1h-1zM1,4h1v1h-1zM14,4h1v1h-1zM1,5h1v1h-1zM14,5h1v1h-1zM1,6h1v1h-1zM14,6h1v1h-1zM1,7h1v1h-1zM14,7h1v1h-1zM2,8h1v1h-1zM13,8h1v1h-1zM2,9h1v1h-1zM13,9h1v1h-1zM3,10h1v1h-1zM12,10h1v1h-1zM4,11h1v1h-1zM11,11h1v1h-1zM5,12h1v1h-1zM10,12h1v1h-1zM6,13h4v1h-4z"/><path fill="#bdf2ff" d="M6,2h4v1h-4zM3,3h2v1h-2zM11,3h2v1h-2zM2,4h1v1h-1zM13,4h1v1h-1zM2,5h1v1h-1zM13,5h1v1h-1z"/><path fill="#38cfff" d="M5,3h6v1h-6zM3,4h2v1h-2zM10,4h3v1h-3zM3,5h2v1h-2zM10,5h3v1h-3zM2,6h3v1h-3zM10,6h4v1h-4zM2,7h4v1h-4zM9,7h5v1h-5zM3,8h10v1h-10z"/><path fill="#f1f7fd" d="M5,4h5v1h-5zM5,5h1v1h-1zM9,5h1v1h-1zM5,6h1v1h-1zM9,6h1v1h-1zM6,7h3v1h-3z"/><path fill="#34d399" d="M6,5h3v1h-3zM6,6h3v1h-3z"/><path fill="#1668a8" d="M3,9h10v1h-10zM4,10h8v1h-8zM5,11h6v1h-6zM6,12h4v1h-4z"/></svg>',
    activity: '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#081524" d="M1,1h14v1h-14zM1,2h1v1h-1zM14,2h1v1h-1zM1,3h1v1h-1zM14,3h1v1h-1zM1,4h1v1h-1zM14,4h1v1h-1zM1,5h1v1h-1zM14,5h1v1h-1zM1,6h1v1h-1zM14,6h1v1h-1zM1,7h1v1h-1zM14,7h1v1h-1zM1,8h1v1h-1zM14,8h1v1h-1zM1,9h1v1h-1zM14,9h1v1h-1zM1,10h1v1h-1zM14,10h1v1h-1zM1,11h14v1h-14z"/><path fill="#1668a8" d="M2,2h12v1h-12zM2,3h6v1h-6zM10,3h4v1h-4zM2,4h5v1h-5zM10,4h4v1h-4zM2,5h4v1h-4zM8,5h1v1h-1zM10,5h4v1h-4zM2,6h3v1h-3zM7,6h3v1h-3zM11,6h3v1h-3zM6,7h4v1h-4zM2,8h12v1h-12zM2,9h12v1h-12zM2,10h12v1h-12z"/><path fill="#34d399" d="M8,3h2v1h-2zM7,4h1v1h-1zM9,4h1v1h-1zM6,5h2v1h-2zM9,5h1v1h-1zM5,6h2v1h-2zM10,6h1v1h-1zM2,7h4v1h-4zM10,7h4v1h-4z"/><path fill="#f1f7fd" d="M8,4h1v1h-1z"/></svg>',
    logout: '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#081524" d="M1,1h8v1h-8zM1,2h1v1h-1zM8,2h1v1h-1zM1,3h1v1h-1zM8,3h1v1h-1zM11,3h2v1h-2zM1,4h1v1h-1zM8,4h1v1h-1zM11,4h1v1h-1zM13,4h1v1h-1zM1,5h1v1h-1zM5,5h8v1h-8zM14,5h1v1h-1zM1,6h1v1h-1zM5,6h1v1h-1zM14,6h1v1h-1zM1,7h1v1h-1zM5,7h1v1h-1zM14,7h1v1h-1zM1,8h1v1h-1zM5,8h8v1h-8zM14,8h1v1h-1zM1,9h1v1h-1zM8,9h1v1h-1zM11,9h1v1h-1zM13,9h1v1h-1zM1,10h1v1h-1zM8,10h1v1h-1zM11,10h2v1h-2zM1,11h1v1h-1zM8,11h1v1h-1zM1,12h8v1h-8z"/><path fill="#bdf2ff" d="M2,2h6v1h-6zM2,3h1v1h-1zM2,4h1v1h-1zM2,5h1v1h-1zM2,6h1v1h-1zM2,7h1v1h-1zM2,8h1v1h-1zM2,9h1v1h-1zM2,10h1v1h-1z"/><path fill="#1668a8" d="M3,3h5v1h-5zM3,4h5v1h-5zM3,5h2v1h-2zM3,6h2v1h-2zM3,7h2v1h-2zM3,8h2v1h-2zM3,9h5v1h-5zM3,10h5v1h-5zM2,11h6v1h-6z"/><path fill="#ff7b54" d="M12,4h1v1h-1zM13,5h1v1h-1zM6,6h8v1h-8zM6,7h8v1h-8zM13,8h1v1h-1zM12,9h1v1h-1z"/></svg>',
    sliders: '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#081524" d="M4,1h2v1h-2zM1,2h3v1h-3zM6,2h9v1h-9zM1,3h1v1h-1zM3,3h1v1h-1zM6,3h1v1h-1zM14,3h1v1h-1zM1,4h3v1h-3zM6,4h9v1h-9zM4,5h2v1h-2zM10,6h2v1h-2zM1,7h9v1h-9zM13,7h2v1h-2zM1,8h1v1h-1zM9,8h1v1h-1zM14,8h1v1h-1zM1,9h9v1h-9zM13,9h2v1h-2zM10,10h2v1h-2zM6,11h2v1h-2zM1,12h5v1h-5zM8,12h7v1h-7zM1,13h1v1h-1zM5,13h1v1h-1zM8,13h1v1h-1zM14,13h1v1h-1zM1,14h5v1h-5zM8,14h7v1h-7zM6,15h2v1h-2z"/><path fill="#bdf2ff" d="M4,2h2v1h-2zM4,3h2v1h-2zM4,4h2v1h-2z"/><path fill="#38cfff" d="M2,3h1v1h-1zM7,3h7v1h-7zM2,8h7v1h-7zM13,8h1v1h-1zM2,13h3v1h-3zM9,13h5v1h-5z"/><path fill="#ff7b54" d="M10,7h3v1h-3zM10,8h3v1h-3zM10,9h3v1h-3z"/><path fill="#34d399" d="M6,12h2v1h-2zM6,13h2v1h-2zM6,14h2v1h-2z"/></svg>',
    cpu: '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#081524" d="M4,1h1v1h-1zM7,1h1v1h-1zM10,1h1v1h-1zM3,2h10v1h-10zM2,3h1v1h-1zM13,3h1v1h-1zM1,4h2v1h-2zM13,4h2v1h-2zM2,5h1v1h-1zM5,5h6v1h-6zM13,5h1v1h-1zM1,6h2v1h-2zM5,6h1v1h-1zM10,6h1v1h-1zM13,6h2v1h-2zM2,7h1v1h-1zM5,7h1v1h-1zM10,7h1v1h-1zM13,7h1v1h-1zM1,8h2v1h-2zM5,8h1v1h-1zM10,8h1v1h-1zM13,8h2v1h-2zM2,9h1v1h-1zM5,9h6v1h-6zM13,9h1v1h-1zM1,10h2v1h-2zM13,10h2v1h-2zM2,11h1v1h-1zM13,11h1v1h-1zM3,12h10v1h-10zM4,13h1v1h-1zM7,13h1v1h-1zM10,13h1v1h-1z"/><path fill="#bdf2ff" d="M3,3h10v1h-10zM3,4h1v1h-1zM12,4h1v1h-1zM3,5h1v1h-1zM12,5h1v1h-1zM3,6h1v1h-1zM12,6h1v1h-1zM3,7h1v1h-1zM12,7h1v1h-1zM3,8h1v1h-1zM12,8h1v1h-1zM3,9h1v1h-1zM12,9h1v1h-1zM3,10h1v1h-1zM12,10h1v1h-1z"/><path fill="#38cfff" d="M4,4h8v1h-8zM4,5h1v1h-1zM11,5h1v1h-1zM4,6h1v1h-1zM11,6h1v1h-1zM4,7h1v1h-1zM11,7h1v1h-1zM4,8h1v1h-1zM11,8h1v1h-1zM4,9h1v1h-1zM11,9h1v1h-1z"/><path fill="#34d399" d="M6,6h4v1h-4zM6,7h1v1h-1zM8,7h2v1h-2zM6,8h4v1h-4z"/><path fill="#f1f7fd" d="M7,7h1v1h-1z"/><path fill="#1668a8" d="M4,10h8v1h-8zM3,11h10v1h-10z"/></svg>',
    ram: '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#081524" d="M1,3h14v1h-14zM1,4h1v1h-1zM14,4h1v1h-1zM1,5h1v1h-1zM4,5h2v1h-2zM8,5h2v1h-2zM12,5h3v1h-3zM1,6h1v1h-1zM4,6h2v1h-2zM8,6h2v1h-2zM12,6h3v1h-3zM1,7h1v1h-1zM14,7h1v1h-1zM1,8h1v1h-1zM14,8h1v1h-1zM1,9h1v1h-1zM3,9h1v1h-1zM5,9h1v1h-1zM7,9h1v1h-1zM9,9h1v1h-1zM11,9h1v1h-1zM13,9h2v1h-2zM1,10h14v1h-14z"/><path fill="#34d399" d="M2,4h12v1h-12zM2,5h2v1h-2zM6,5h2v1h-2zM10,5h2v1h-2zM2,6h2v1h-2zM6,6h2v1h-2zM10,6h2v1h-2zM2,7h12v1h-12z"/><path fill="#ffd452" d="M2,8h12v1h-12zM2,9h1v1h-1zM4,9h1v1h-1zM6,9h1v1h-1zM8,9h1v1h-1zM10,9h1v1h-1zM12,9h1v1h-1z"/></svg>',
    disk: '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#081524" d="M2,1h12v1h-12zM1,2h1v1h-1zM4,2h1v1h-1zM11,2h1v1h-1zM14,2h1v1h-1zM1,3h1v1h-1zM4,3h1v1h-1zM11,3h1v1h-1zM14,3h1v1h-1zM1,4h1v1h-1zM4,4h1v1h-1zM11,4h1v1h-1zM14,4h1v1h-1zM1,5h1v1h-1zM4,5h8v1h-8zM14,5h1v1h-1zM1,6h1v1h-1zM14,6h1v1h-1zM1,7h1v1h-1zM4,7h8v1h-8zM14,7h1v1h-1zM1,8h1v1h-1zM4,8h1v1h-1zM11,8h1v1h-1zM14,8h1v1h-1zM1,9h1v1h-1zM4,9h1v1h-1zM11,9h1v1h-1zM14,9h1v1h-1zM1,10h1v1h-1zM4,10h1v1h-1zM11,10h1v1h-1zM14,10h1v1h-1zM1,11h1v1h-1zM4,11h8v1h-8zM14,11h1v1h-1zM1,12h1v1h-1zM14,12h1v1h-1zM2,13h12v1h-12z"/><path fill="#bdf2ff" d="M2,2h2v1h-2zM12,2h2v1h-2zM2,3h1v1h-1z"/><path fill="#f1f7fd" d="M5,2h6v1h-6zM5,3h6v1h-6zM5,4h2v1h-2zM9,4h2v1h-2zM5,8h6v1h-6zM5,10h6v1h-6z"/><path fill="#1668a8" d="M3,3h1v1h-1zM12,3h2v1h-2zM2,4h2v1h-2zM12,4h2v1h-2zM2,5h2v1h-2zM12,5h2v1h-2zM2,6h12v1h-12zM2,7h2v1h-2zM12,7h2v1h-2zM2,8h2v1h-2zM12,8h2v1h-2zM2,9h2v1h-2zM12,9h2v1h-2zM2,10h2v1h-2zM12,10h2v1h-2zM2,11h2v1h-2zM12,11h2v1h-2zM2,12h12v1h-12z"/><path fill="#38cfff" d="M7,4h2v1h-2zM5,9h6v1h-6z"/></svg>',
    startup: '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#081524" d="M7,1h2v1h-2zM6,2h1v1h-1zM9,2h1v1h-1zM5,3h1v1h-1zM10,3h1v1h-1zM4,4h1v1h-1zM11,4h1v1h-1zM4,5h1v1h-1zM11,5h1v1h-1zM4,6h1v1h-1zM11,6h1v1h-1zM3,7h1v1h-1zM12,7h1v1h-1zM2,8h1v1h-1zM13,8h1v1h-1zM1,9h1v1h-1zM14,9h1v1h-1zM1,10h1v1h-1zM5,10h1v1h-1zM10,10h1v1h-1zM14,10h1v1h-1zM2,11h3v1h-3zM6,11h1v1h-1zM9,11h1v1h-1zM11,11h3v1h-3zM6,12h1v1h-1zM9,12h1v1h-1zM7,13h2v1h-2z"/><path fill="#bdf2ff" d="M7,2h2v1h-2zM6,3h1v1h-1zM9,3h1v1h-1zM5,4h1v1h-1zM10,4h1v1h-1z"/><path fill="#38cfff" d="M7,3h2v1h-2zM6,4h4v1h-4zM5,5h2v1h-2zM9,5h2v1h-2zM5,6h2v1h-2zM9,6h2v1h-2zM4,7h8v1h-8zM4,8h8v1h-8zM4,9h8v1h-8z"/><path fill="#f1f7fd" d="M7,5h2v1h-2zM7,6h2v1h-2z"/><path fill="#ff7b54" d="M3,8h1v1h-1zM12,8h1v1h-1zM2,9h2v1h-2zM12,9h2v1h-2zM2,10h3v1h-3zM11,10h3v1h-3zM7,12h1v1h-1z"/><path fill="#1668a8" d="M6,10h4v1h-4z"/><path fill="#ffd452" d="M7,11h2v1h-2zM8,12h1v1h-1z"/></svg>',
    search: '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#081524" d="M4,1h6v1h-6zM2,2h2v1h-2zM10,2h2v1h-2zM1,3h1v1h-1zM12,3h1v1h-1zM1,4h1v1h-1zM12,4h1v1h-1zM1,5h1v1h-1zM12,5h1v1h-1zM1,6h1v1h-1zM12,6h1v1h-1zM1,7h1v1h-1zM12,7h1v1h-1zM2,8h2v1h-2zM10,8h3v1h-3zM4,9h6v1h-6zM12,9h1v1h-1zM10,10h1v1h-1zM13,10h1v1h-1zM11,11h1v1h-1zM14,11h1v1h-1zM12,12h1v1h-1zM13,13h2v1h-2z"/><path fill="#bdf2ff" d="M4,2h6v1h-6zM2,3h2v1h-2zM10,3h2v1h-2zM2,4h1v1h-1zM11,4h1v1h-1zM2,5h1v1h-1zM11,5h1v1h-1z"/><path fill="#38cfff" d="M4,3h2v1h-2zM8,3h2v1h-2zM3,4h2v1h-2zM6,4h2v1h-2zM9,4h2v1h-2zM3,5h8v1h-8zM2,6h10v1h-10z"/><path fill="#f1f7fd" d="M6,3h2v1h-2zM5,4h1v1h-1zM8,4h1v1h-1z"/><path fill="#1668a8" d="M2,7h10v1h-10zM4,8h6v1h-6zM10,9h1v1h-1zM11,10h1v1h-1zM12,11h1v1h-1z"/><path fill="#ff7b54" d="M11,9h1v1h-1zM12,10h1v1h-1zM13,11h1v1h-1zM13,12h2v1h-2z"/></svg>',
    bell: '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#081524" d="M7,1h2v1h-2zM5,2h2v1h-2zM9,2h2v1h-2zM4,3h1v1h-1zM11,3h1v1h-1zM3,4h1v1h-1zM12,4h1v1h-1zM3,5h1v1h-1zM12,5h1v1h-1zM3,6h1v1h-1zM12,6h1v1h-1zM2,7h1v1h-1zM13,7h1v1h-1zM2,8h1v1h-1zM13,8h1v1h-1zM1,9h1v1h-1zM14,9h1v1h-1zM1,10h14v1h-14zM6,11h1v1h-1zM9,11h1v1h-1zM7,12h2v1h-2z"/><path fill="#ffd452" d="M7,2h2v1h-2zM5,3h2v1h-2zM9,3h2v1h-2zM4,4h2v1h-2zM10,4h2v1h-2zM4,5h8v1h-8zM4,6h8v1h-8zM3,7h10v1h-10zM3,8h10v1h-10zM7,11h2v1h-2z"/><path fill="#f1f7fd" d="M7,3h2v1h-2zM6,4h4v1h-4z"/><path fill="#ff7b54" d="M2,9h12v1h-12z"/></svg>',
    lock: '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#081524" d="M5,1h6v1h-6zM4,2h1v1h-1zM11,2h1v1h-1zM4,3h1v1h-1zM6,3h4v1h-4zM11,3h1v1h-1zM4,4h1v1h-1zM6,4h1v1h-1zM9,4h1v1h-1zM11,4h1v1h-1zM2,5h12v1h-12zM1,6h1v1h-1zM14,6h1v1h-1zM1,7h1v1h-1zM14,7h1v1h-1zM1,8h1v1h-1zM7,8h2v1h-2zM14,8h1v1h-1zM1,9h1v1h-1zM7,9h2v1h-2zM14,9h1v1h-1zM1,10h1v1h-1zM7,10h2v1h-2zM14,10h1v1h-1zM1,11h1v1h-1zM14,11h1v1h-1zM1,12h14v1h-14z"/><path fill="#bdf2ff" d="M5,2h6v1h-6zM5,3h1v1h-1zM10,3h1v1h-1zM5,4h1v1h-1zM10,4h1v1h-1z"/><path fill="#ffd452" d="M2,6h12v1h-12zM2,7h1v1h-1zM13,7h1v1h-1zM2,8h5v1h-5zM9,8h5v1h-5zM2,9h5v1h-5zM9,9h5v1h-5zM2,10h5v1h-5zM9,10h5v1h-5z"/><path fill="#f1f7fd" d="M3,7h10v1h-10z"/><path fill="#ff7b54" d="M2,11h12v1h-12z"/></svg>',
    send: '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#081524" d="M13,1h2v1h-2zM10,2h2v1h-2zM14,2h1v1h-1zM7,3h2v1h-2zM14,3h1v1h-1zM4,4h2v1h-2zM14,4h1v1h-1zM1,5h2v1h-2zM14,5h1v1h-1zM1,6h1v1h-1zM13,6h1v1h-1zM2,7h3v1h-3zM10,7h1v1h-1zM13,7h1v1h-1zM5,8h3v1h-3zM10,8h1v1h-1zM13,8h1v1h-1zM8,9h1v1h-1zM10,9h1v1h-1zM13,9h1v1h-1zM8,10h1v1h-1zM12,10h1v1h-1zM8,11h1v1h-1zM11,11h1v1h-1zM9,12h2v1h-2z"/><path fill="#bdf2ff" d="M12,2h2v1h-2zM9,3h2v1h-2zM13,3h1v1h-1zM6,4h2v1h-2zM13,4h1v1h-1zM3,5h2v1h-2zM13,5h1v1h-1zM2,6h3v1h-3zM5,7h2v1h-2zM8,8h2v1h-2zM9,9h1v1h-1z"/><path fill="#38cfff" d="M11,3h2v1h-2zM8,4h5v1h-5zM5,5h8v1h-8zM5,6h8v1h-8zM7,7h3v1h-3zM11,7h2v1h-2zM11,8h2v1h-2z"/><path fill="#1668a8" d="M11,9h2v1h-2zM9,10h3v1h-3zM9,11h2v1h-2z"/></svg>',
    menu: '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#081524" d="M1,2h14v1h-14zM1,3h1v1h-1zM14,3h1v1h-1zM1,4h14v1h-14zM1,6h14v1h-14zM1,7h1v1h-1zM14,7h1v1h-1zM1,8h14v1h-14zM1,10h14v1h-14zM1,11h1v1h-1zM14,11h1v1h-1zM1,12h14v1h-14z"/><path fill="#bdf2ff" d="M2,3h12v1h-12z"/><path fill="#38cfff" d="M2,7h12v1h-12z"/><path fill="#ff7b54" d="M2,11h12v1h-12z"/></svg>',
    play: '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#081524" d="M3,1h2v1h-2zM3,2h1v1h-1zM6,2h1v1h-1zM3,3h1v1h-1zM7,3h1v1h-1zM3,4h1v1h-1zM8,4h1v1h-1zM3,5h1v1h-1zM9,5h1v1h-1zM3,6h1v1h-1zM10,6h1v1h-1zM3,7h1v1h-1zM11,7h1v1h-1zM3,8h1v1h-1zM11,8h1v1h-1zM3,9h1v1h-1zM10,9h1v1h-1zM3,10h1v1h-1zM9,10h1v1h-1zM3,11h1v1h-1zM8,11h1v1h-1zM3,12h1v1h-1zM7,12h1v1h-1zM3,13h3v1h-3z"/><path fill="#bdf2ff" d="M4,2h2v1h-2zM4,3h1v1h-1zM4,4h1v1h-1z"/><path fill="#34d399" d="M5,3h2v1h-2zM5,4h3v1h-3zM4,5h5v1h-5zM4,6h2v1h-2zM7,6h3v1h-3zM4,7h2v1h-2zM7,7h4v1h-4zM4,8h7v1h-7zM4,9h6v1h-6z"/><path fill="#f1f7fd" d="M6,6h1v1h-1zM6,7h1v1h-1z"/><path fill="#15803d" d="M4,10h5v1h-5zM4,11h4v1h-4zM4,12h3v1h-3z"/></svg>',
    restart: '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#081524" d="M5,1h6v1h-6zM3,2h2v1h-2zM11,2h2v1h-2zM2,3h1v1h-1zM13,3h1v1h-1zM1,4h1v1h-1zM5,4h6v1h-6zM14,4h1v1h-1zM1,5h1v1h-1zM5,5h1v1h-1zM10,5h1v1h-1zM13,5h2v1h-2zM1,6h1v1h-1zM5,6h1v1h-1zM9,6h2v1h-2zM14,6h1v1h-1zM1,7h1v1h-1zM5,7h1v1h-1zM8,7h1v1h-1zM14,7h1v1h-1zM1,8h1v1h-1zM5,8h1v1h-1zM9,8h5v1h-5zM1,9h1v1h-1zM5,9h1v1h-1zM1,10h1v1h-1zM5,10h1v1h-1zM10,10h4v1h-4zM2,11h1v1h-1zM6,11h4v1h-4zM13,11h1v1h-1zM3,12h2v1h-2zM11,12h2v1h-2zM5,13h6v1h-6z"/><path fill="#bdf2ff" d="M5,2h6v1h-6zM3,3h2v1h-2zM11,3h2v1h-2zM2,4h1v1h-1zM13,4h1v1h-1zM2,5h1v1h-1zM9,7h5v1h-5z"/><path fill="#38cfff" d="M5,3h6v1h-6zM3,4h2v1h-2zM11,4h2v1h-2zM3,5h2v1h-2zM11,5h2v1h-2zM2,6h3v1h-3zM11,6h3v1h-3zM2,7h3v1h-3zM2,8h3v1h-3z"/><path fill="#1668a8" d="M2,9h3v1h-3zM2,10h3v1h-3zM3,11h3v1h-3zM10,11h3v1h-3zM5,12h6v1h-6z"/></svg>',
    stop: '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#081524" d="M2,2h12v1h-12zM1,3h1v1h-1zM14,3h1v1h-1zM1,4h1v1h-1zM14,4h1v1h-1zM1,5h1v1h-1zM14,5h1v1h-1zM1,6h1v1h-1zM14,6h1v1h-1zM1,7h1v1h-1zM14,7h1v1h-1zM1,8h1v1h-1zM14,8h1v1h-1zM1,9h1v1h-1zM14,9h1v1h-1zM1,10h1v1h-1zM14,10h1v1h-1zM1,11h1v1h-1zM14,11h1v1h-1zM2,12h12v1h-12z"/><path fill="#bdf2ff" d="M2,3h12v1h-12zM2,4h1v1h-1zM13,4h1v1h-1z"/><path fill="#f87171" d="M3,4h10v1h-10zM2,5h4v1h-4zM11,5h3v1h-3zM2,6h4v1h-4zM11,6h3v1h-3zM2,7h4v1h-4zM11,7h3v1h-3zM2,8h4v1h-4zM11,8h3v1h-3zM2,9h12v1h-12z"/><path fill="#f1f7fd" d="M6,5h5v1h-5zM6,6h5v1h-5zM6,7h5v1h-5zM6,8h5v1h-5z"/><path fill="#ff7b54" d="M2,10h12v1h-12zM2,11h12v1h-12z"/></svg>',
    trash: '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#081524" d="M5,1h6v1h-6zM2,2h3v1h-3zM11,2h3v1h-3zM1,3h1v1h-1zM14,3h1v1h-1zM2,4h12v1h-12zM3,5h1v1h-1zM12,5h1v1h-1zM3,6h1v1h-1zM6,6h1v1h-1zM9,6h1v1h-1zM12,6h1v1h-1zM3,7h1v1h-1zM6,7h1v1h-1zM9,7h1v1h-1zM12,7h1v1h-1zM3,8h1v1h-1zM6,8h1v1h-1zM9,8h1v1h-1zM12,8h1v1h-1zM3,9h1v1h-1zM6,9h1v1h-1zM9,9h1v1h-1zM12,9h1v1h-1zM3,10h1v1h-1zM6,10h1v1h-1zM9,10h1v1h-1zM12,10h1v1h-1zM3,11h1v1h-1zM13,11h1v1h-1zM3,12h1v1h-1zM13,12h1v1h-1zM4,13h8v1h-8z"/><path fill="#bdf2ff" d="M5,2h6v1h-6z"/><path fill="#ff7b54" d="M2,3h12v1h-12zM4,11h9v1h-9zM4,12h9v1h-9z"/><path fill="#f87171" d="M4,5h8v1h-8zM4,6h1v1h-1zM7,6h1v1h-1zM10,6h1v1h-1zM4,7h1v1h-1zM7,7h1v1h-1zM10,7h1v1h-1zM4,8h1v1h-1zM7,8h1v1h-1zM10,8h1v1h-1zM4,9h1v1h-1zM7,9h1v1h-1zM10,9h1v1h-1zM4,10h1v1h-1zM7,10h1v1h-1zM10,10h1v1h-1z"/><path fill="#f1f7fd" d="M5,6h1v1h-1zM8,6h1v1h-1zM11,6h1v1h-1zM5,7h1v1h-1zM8,7h1v1h-1zM11,7h1v1h-1zM5,8h1v1h-1zM8,8h1v1h-1zM11,8h1v1h-1zM5,9h1v1h-1zM8,9h1v1h-1zM11,9h1v1h-1zM5,10h1v1h-1zM8,10h1v1h-1zM11,10h1v1h-1z"/></svg>',
    edit: '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#081524" d="M11,1h3v1h-3zM10,2h1v1h-1zM14,2h1v1h-1zM9,3h1v1h-1zM14,3h1v1h-1zM8,4h1v1h-1zM13,4h1v1h-1zM7,5h1v1h-1zM12,5h1v1h-1zM6,6h1v1h-1zM11,6h1v1h-1zM5,7h1v1h-1zM10,7h1v1h-1zM4,8h1v1h-1zM9,8h1v1h-1zM3,9h1v1h-1zM8,9h1v1h-1zM2,10h1v1h-1zM7,10h1v1h-1zM2,11h1v1h-1zM6,11h1v1h-1zM1,12h1v1h-1zM4,12h2v1h-2zM1,13h4v1h-4z"/><path fill="#ff7b54" d="M11,2h3v1h-3zM10,3h2v1h-2zM13,3h1v1h-1zM11,4h2v1h-2z"/><path fill="#ffd452" d="M12,3h1v1h-1zM9,4h2v1h-2zM8,5h4v1h-4zM7,6h4v1h-4zM6,7h4v1h-4zM5,8h4v1h-4zM4,9h4v1h-4zM5,10h2v1h-2z"/><path fill="#f1f7fd" d="M3,10h2v1h-2zM3,11h3v1h-3zM2,12h2v1h-2z"/></svg>',
    copy: '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#081524" d="M4,1h10v1h-10zM4,2h1v1h-1zM13,2h1v1h-1zM4,3h1v1h-1zM13,3h1v1h-1zM2,4h7v1h-7zM13,4h1v1h-1zM1,5h1v1h-1zM8,5h1v1h-1zM13,5h1v1h-1zM1,6h1v1h-1zM8,6h1v1h-1zM13,6h1v1h-1zM1,7h1v1h-1zM8,7h1v1h-1zM13,7h1v1h-1zM1,8h1v1h-1zM8,8h1v1h-1zM13,8h1v1h-1zM1,9h1v1h-1zM8,9h6v1h-6zM1,10h1v1h-1zM8,10h1v1h-1zM1,11h1v1h-1zM8,11h1v1h-1zM1,12h8v1h-8z"/><path fill="#bdf2ff" d="M5,2h8v1h-8zM5,3h1v1h-1zM2,5h6v1h-6zM2,6h1v1h-1zM2,7h1v1h-1zM2,8h1v1h-1zM2,9h1v1h-1zM2,10h1v1h-1z"/><path fill="#38cfff" d="M6,3h7v1h-7zM9,4h4v1h-4zM9,5h4v1h-4zM9,6h4v1h-4zM4,7h3v1h-3zM4,9h3v1h-3z"/><path fill="#f1f7fd" d="M3,6h5v1h-5zM3,7h1v1h-1zM7,7h1v1h-1zM3,8h5v1h-5zM3,9h1v1h-1zM7,9h1v1h-1zM3,10h5v1h-5z"/><path fill="#1668a8" d="M9,7h4v1h-4zM9,8h4v1h-4z"/><path fill="#7aa6c4" d="M2,11h6v1h-6z"/></svg>',
    plus: '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#081524" d="M6,1h4v1h-4zM6,2h1v1h-1zM9,2h1v1h-1zM6,3h1v1h-1zM9,3h1v1h-1zM6,4h1v1h-1zM9,4h1v1h-1zM2,5h5v1h-5zM9,5h5v1h-5zM1,6h1v1h-1zM14,6h1v1h-1zM1,7h1v1h-1zM14,7h1v1h-1zM1,8h1v1h-1zM14,8h1v1h-1zM2,9h5v1h-5zM9,9h5v1h-5zM6,10h1v1h-1zM9,10h1v1h-1zM6,11h1v1h-1zM9,11h1v1h-1zM6,12h4v1h-4z"/><path fill="#bdf2ff" d="M7,2h2v1h-2zM2,6h4v1h-4zM10,6h4v1h-4z"/><path fill="#34d399" d="M7,3h2v1h-2zM7,4h2v1h-2zM7,5h2v1h-2zM6,6h4v1h-4zM2,7h5v1h-5zM9,7h5v1h-5zM2,8h12v1h-12z"/><path fill="#f1f7fd" d="M7,7h2v1h-2z"/><path fill="#15803d" d="M7,9h2v1h-2zM7,10h2v1h-2zM7,11h2v1h-2z"/></svg>',
    download: '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#081524" d="M6,1h4v1h-4zM6,2h1v1h-1zM9,2h1v1h-1zM6,3h1v1h-1zM9,3h1v1h-1zM6,4h1v1h-1zM9,4h1v1h-1zM3,5h4v1h-4zM9,5h4v1h-4zM3,6h1v1h-1zM12,6h1v1h-1zM4,7h1v1h-1zM11,7h1v1h-1zM5,8h1v1h-1zM10,8h1v1h-1zM6,9h1v1h-1zM9,9h1v1h-1zM1,10h4v1h-4zM7,10h2v1h-2zM11,10h4v1h-4zM1,11h1v1h-1zM4,11h1v1h-1zM11,11h1v1h-1zM14,11h1v1h-1zM1,12h1v1h-1zM14,12h1v1h-1zM1,13h14v1h-14z"/><path fill="#bdf2ff" d="M7,2h2v1h-2zM4,6h2v1h-2zM10,6h2v1h-2zM2,11h2v1h-2zM12,11h2v1h-2z"/><path fill="#38cfff" d="M7,3h2v1h-2zM7,4h2v1h-2zM7,5h2v1h-2zM6,6h4v1h-4zM5,7h6v1h-6zM6,8h4v1h-4z"/><path fill="#1668a8" d="M7,9h2v1h-2zM2,12h12v1h-12z"/></svg>',
    upload: '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#081524" d="M7,1h2v1h-2zM6,2h1v1h-1zM9,2h1v1h-1zM5,3h1v1h-1zM10,3h1v1h-1zM4,4h1v1h-1zM11,4h1v1h-1zM3,5h1v1h-1zM12,5h1v1h-1zM3,6h4v1h-4zM9,6h4v1h-4zM6,7h1v1h-1zM9,7h1v1h-1zM6,8h1v1h-1zM9,8h1v1h-1zM6,9h1v1h-1zM9,9h1v1h-1zM1,10h4v1h-4zM7,10h2v1h-2zM11,10h4v1h-4zM1,11h1v1h-1zM4,11h1v1h-1zM11,11h1v1h-1zM14,11h1v1h-1zM1,12h1v1h-1zM14,12h1v1h-1zM1,13h14v1h-14z"/><path fill="#bdf2ff" d="M7,2h2v1h-2zM6,3h1v1h-1zM9,3h1v1h-1zM5,4h1v1h-1zM10,4h1v1h-1zM2,11h2v1h-2zM12,11h2v1h-2z"/><path fill="#38cfff" d="M7,3h2v1h-2zM6,4h4v1h-4zM4,5h8v1h-8zM7,6h2v1h-2zM7,7h2v1h-2zM7,8h2v1h-2z"/><path fill="#1668a8" d="M7,9h2v1h-2zM2,12h12v1h-12z"/></svg>',
    warning: '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#081524" d="M7,1h2v1h-2zM6,2h1v1h-1zM9,2h1v1h-1zM5,3h1v1h-1zM10,3h1v1h-1zM4,4h1v1h-1zM11,4h1v1h-1zM4,5h1v1h-1zM7,5h2v1h-2zM11,5h1v1h-1zM3,6h1v1h-1zM7,6h2v1h-2zM12,6h1v1h-1zM3,7h1v1h-1zM7,7h2v1h-2zM12,7h1v1h-1zM2,8h1v1h-1zM7,8h2v1h-2zM13,8h1v1h-1zM2,9h1v1h-1zM13,9h1v1h-1zM1,10h1v1h-1zM7,10h2v1h-2zM14,10h1v1h-1zM1,11h1v1h-1zM7,11h2v1h-2zM14,11h1v1h-1zM1,12h1v1h-1zM14,12h1v1h-1zM1,13h14v1h-14z"/><path fill="#ffd452" d="M7,2h2v1h-2zM6,3h1v1h-1zM9,3h1v1h-1zM5,4h6v1h-6zM5,5h2v1h-2zM9,5h2v1h-2zM4,6h3v1h-3zM9,6h3v1h-3zM4,7h3v1h-3zM9,7h3v1h-3zM3,8h4v1h-4zM9,8h4v1h-4zM3,9h10v1h-10zM2,10h5v1h-5zM9,10h5v1h-5z"/><path fill="#f1f7fd" d="M7,3h2v1h-2z"/><path fill="#ff7b54" d="M2,11h5v1h-5zM9,11h5v1h-5zM2,12h12v1h-12z"/></svg>',
    check: '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#081524" d="M4,1h8v1h-8zM2,2h2v1h-2zM12,2h2v1h-2zM1,3h1v1h-1zM14,3h1v1h-1zM1,4h1v1h-1zM14,4h1v1h-1zM1,5h1v1h-1zM14,5h1v1h-1zM1,6h1v1h-1zM14,6h1v1h-1zM1,7h1v1h-1zM14,7h1v1h-1zM1,8h1v1h-1zM14,8h1v1h-1zM1,9h1v1h-1zM14,9h1v1h-1zM1,10h1v1h-1zM14,10h1v1h-1zM2,11h2v1h-2zM12,11h2v1h-2zM4,12h8v1h-8z"/><path fill="#34d399" d="M4,2h8v1h-8zM2,3h2v1h-2zM12,3h2v1h-2zM2,4h1v1h-1zM4,4h10v1h-10zM2,5h8v1h-8zM12,5h2v1h-2zM2,6h7v1h-7zM11,6h3v1h-3zM2,7h2v1h-2zM6,7h2v1h-2zM10,7h4v1h-4zM2,8h3v1h-3zM9,8h5v1h-5zM2,9h4v1h-4zM8,9h6v1h-6z"/><path fill="#bdf2ff" d="M4,3h8v1h-8zM3,4h1v1h-1z"/><path fill="#f1f7fd" d="M10,5h2v1h-2zM9,6h2v1h-2zM4,7h2v1h-2zM8,7h2v1h-2zM5,8h4v1h-4zM6,9h2v1h-2z"/><path fill="#15803d" d="M2,10h12v1h-12zM4,11h8v1h-8z"/></svg>',
    close: '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#081524" d="M2,1h4v1h-4zM10,1h4v1h-4zM1,2h1v1h-1zM6,2h1v1h-1zM9,2h1v1h-1zM14,2h1v1h-1zM1,3h1v1h-1zM6,3h1v1h-1zM9,3h1v1h-1zM14,3h1v1h-1zM2,4h1v1h-1zM7,4h2v1h-2zM13,4h1v1h-1zM3,5h1v1h-1zM12,5h1v1h-1zM4,6h1v1h-1zM11,6h1v1h-1zM4,7h1v1h-1zM11,7h1v1h-1zM3,8h1v1h-1zM12,8h1v1h-1zM2,9h1v1h-1zM7,9h2v1h-2zM13,9h1v1h-1zM1,10h1v1h-1zM7,10h2v1h-2zM14,10h1v1h-1zM1,11h1v1h-1zM6,11h1v1h-1zM9,11h1v1h-1zM14,11h1v1h-1zM2,12h4v1h-4zM10,12h4v1h-4z"/><path fill="#bdf2ff" d="M2,2h2v1h-2zM12,2h2v1h-2zM2,3h1v1h-1zM13,3h1v1h-1z"/><path fill="#f87171" d="M4,2h2v1h-2zM10,2h2v1h-2zM3,3h3v1h-3zM10,3h3v1h-3zM3,4h4v1h-4zM9,4h4v1h-4zM4,5h8v1h-8zM5,6h2v1h-2zM9,6h2v1h-2zM5,7h2v1h-2zM9,7h2v1h-2zM4,8h8v1h-8z"/><path fill="#f1f7fd" d="M7,6h2v1h-2zM7,7h2v1h-2z"/><path fill="#ff7b54" d="M3,9h4v1h-4zM9,9h4v1h-4zM2,10h5v1h-5zM9,10h5v1h-5zM2,11h4v1h-4zM10,11h4v1h-4z"/></svg>',
    eye: '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#081524" d="M4,2h8v1h-8zM2,3h2v1h-2zM12,3h2v1h-2zM1,4h1v1h-1zM14,4h1v1h-1zM1,5h1v1h-1zM14,5h1v1h-1zM1,6h1v1h-1zM5,6h6v1h-6zM14,6h1v1h-1zM1,7h1v1h-1zM5,7h1v1h-1zM8,7h3v1h-3zM14,7h1v1h-1zM1,8h1v1h-1zM5,8h6v1h-6zM14,8h1v1h-1zM1,9h1v1h-1zM14,9h1v1h-1zM2,10h2v1h-2zM12,10h2v1h-2zM4,11h8v1h-8z"/><path fill="#bdf2ff" d="M4,3h8v1h-8zM2,4h2v1h-2zM12,4h2v1h-2z"/><path fill="#f1f7fd" d="M4,4h8v1h-8zM2,5h2v1h-2zM12,5h2v1h-2zM2,6h1v1h-1zM13,6h1v1h-1zM2,7h1v1h-1zM6,7h2v1h-2zM13,7h1v1h-1zM2,8h1v1h-1zM13,8h1v1h-1zM2,9h2v1h-2zM12,9h2v1h-2z"/><path fill="#38cfff" d="M4,5h8v1h-8zM3,6h2v1h-2zM11,6h2v1h-2zM3,7h2v1h-2zM11,7h2v1h-2zM3,8h2v1h-2zM11,8h2v1h-2z"/><path fill="#1668a8" d="M4,9h8v1h-8zM4,10h8v1h-8z"/></svg>',
    chevron: '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#081524" d="M4,2h3v1h-3zM4,3h1v1h-1zM7,3h1v1h-1zM5,4h1v1h-1zM9,4h1v1h-1zM6,5h1v1h-1zM10,5h1v1h-1zM7,6h1v1h-1zM11,6h1v1h-1zM8,7h1v1h-1zM11,7h1v1h-1zM7,8h1v1h-1zM10,8h1v1h-1zM6,9h1v1h-1zM9,9h1v1h-1zM5,10h1v1h-1zM8,10h1v1h-1zM4,11h1v1h-1zM7,11h1v1h-1zM4,12h3v1h-3z"/><path fill="#bdf2ff" d="M5,3h2v1h-2zM6,4h1v1h-1zM7,5h1v1h-1zM8,6h1v1h-1z"/><path fill="#38cfff" d="M7,4h2v1h-2zM8,5h2v1h-2zM9,6h2v1h-2zM9,7h2v1h-2z"/><path fill="#1668a8" d="M8,8h2v1h-2zM7,9h2v1h-2zM6,10h2v1h-2zM5,11h2v1h-2z"/></svg>',
    external: '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#081524" d="M8,1h7v1h-7zM8,2h1v1h-1zM14,2h1v1h-1zM8,3h3v1h-3zM14,3h1v1h-1zM1,4h7v1h-7zM10,4h1v1h-1zM14,4h1v1h-1zM1,5h1v1h-1zM7,5h1v1h-1zM9,5h1v1h-1zM12,5h1v1h-1zM14,5h1v1h-1zM1,6h1v1h-1zM7,6h2v1h-2zM11,6h1v1h-1zM13,6h2v1h-2zM1,7h1v1h-1zM7,7h1v1h-1zM10,7h1v1h-1zM1,8h1v1h-1zM10,8h1v1h-1zM1,9h1v1h-1zM10,9h1v1h-1zM1,10h1v1h-1zM10,10h1v1h-1zM1,11h10v1h-10z"/><path fill="#bdf2ff" d="M9,2h5v1h-5zM13,3h1v1h-1zM13,4h1v1h-1zM2,5h5v1h-5zM2,6h1v1h-1zM2,7h1v1h-1zM2,8h1v1h-1zM2,9h1v1h-1z"/><path fill="#38cfff" d="M11,3h2v1h-2zM11,4h2v1h-2zM10,5h2v1h-2zM13,5h1v1h-1zM9,6h2v1h-2zM8,7h2v1h-2z"/><path fill="#1668a8" d="M3,6h4v1h-4zM3,7h4v1h-4zM3,8h7v1h-7zM3,9h7v1h-7zM2,10h8v1h-8z"/></svg>',
    code: '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#081524" d="M6,2h2v1h-2zM10,2h2v1h-2zM4,3h2v1h-2zM8,3h1v1h-1zM10,3h1v1h-1zM12,3h1v1h-1zM3,4h1v1h-1zM7,4h1v1h-1zM9,4h1v1h-1zM12,4h1v1h-1zM2,5h1v1h-1zM6,5h1v1h-1zM9,5h1v1h-1zM12,5h1v1h-1zM1,6h1v1h-1zM5,6h1v1h-1zM8,6h1v1h-1zM11,6h1v1h-1zM13,6h2v1h-2zM2,7h1v1h-1zM5,7h1v1h-1zM8,7h1v1h-1zM10,7h1v1h-1zM12,7h1v1h-1zM15,7h1v1h-1zM3,8h1v1h-1zM5,8h1v1h-1zM7,8h1v1h-1zM9,8h1v1h-1zM11,8h1v1h-1zM15,8h1v1h-1zM4,9h2v1h-2zM7,9h1v1h-1zM9,9h1v1h-1zM11,9h1v1h-1zM14,9h1v1h-1zM7,10h2v1h-2zM10,10h1v1h-1zM13,10h1v1h-1zM9,11h1v1h-1zM12,11h1v1h-1zM9,12h3v1h-3z"/><path fill="#bdf2ff" d="M6,3h2v1h-2zM4,4h2v1h-2zM3,5h1v1h-1zM2,6h1v1h-1zM13,7h2v1h-2zM12,8h1v1h-1z"/><path fill="#38cfff" d="M11,3h1v1h-1zM6,4h1v1h-1zM10,4h2v1h-2zM4,5h2v1h-2zM10,5h2v1h-2zM3,6h2v1h-2zM9,6h2v1h-2zM3,7h2v1h-2zM9,7h1v1h-1zM4,8h1v1h-1zM8,8h1v1h-1zM13,8h2v1h-2zM8,9h1v1h-1zM12,9h2v1h-2z"/><path fill="#1668a8" d="M11,10h2v1h-2zM10,11h2v1h-2z"/></svg>',
    game_mc: '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#081524" d="M1,1h14v1h-14zM1,2h1v1h-1zM14,2h1v1h-1zM1,3h1v1h-1zM14,3h1v1h-1zM1,4h1v1h-1zM14,4h1v1h-1zM1,5h1v1h-1zM14,5h1v1h-1zM1,6h1v1h-1zM14,6h1v1h-1zM1,7h1v1h-1zM14,7h1v1h-1zM1,8h1v1h-1zM5,8h2v1h-2zM14,8h1v1h-1zM1,9h1v1h-1zM10,9h2v1h-2zM14,9h1v1h-1zM1,10h1v1h-1zM14,10h1v1h-1zM1,11h1v1h-1zM4,11h2v1h-2zM14,11h1v1h-1zM1,12h1v1h-1zM14,12h1v1h-1zM1,13h14v1h-14z"/><path fill="#34d399" d="M2,2h12v1h-12zM2,3h2v1h-2zM5,3h2v1h-2zM8,3h2v1h-2zM11,3h3v1h-3zM2,4h3v1h-3zM6,4h3v1h-3zM10,4h4v1h-4zM4,5h1v1h-1zM8,5h2v1h-2z"/><path fill="#bdf2ff" d="M4,3h1v1h-1zM7,3h1v1h-1zM10,3h1v1h-1z"/><path fill="#15803d" d="M5,4h1v1h-1zM9,4h1v1h-1zM2,5h2v1h-2zM5,5h3v1h-3zM10,5h4v1h-4zM4,6h1v1h-1zM9,6h1v1h-1zM12,6h2v1h-2z"/><path fill="#8b5a2b" d="M2,6h2v1h-2zM5,6h4v1h-4zM10,6h2v1h-2zM2,7h12v1h-12zM2,8h3v1h-3zM7,8h7v1h-7zM2,9h8v1h-8zM12,9h2v1h-2zM2,10h12v1h-12zM2,11h2v1h-2zM6,11h8v1h-8zM2,12h12v1h-12z"/></svg>',
    game_js: '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#081524" d="M1,1h14v1h-14zM1,2h1v1h-1zM14,2h1v1h-1zM1,3h1v1h-1zM14,3h1v1h-1zM1,4h1v1h-1zM14,4h1v1h-1zM1,5h1v1h-1zM14,5h1v1h-1zM1,6h1v1h-1zM6,6h1v1h-1zM9,6h4v1h-4zM14,6h1v1h-1zM1,7h1v1h-1zM6,7h1v1h-1zM9,7h1v1h-1zM14,7h1v1h-1zM1,8h1v1h-1zM6,8h1v1h-1zM9,8h4v1h-4zM14,8h1v1h-1zM1,9h1v1h-1zM4,9h1v1h-1zM6,9h1v1h-1zM12,9h1v1h-1zM14,9h1v1h-1zM1,10h1v1h-1zM4,10h3v1h-3zM9,10h4v1h-4zM14,10h1v1h-1zM1,11h1v1h-1zM14,11h1v1h-1zM1,12h14v1h-14z"/><path fill="#ffd452" d="M2,2h12v1h-12zM2,3h2v1h-2zM12,3h2v1h-2zM2,4h12v1h-12zM2,5h12v1h-12zM2,6h4v1h-4zM7,6h2v1h-2zM13,6h1v1h-1zM2,7h4v1h-4zM7,7h2v1h-2zM10,7h4v1h-4zM2,8h4v1h-4zM7,8h2v1h-2zM13,8h1v1h-1zM2,9h2v1h-2zM5,9h1v1h-1zM7,9h5v1h-5zM13,9h1v1h-1zM2,10h2v1h-2zM7,10h2v1h-2zM13,10h1v1h-1z"/><path fill="#f1f7fd" d="M4,3h8v1h-8z"/><path fill="#ff7b54" d="M2,11h12v1h-12z"/></svg>',
    game_py: '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#081524" d="M4,1h8v1h-8zM3,2h1v1h-1zM12,2h1v1h-1zM3,3h1v1h-1zM12,3h1v1h-1zM3,4h1v1h-1zM12,4h1v1h-1zM1,5h6v1h-6zM12,5h1v1h-1zM1,6h1v1h-1zM12,6h3v1h-3zM1,7h1v1h-1zM6,7h4v1h-4zM14,7h1v1h-1zM1,8h1v1h-1zM6,8h1v1h-1zM14,8h1v1h-1zM1,9h5v1h-5zM14,9h1v1h-1zM5,10h1v1h-1zM14,10h1v1h-1zM5,11h1v1h-1zM14,11h2v1h-2zM6,12h8v1h-8z"/><path fill="#bdf2ff" d="M4,2h8v1h-8zM4,3h1v1h-1z"/><path fill="#f1f7fd" d="M5,3h2v1h-2zM10,10h2v1h-2z"/><path fill="#38cfff" d="M7,3h5v1h-5zM4,4h8v1h-8zM7,5h5v1h-5zM2,6h10v1h-10zM2,7h4v1h-4z"/><path fill="#ffd452" d="M10,7h4v1h-4zM7,8h7v1h-7zM6,9h8v1h-8zM6,10h4v1h-4zM12,10h2v1h-2z"/><path fill="#1668a8" d="M2,8h4v1h-4z"/><path fill="#ff7b54" d="M6,11h8v1h-8z"/></svg>',
    game_fps: '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#081524" d="M7,1h2v1h-2zM5,2h2v1h-2zM9,2h2v1h-2zM3,3h2v1h-2zM11,3h2v1h-2zM2,4h1v1h-1zM6,4h4v1h-4zM13,4h1v1h-1zM1,5h1v1h-1zM5,5h1v1h-1zM10,5h1v1h-1zM13,5h1v1h-1zM1,6h1v1h-1zM4,6h1v1h-1zM7,6h2v1h-2zM11,6h1v1h-1zM13,6h1v1h-1zM0,7h2v1h-2zM4,7h1v1h-1zM6,7h4v1h-4zM11,7h1v1h-1zM13,7h3v1h-3zM1,8h1v1h-1zM4,8h1v1h-1zM7,8h2v1h-2zM11,8h1v1h-1zM13,8h1v1h-1zM1,9h1v1h-1zM5,9h1v1h-1zM10,9h1v1h-1zM13,9h1v1h-1zM2,10h1v1h-1zM6,10h4v1h-4zM13,10h1v1h-1zM3,11h2v1h-2zM11,11h2v1h-2zM5,12h2v1h-2zM9,12h2v1h-2zM7,13h2v1h-2z"/><path fill="#ff7b54" d="M7,2h2v1h-2zM5,3h2v1h-2zM9,3h2v1h-2zM3,4h2v1h-2zM11,4h2v1h-2zM2,5h2v1h-2zM12,5h1v1h-1zM2,6h2v1h-2zM12,6h1v1h-1zM2,7h2v1h-2zM12,7h1v1h-1zM2,8h2v1h-2zM12,8h1v1h-1zM2,9h2v1h-2zM12,9h1v1h-1zM3,10h2v1h-2zM11,10h2v1h-2zM5,11h6v1h-6zM7,12h2v1h-2z"/><path fill="#ffd452" d="M7,3h2v1h-2zM5,4h1v1h-1zM10,4h1v1h-1zM4,5h1v1h-1zM11,5h1v1h-1zM4,9h1v1h-1zM11,9h1v1h-1zM5,10h1v1h-1zM10,10h1v1h-1z"/><path fill="#f1f7fd" d="M6,5h4v1h-4zM5,6h2v1h-2zM9,6h2v1h-2zM5,7h1v1h-1zM10,7h1v1h-1zM5,8h2v1h-2zM9,8h2v1h-2zM6,9h4v1h-4z"/></svg>',
    game_web: '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#081524" d="M1,1h14v1h-14zM1,2h1v1h-1zM7,2h6v1h-6zM14,2h1v1h-1zM1,3h14v1h-14zM1,4h1v1h-1zM14,4h1v1h-1zM1,5h1v1h-1zM14,5h1v1h-1zM1,6h1v1h-1zM14,6h1v1h-1zM1,7h1v1h-1zM14,7h1v1h-1zM1,8h1v1h-1zM14,8h1v1h-1zM1,9h1v1h-1zM14,9h1v1h-1zM1,10h1v1h-1zM14,10h1v1h-1zM1,11h1v1h-1zM14,11h1v1h-1zM1,12h14v1h-14z"/><path fill="#ff7b54" d="M2,2h2v1h-2z"/><path fill="#ffd452" d="M4,2h1v1h-1z"/><path fill="#34d399" d="M5,2h2v1h-2zM4,8h8v1h-8zM4,9h8v1h-8z"/><path fill="#bdf2ff" d="M13,2h1v1h-1zM2,4h12v1h-12zM2,5h1v1h-1zM2,6h1v1h-1z"/><path fill="#38cfff" d="M3,5h2v1h-2zM7,5h4v1h-4zM13,5h1v1h-1zM3,6h1v1h-1zM5,6h2v1h-2zM8,6h2v1h-2zM11,6h2v1h-2zM2,7h12v1h-12zM2,8h2v1h-2zM12,8h2v1h-2zM2,9h2v1h-2zM12,9h2v1h-2z"/><path fill="#f1f7fd" d="M5,5h2v1h-2zM11,5h2v1h-2zM4,6h1v1h-1zM7,6h1v1h-1zM10,6h1v1h-1zM13,6h1v1h-1z"/><path fill="#1668a8" d="M2,10h12v1h-12zM2,11h12v1h-12z"/></svg>',
    dot: '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#081524" d="M5,4h6v1h-6zM4,5h1v1h-1zM11,5h1v1h-1zM4,6h1v1h-1zM11,6h1v1h-1zM4,7h1v1h-1zM11,7h1v1h-1zM4,8h1v1h-1zM11,8h1v1h-1zM5,9h6v1h-6z"/><path fill="#bdf2ff" d="M5,5h6v1h-6zM5,6h1v1h-1zM10,6h1v1h-1z"/><path fill="#38cfff" d="M6,6h4v1h-4zM5,7h6v1h-6z"/><path fill="#1668a8" d="M5,8h6v1h-6z"/></svg>',
    star: '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#081524" d="M7,1h2v1h-2zM6,2h1v1h-1zM9,2h1v1h-1zM6,3h1v1h-1zM9,3h1v1h-1zM5,4h1v1h-1zM10,4h1v1h-1zM1,5h5v1h-5zM10,5h5v1h-5zM1,6h1v1h-1zM14,6h1v1h-1zM2,7h1v1h-1zM13,7h1v1h-1zM3,8h1v1h-1zM12,8h1v1h-1zM4,9h1v1h-1zM11,9h1v1h-1zM3,10h1v1h-1zM6,10h4v1h-4zM12,10h1v1h-1zM3,11h1v1h-1zM5,11h1v1h-1zM10,11h1v1h-1zM12,11h1v1h-1zM2,12h1v1h-1zM5,12h1v1h-1zM10,12h1v1h-1zM13,12h1v1h-1zM2,13h3v1h-3zM11,13h3v1h-3z"/><path fill="#bdf2ff" d="M7,2h2v1h-2zM7,3h1v1h-1zM6,4h1v1h-1zM9,4h1v1h-1zM2,6h3v1h-3zM11,6h3v1h-3z"/><path fill="#f1f7fd" d="M8,3h1v1h-1z"/><path fill="#38cfff" d="M7,4h2v1h-2zM6,5h4v1h-4zM5,6h6v1h-6zM3,7h10v1h-10zM4,8h8v1h-8zM5,9h6v1h-6zM4,10h2v1h-2zM10,10h2v1h-2zM4,11h1v1h-1zM11,11h1v1h-1z"/><path fill="#1668a8" d="M3,12h2v1h-2zM11,12h2v1h-2z"/></svg>',
    star_filled: '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#081524" d="M7,1h2v1h-2zM6,2h1v1h-1zM9,2h1v1h-1zM6,3h1v1h-1zM9,3h1v1h-1zM5,4h1v1h-1zM10,4h1v1h-1zM1,5h5v1h-5zM10,5h5v1h-5zM1,6h1v1h-1zM14,6h1v1h-1zM2,7h1v1h-1zM13,7h1v1h-1zM3,8h1v1h-1zM12,8h1v1h-1zM4,9h1v1h-1zM11,9h1v1h-1zM3,10h1v1h-1zM6,10h4v1h-4zM12,10h1v1h-1zM3,11h1v1h-1zM5,11h1v1h-1zM10,11h1v1h-1zM12,11h1v1h-1zM2,12h1v1h-1zM5,12h1v1h-1zM10,12h1v1h-1zM13,12h1v1h-1zM2,13h3v1h-3zM11,13h3v1h-3z"/><path fill="#ffd452" d="M7,2h2v1h-2zM7,3h1v1h-1zM6,4h4v1h-4zM6,5h4v1h-4zM2,6h3v1h-3zM11,6h3v1h-3zM3,7h10v1h-10zM4,8h8v1h-8zM5,9h6v1h-6zM4,10h2v1h-2zM10,10h2v1h-2zM4,11h1v1h-1zM11,11h1v1h-1z"/><path fill="#f1f7fd" d="M8,3h1v1h-1zM5,6h6v1h-6z"/><path fill="#ff7b54" d="M3,12h2v1h-2zM11,12h2v1h-2z"/></svg>',
    help: '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#081524" d="M4,1h8v1h-8zM2,2h2v1h-2zM12,2h2v1h-2zM1,3h1v1h-1zM14,3h1v1h-1zM1,4h1v1h-1zM14,4h1v1h-1zM1,5h1v1h-1zM6,5h4v1h-4zM14,5h1v1h-1zM1,6h1v1h-1zM5,6h1v1h-1zM10,6h1v1h-1zM14,6h1v1h-1zM1,7h1v1h-1zM6,7h1v1h-1zM9,7h1v1h-1zM14,7h1v1h-1zM1,8h1v1h-1zM7,8h1v1h-1zM14,8h1v1h-1zM1,9h1v1h-1zM14,9h1v1h-1zM1,10h1v1h-1zM8,10h2v1h-2zM14,10h1v1h-1zM1,11h1v1h-1zM14,11h1v1h-1zM2,12h2v1h-2zM12,12h2v1h-2zM4,13h8v1h-8z"/><path fill="#bdf2ff" d="M4,2h8v1h-8zM2,3h2v1h-2zM12,3h2v1h-2zM2,4h1v1h-1zM13,4h1v1h-1z"/><path fill="#38cfff" d="M4,3h8v1h-8zM3,4h2v1h-2zM11,4h2v1h-2zM2,5h2v1h-2zM12,5h2v1h-2zM2,6h3v1h-3zM13,6h1v1h-1zM2,7h4v1h-4zM12,7h2v1h-2zM2,8h5v1h-5zM10,8h4v1h-4zM2,9h6v1h-6zM10,9h4v1h-4z"/><path fill="#f1f7fd" d="M5,4h6v1h-6zM4,5h2v1h-2zM10,5h2v1h-2zM11,6h2v1h-2zM10,7h2v1h-2zM8,8h2v1h-2zM8,9h2v1h-2zM8,11h2v1h-2z"/><path fill="#1668a8" d="M2,10h6v1h-6zM10,10h4v1h-4zM2,11h6v1h-6zM10,11h4v1h-4zM4,12h8v1h-8z"/></svg>',
    reply: '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#081524" d="M6,2h2v1h-2zM5,3h1v1h-1zM8,3h1v1h-1zM4,4h1v1h-1zM8,4h1v1h-1zM3,5h1v1h-1zM8,5h5v1h-5zM2,6h1v1h-1zM12,6h2v1h-2zM1,7h1v1h-1zM14,7h1v1h-1zM2,8h1v1h-1zM14,8h1v1h-1zM3,9h1v1h-1zM8,9h3v1h-3zM14,9h1v1h-1zM4,10h1v1h-1zM7,10h1v1h-1zM11,10h1v1h-1zM14,10h1v1h-1zM5,11h2v1h-2zM11,11h1v1h-1zM14,11h1v1h-1zM10,12h1v1h-1zM13,12h1v1h-1zM10,13h3v1h-3z"/><path fill="#bdf2ff" d="M6,3h2v1h-2zM5,4h1v1h-1zM4,5h1v1h-1zM3,6h1v1h-1zM2,7h1v1h-1zM13,7h1v1h-1z"/><path fill="#38cfff" d="M6,4h2v1h-2zM5,5h3v1h-3zM4,6h8v1h-8zM3,7h10v1h-10zM3,8h11v1h-11zM11,9h3v1h-3zM12,10h2v1h-2z"/><path fill="#1668a8" d="M4,9h4v1h-4zM5,10h2v1h-2zM12,11h2v1h-2zM11,12h2v1h-2z"/></svg>',
    zen: '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#081524" d="M1,1h5v1h-5zM10,1h5v1h-5zM1,2h1v1h-1zM5,2h1v1h-1zM10,2h1v1h-1zM14,2h1v1h-1zM1,3h1v1h-1zM5,3h1v1h-1zM10,3h1v1h-1zM14,3h1v1h-1zM1,4h1v1h-1zM3,4h1v1h-1zM12,4h1v1h-1zM14,4h1v1h-1zM1,5h2v1h-2zM13,5h2v1h-2zM5,6h6v1h-6zM4,7h1v1h-1zM11,7h1v1h-1zM4,8h1v1h-1zM11,8h1v1h-1zM4,9h1v1h-1zM11,9h1v1h-1zM1,10h2v1h-2zM5,10h6v1h-6zM13,10h2v1h-2zM1,11h1v1h-1zM3,11h1v1h-1zM12,11h1v1h-1zM14,11h1v1h-1zM1,12h1v1h-1zM4,12h1v1h-1zM11,12h1v1h-1zM14,12h1v1h-1zM1,13h1v1h-1zM5,13h1v1h-1zM10,13h1v1h-1zM14,13h1v1h-1zM1,14h5v1h-5zM10,14h5v1h-5z"/><path fill="#bdf2ff" d="M2,2h3v1h-3zM11,2h3v1h-3zM2,3h1v1h-1zM13,3h1v1h-1zM5,7h6v1h-6zM5,8h1v1h-1zM10,8h1v1h-1z"/><path fill="#38cfff" d="M3,3h2v1h-2zM11,3h2v1h-2zM2,4h1v1h-1zM13,4h1v1h-1zM6,8h4v1h-4zM2,11h1v1h-1zM13,11h1v1h-1z"/><path fill="#1668a8" d="M5,9h6v1h-6zM2,12h2v1h-2zM12,12h2v1h-2zM2,13h3v1h-3zM11,13h3v1h-3z"/></svg>',
    sound: '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#081524" d="M7,1h2v1h-2zM6,2h1v1h-1zM9,2h1v1h-1zM12,2h2v1h-2zM5,3h1v1h-1zM9,3h1v1h-1zM13,3h2v1h-2zM2,4h4v1h-4zM9,4h1v1h-1zM11,4h2v1h-2zM14,4h2v1h-2zM1,5h1v1h-1zM9,5h1v1h-1zM12,5h1v1h-1zM15,5h1v1h-1zM1,6h1v1h-1zM9,6h1v1h-1zM12,6h1v1h-1zM15,6h1v1h-1zM1,7h1v1h-1zM9,7h1v1h-1zM12,7h1v1h-1zM15,7h1v1h-1zM1,8h1v1h-1zM9,8h1v1h-1zM12,8h1v1h-1zM15,8h1v1h-1zM1,9h1v1h-1zM9,9h1v1h-1zM12,9h1v1h-1zM15,9h1v1h-1zM2,10h4v1h-4zM9,10h1v1h-1zM11,10h2v1h-2zM14,10h2v1h-2zM5,11h1v1h-1zM9,11h1v1h-1zM13,11h2v1h-2zM6,12h1v1h-1zM9,12h1v1h-1zM12,12h2v1h-2zM7,13h2v1h-2z"/><path fill="#bdf2ff" d="M7,2h2v1h-2zM6,3h1v1h-1zM2,5h3v1h-3zM2,6h1v1h-1z"/><path fill="#38cfff" d="M7,3h2v1h-2zM6,4h3v1h-3zM5,5h4v1h-4zM3,6h6v1h-6zM2,7h7v1h-7zM2,8h7v1h-7z"/><path fill="#1668a8" d="M2,9h7v1h-7zM6,10h3v1h-3zM6,11h3v1h-3zM7,12h2v1h-2z"/></svg>'
  };

  const DEFAULTS = {
    brandLeft: 'ASTRA',
    brandRight: 'THEME',
    brandSubtitle: 'Cyber Ocean Glass • Retro 16-Bit',
    announcement: '',
    supportDiscord: '',
    supportWhatsapp: '',
    supportDocs: '',
    chatEnabled: true,
    chatTitle: 'Global Chat',
    chatSubtitle: 'Diskusi langsung antar pengguna panel',
    chatRules: '1. Gunakan bahasa yang sopan.\n2. Dilarang spam atau promosi ilegal.\n3. Jangan bagikan password / API key.',
    preset: 'cyber-ocean',
    primary: '#38cfff',
    secondary: '#ff7b54',
    bg1: '#0b3c6b',
    bg2: '#051c33',
    surfaceHex: '#0c243e',
    inkHex: '#071322',
    text: '#f1f7fd',
    muted: '#9ec8e4',
    blur: 16,
    opacity: 64,
    radius: 14,
    bgMode: 'anime-svg',
    bgUrl: '',
    bgOverlay: 34,
    retroIcons: true,
    cyberCharts: true,
    showQuickActions: true,
    showQuickSearch: true,
    showPixelAvatar: true,
    showTopbar: true,
    showSidebar: true,
    serverGrid: true,
    showClock: true,
    showPing: true,
    glass: true,
    manga: true,
    retro: false,
    bubbles: false,
    protectContext: false,
    customCss: '',
    requirePin: false,
    pinHash: ''
  };

  const PRESETS = {
    'cyber-ocean': {
      brandSubtitle: 'Cyber Ocean Glass • Retro 16-Bit',
      primary: '#38cfff', secondary: '#ff7b54',
      bg1: '#0b3c6b', bg2: '#051c33', surfaceHex: '#0c243e', inkHex: '#071322',
      text: '#f1f7fd', muted: '#9ec8e4', blur: 16, opacity: 64, radius: 14, bgMode: 'anime-svg', bgOverlay: 34,
      glass: true, manga: true, retro: false, bubbles: false
    },
    'retro-sunset': {
      brandSubtitle: 'Retro Sunset Ocean Arcade',
      primary: '#38bdf8', secondary: '#ff7b54',
      bg1: '#151942', bg2: '#2a1842', surfaceHex: '#18244a', inkHex: '#080c1f',
      text: '#f6f2ff', muted: '#b5c2ef', blur: 12, opacity: 66, radius: 12, bgMode: 'anime-svg', bgOverlay: 38,
      glass: true, manga: true, retro: true, bubbles: false
    },
    'deep-minimal': {
      brandSubtitle: 'Deep Minimalist Sea',
      primary: '#2dd4bf', secondary: '#38bdf8',
      bg1: '#031a2c', bg2: '#020c16', surfaceHex: '#0a2238', inkHex: '#04101c',
      text: '#e8f6fc', muted: '#8bb4cc', blur: 18, opacity: 66, radius: 16, bgMode: 'gradient', bgOverlay: 36,
      glass: true, manga: false, retro: false, bubbles: false
    },
    'manga-ink': {
      brandSubtitle: 'High-Contrast Manga Ink',
      primary: '#22d3ee', secondary: '#facc15',
      bg1: '#061b30', bg2: '#020a14', surfaceHex: '#0b253d', inkHex: '#000000',
      text: '#ffffff', muted: '#8dddf8', blur: 8, opacity: 78, radius: 10, bgMode: 'anime-svg', bgOverlay: 44,
      glass: true, manga: true, retro: false, bubbles: false
    },
    'coral-breeze': {
      brandSubtitle: 'Soft Coral & Ocean Bubbles',
      primary: '#34d399', secondary: '#fb7185',
      bg1: '#073c4f', bg2: '#041f2d', surfaceHex: '#0d4157', inkHex: '#051924',
      text: '#ecfeff', muted: '#9cebe0', blur: 15, opacity: 60, radius: 16, bgMode: 'anime-svg', bgOverlay: 28,
      glass: true, manga: true, retro: false, bubbles: true
    }
  };

  const DEFAULT_PREFS = {
    compact: false,
    reduceMotion: false,
    soundFx: false,
    accentOverride: ''
  };

  const DEFAULT_SNIPPETS = ['status', 'list', 'save-all', 'tps'];

  let serverCfg = { ...DEFAULTS };
  let cfg = { ...DEFAULTS };
  let userPrefs = { ...DEFAULT_PREFS };
  let pinnedServers = [];
  let userSnippets = [...DEFAULT_SNIPPETS];
  let dashFilter = 'all';
  let consoleFilter = 'all';
  let consoleAutoScroll = true;
  let zenMode = false;
  let pinUnlocked = false;
  let pingMs = null;
  let liveStats = { online_users: 1, total_users: 0, nodes: 0, total_servers: 0 };

  // Global Chat State
  let chatOpen = false;
  let chatMessages = [];
  let chatOnline = [];
  let chatLocked = false;
  let chatLastId = 0;
  let chatSeenId = 0;
  let chatUnread = 0;
  let chatPollTimer = null;
  let chatBackendMissing = false;
  let chatReplyTo = null;
  let chatTypingUsers = [];
  let lastTypingSent = 0;

  // ===========================================================================
  // UTILITIES & RETRO 8-BIT WEBAUDIO SYNTH
  // ===========================================================================
  function playChime(type) {
    if (!userPrefs.soundFx) return;
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      const ctx = new AC();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'square';
      const now = ctx.currentTime;
      if (type === 'send') {
        osc.frequency.setValueAtTime(520, now);
        osc.frequency.exponentialRampToValueAtTime(780, now + 0.08);
      } else if (type === 'notify') {
        osc.frequency.setValueAtTime(660, now);
        osc.frequency.setValueAtTime(880, now + 0.06);
      } else {
        osc.frequency.setValueAtTime(440, now);
        osc.frequency.exponentialRampToValueAtTime(620, now + 0.06);
      }
      gain.gain.setValueAtTime(0.035, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.14);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.15);
      setTimeout(() => ctx.close().catch(() => {}), 220);
    } catch (_) {}
  }

  function showToast(msg, iconKey) {
    let wrap = document.getElementById('ge-toast-wrap');
    if (!wrap) {
      wrap = document.createElement('div');
      wrap.id = 'ge-toast-wrap';
      document.body.appendChild(wrap);
    }
    const item = document.createElement('div');
    item.className = 'ge-toast';
    item.innerHTML = (ICONS[iconKey || 'check'] || ICONS.check) + '<span></span>';
    item.querySelector('span').textContent = String(msg || '');
    wrap.appendChild(item);
    playChime('click');
    setTimeout(() => {
      item.style.opacity = '0';
      item.style.transform = 'translateY(6px)';
      item.style.transition = 'opacity 0.2s ease, transform 0.2s ease';
      setTimeout(() => item.remove(), 220);
    }, 2600);
  }

  function hexToRgb(hex) {
    const clean = String(hex || '').replace('#', '').trim();
    if (!/^[0-9a-fA-F]{6}$/.test(clean)) return '12, 36, 62';
    const n = parseInt(clean, 16);
    return `${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}`;
  }

  function safeUrl(raw) {
    const s = String(raw || '').trim();
    if (!s) return '';
    if (!/^(https?:\/\/|\/)/i.test(s)) return '';
    if (/["'()\\\r\n]/.test(s)) return '';
    return s;
  }

  function loadLocalData() {
    try {
      const p = JSON.parse(localStorage.getItem(PREFS_KEY) || 'null');
      if (p && typeof p === 'object') userPrefs = { ...DEFAULT_PREFS, ...p };
    } catch (_) {}
    try {
      const pins = JSON.parse(localStorage.getItem(PINS_KEY) || 'null');
      if (Array.isArray(pins)) pinnedServers = pins.map(String);
    } catch (_) {}
    try {
      const sn = JSON.parse(localStorage.getItem(SNIPS_KEY) || 'null');
      if (Array.isArray(sn) && sn.length) userSnippets = sn.map(String).slice(0, 12);
    } catch (_) {}
  }

  function saveUserPrefs() {
    try { localStorage.setItem(PREFS_KEY, JSON.stringify(userPrefs)); } catch (_) {}
  }

  function saveLocalOverride(obj) {
    try {
      const copy = { ...obj };
      delete copy.pinHash;
      delete copy.requirePin;
      localStorage.setItem(STORAGE_KEY, JSON.stringify(copy));
    } catch (_) {}
  }

  function detectPageType() {
    const p = window.location.pathname || '/';
    if (p.startsWith('/auth')) return 'auth';
    if (p.startsWith('/admin')) return 'admin';
    if (p.startsWith('/server/')) return 'server';
    return 'client';
  }

  function isLoggedIn() {
    return Boolean(window.__GE_USER__ && window.__GE_USER__.id);
  }

  function getCsrfToken() {
    if (window.__GE_CSRF__) return String(window.__GE_CSRF__);
    const meta = document.querySelector('meta[name="csrf-token"]');
    return meta ? meta.getAttribute('content') || '' : '';
  }

  function formatMsgTime(ts) {
    if (!ts) return '';
    const d = new Date(ts * 1000);
    return d.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' });
  }

  function makePixelAvatarSvg(seedStr) {
    const str = String(seedStr || 'ocean');
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    const colors = ['#38cfff', '#ff7b54', '#34d399', '#ffd452', '#a78bfa', '#bdf2ff'];
    const c1 = colors[Math.abs(h) % colors.length];
    const c2 = colors[Math.abs(h >> 4) % colors.length];
    const rects = ['<rect width="8" height="8" fill="#091f34"/>'];
    for (let y = 1; y < 7; y++) {
      for (let x = 1; x < 4; x++) {
        if ((h >> ((y * 3 + x) % 24)) & 1) {
          const fill = ((x + y) % 2 === 0) ? c1 : c2;
          rects.push(`<rect x="${x}" y="${y}" width="1" height="1" fill="${fill}"/>`);
          rects.push(`<rect x="${7 - x}" y="${y}" width="1" height="1" fill="${fill}"/>`);
        }
      }
    }
    rects.push('<rect x="2" y="3" width="1" height="1" fill="#071322"/>');
    rects.push('<rect x="5" y="3" width="1" height="1" fill="#071322"/>');
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 8 8" shape-rendering="crispEdges">${rects.join('')}</svg>`;
  }

  function detectGameIcon(text) {
    const t = String(text || '').toLowerCase();
    if (/\b(mc|minecraft|paper|spigot|purpur|forge|fabric|bungee|velocity|survival|smp|skyblock|bedrock)\b/.test(t)) return 'game_mc';
    if (/\b(node|nodejs|js|javascript|ts|typescript|discord|bot|whatsapp|wa|next|react|express)\b/.test(t)) return 'game_js';
    if (/\b(py|python|flask|django|fastapi|telegram)\b/.test(t)) return 'game_py';
    if (/\b(cs|csgo|cs2|valheim|ark|rust|fivem|gta|samp|terraria|palworld|gmod|tf2|fps|rp)\b/.test(t)) return 'game_fps';
    if (/\b(web|nginx|apache|php|mysql|mariadb|mongo|redis|proxy|caddy|laravel|wordpress)\b/.test(t)) return 'game_web';
    return 'server';
  }

  function closeMobileSidebar() {
    const sb = document.getElementById('ge-sidebar');
    const bd = document.getElementById('ge-sidebar-backdrop');
    if (sb) sb.classList.remove('mobile-open');
    if (bd) bd.classList.remove('open');
  }

  function setZenMode(on) {
    zenMode = Boolean(on);
    document.body.dataset.geZen = String(zenMode);
    if (zenMode) showToast('Zen Mode aktif — tekan ESC untuk keluar', 'zen');
  }

  function brandHtml() {
    const left = document.createElement('span');
    left.className = 'ge-brand-left';
    left.textContent = cfg.brandLeft || 'ASTRA';
    const sep = document.createElement('span');
    sep.className = 'ge-brand-sep';
    sep.textContent = '|';
    const right = document.createElement('span');
    right.className = 'ge-brand-right';
    right.textContent = cfg.brandRight || 'THEME';
    const frag = document.createDocumentFragment();
    frag.appendChild(left);
    frag.appendChild(sep);
    frag.appendChild(right);
    return frag;
  }

  // ===========================================================================
  // SHELL: BACKGROUND, 3-ZONE FLOATING TOPBAR, SIDEBAR, ZEN EXIT, TOAST
  // ===========================================================================
  function ensureShell() {
    if (!document.getElementById('ge-ocean-bg')) {
      const bg = document.createElement('div');
      bg.id = 'ge-ocean-bg';
      const img = document.createElement('div');
      img.id = 'ge-ocean-bg-img';
      const ov = document.createElement('div');
      ov.id = 'ge-ocean-bg-overlay';
      bg.appendChild(img);
      bg.appendChild(ov);
      for (let i = 0; i < 10; i++) {
        const b = document.createElement('span');
        b.className = 'ge-bubble';
        const size = 9 + (i % 4) * 7;
        b.style.width = size + 'px';
        b.style.height = size + 'px';
        b.style.left = ((i * 9.7 + 3) % 94) + '%';
        b.style.animationDuration = (13 + (i % 5) * 3.5) + 's';
        b.style.animationDelay = (i * 1.2) + 's';
        bg.appendChild(b);
      }
      document.body.prepend(bg);
    }

    if (!document.getElementById('ge-topbar')) {
      const tb = document.createElement('header');
      tb.id = 'ge-topbar';
      tb.innerHTML =
        '<div class="ge-tb-left">' +
          `<button type="button" class="ge-tb-btn" id="ge-sidebar-mobile-btn" title="Menu">${ICONS.menu}</button>` +
          '<div class="ge-crumb" id="ge-crumb">' +
            '<span class="ge-crumb-root" id="ge-crumb-root">Astra-theme</span>' +
            '<span class="ge-crumb-sep">/</span>' +
            '<span class="ge-crumb-cur" id="ge-crumb-cur">Dashboard</span>' +
          '</div>' +
        '</div>' +
        '<div class="ge-tb-center">' +
          '<div class="ge-live-pill">' +
            '<span class="ge-stat-item"><span class="ge-pulse-dot"></span><span class="ge-stat-lbl">Online:</span><span class="ge-stat-val" id="ge-st-online">0</span></span>' +
            '<span class="ge-stat-sep ge-sep-users"></span>' +
            '<span class="ge-stat-item ge-stat-users"><span class="ge-stat-lbl">Users:</span><span class="ge-stat-val" id="ge-st-users">1</span></span>' +
            '<span class="ge-stat-sep ge-sep-nodes"></span>' +
            '<span class="ge-stat-item ge-stat-nodes"><span class="ge-stat-lbl">Nodes:</span><span class="ge-stat-val" id="ge-st-nodes">--</span></span>' +
            '<span class="ge-stat-sep"></span>' +
            '<span class="ge-stat-item"><span class="ge-stat-val" id="ge-st-ping">--ms</span></span>' +
            '<span class="ge-stat-sep ge-sep-clock"></span>' +
            '<span class="ge-stat-item ge-stat-clock"><span class="ge-stat-val" id="ge-st-clock">--:--</span></span>' +
          '</div>' +
        '</div>' +
        '<div class="ge-tb-right">' +
          `<button type="button" class="ge-tb-btn" id="ge-tb-search" title="Cari Cepat (Ctrl+K)">${ICONS.search}<span class="ge-tb-btn-lbl">Cari</span></button>` +
          `<button type="button" class="ge-tb-btn" id="ge-tb-chat" title="Global Chat">${ICONS.chat}<span class="ge-tb-btn-lbl">Chat</span><span class="ge-tb-badge" id="ge-tb-chat-badge"></span></button>` +
          `<button type="button" class="ge-tb-btn" id="ge-tb-help" title="Bantuan & Panduan">${ICONS.help}</button>` +
          `<button type="button" class="ge-tb-btn" id="ge-tb-prefs" title="Preferensi Tampilan">${ICONS.sliders}</button>` +
        '</div>';
      document.body.prepend(tb);

      tb.querySelector('#ge-crumb-root').addEventListener('click', () => triggerSpaOrNavigate('/'));
      tb.querySelector('#ge-sidebar-mobile-btn').addEventListener('click', () => {
        const sb = document.getElementById('ge-sidebar');
        const bd = document.getElementById('ge-sidebar-backdrop');
        if (!sb) return;
        const next = !sb.classList.contains('mobile-open');
        sb.classList.toggle('mobile-open', next);
        if (bd) bd.classList.toggle('open', next);
      });
      tb.querySelector('#ge-tb-search').addEventListener('click', openCmdPalette);
      tb.querySelector('#ge-tb-chat').addEventListener('click', () => setChatOpen(!chatOpen));
      tb.querySelector('#ge-tb-help').addEventListener('click', () => toggleDrawer('ge-help-drawer'));
      tb.querySelector('#ge-tb-prefs').addEventListener('click', () => toggleDrawer('ge-prefs-modal'));
    }

    if (!document.getElementById('ge-zen-exit')) {
      const zx = document.createElement('button');
      zx.id = 'ge-zen-exit';
      zx.type = 'button';
      zx.innerHTML = ICONS.zen + '<span>Keluar Zen Mode (ESC)</span>';
      zx.addEventListener('click', () => setZenMode(false));
      document.body.appendChild(zx);
    }

    if (!document.getElementById('ge-sidebar-backdrop')) {
      const bd = document.createElement('div');
      bd.id = 'ge-sidebar-backdrop';
      bd.addEventListener('click', closeMobileSidebar);
      document.body.appendChild(bd);
    }

    if (!document.getElementById('ge-ocean-banner')) {
      const banner = document.createElement('div');
      banner.id = 'ge-ocean-banner';
      banner.innerHTML = '<span id="ge-banner-msg"></span><button type="button" class="ge-banner-close" title="Tutup">×</button>';
      banner.querySelector('.ge-banner-close').addEventListener('click', () => banner.classList.remove('visible'));
      const tb = document.getElementById('ge-topbar');
      if (tb && tb.nextSibling) document.body.insertBefore(banner, tb.nextSibling);
      else document.body.prepend(banner);
    }

    if (!document.getElementById('ge-sidebar')) {
      const sb = document.createElement('aside');
      sb.id = 'ge-sidebar';
      sb.setAttribute('aria-label', 'Astra-theme Navigation');
      document.body.appendChild(sb);
    }

    if (!document.getElementById('ge-chat-page')) buildChatPage();
    if (!document.getElementById('ge-help-drawer')) buildHelpDrawer();
    if (!document.getElementById('ge-prefs-modal')) buildPrefsModal();

    if (!document.getElementById('ge-custom-css')) {
      const style = document.createElement('style');
      style.id = 'ge-custom-css';
      document.head.appendChild(style);
    }
  }

  function toggleDrawer(id) {
    ['ge-help-drawer', 'ge-prefs-modal', 'ge-editor-panel'].forEach((other) => {
      const el = document.getElementById(other);
      if (!el) return;
      if (other === id) el.classList.toggle('open');
      else el.classList.remove('open');
    });
  }

  // ===========================================================================
  // SIDEBAR
  // ===========================================================================
  function setChatOpen(open) {
    if (open && (!cfg.chatEnabled || !isLoggedIn() || detectPageType() === 'auth')) open = false;
    chatOpen = Boolean(open);
    document.body.dataset.geChatOpen = String(chatOpen);
    closeMobileSidebar();

    if (chatOpen) {
      if (window.location.hash !== '#ge-chat') {
        try { history.replaceState(null, '', window.location.pathname + window.location.search + '#ge-chat'); } catch (_) {}
      }
      chatUnread = 0;
      if (chatLastId > chatSeenId) chatSeenId = chatLastId;
      fetchChat(true);
      restartChatPoller();
    } else {
      if (window.location.hash === '#ge-chat') {
        try { history.replaceState(null, '', window.location.pathname + window.location.search); } catch (_) {}
      }
      restartChatPoller();
    }
    updateTopbarState();
    renderSidebar();
  }

  function triggerSpaOrNavigate(href) {
    if (!href) return;
    setChatOpen(false);
    closeMobileSidebar();
    if (href.startsWith('/admin') || href.startsWith('/auth')) {
      window.location.href = href;
      return;
    }
    const links = document.querySelectorAll('#app a[href]');
    for (const a of links) {
      try {
        const u = new URL(a.href, window.location.origin);
        if (u.pathname === href) { a.click(); return; }
      } catch (_) {}
    }
    window.location.href = href;
  }

  function makeSideLink(iconKey, label, href, isActive, onClick, badgeCount) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'ge-side-link' + (isActive ? ' active' : '');
    const ic = document.createElement('span');
    ic.className = 'ge-side-ico';
    ic.innerHTML = ICONS[iconKey] || ICONS.dot;
    const tx = document.createElement('span');
    tx.textContent = label;
    btn.appendChild(ic);
    btn.appendChild(tx);
    if (badgeCount && badgeCount > 0) {
      const bd = document.createElement('span');
      bd.className = 'ge-side-badge';
      bd.textContent = badgeCount > 99 ? '99+' : String(badgeCount);
      btn.appendChild(bd);
    }
    btn.addEventListener('click', () => {
      if (onClick) onClick();
      else triggerSpaOrNavigate(href);
    });
    return btn;
  }

  function renderSidebar() {
    const sb = document.getElementById('ge-sidebar');
    if (!sb) return;
    const pageType = detectPageType();
    document.body.dataset.gePage = pageType;
    if (pageType === 'auth' || pageType === 'admin') return;

    const path = window.location.pathname || '/';
    sb.innerHTML = '';

    const brand = document.createElement('div');
    brand.className = 'ge-side-brand';
    brand.appendChild(brandHtml());
    sb.appendChild(brand);

    if (cfg.showPixelAvatar && window.__GE_USER__ && window.__GE_USER__.username) {
      const prof = document.createElement('div');
      prof.className = 'ge-profile-box';
      prof.title = 'Klik untuk Preferensi Tampilan';
      const av = document.createElement('div');
      av.className = 'ge-pixel-avatar';
      av.innerHTML = makePixelAvatarSvg(window.__GE_USER__.username);
      const meta = document.createElement('div');
      meta.className = 'ge-profile-meta';
      const nm = document.createElement('div');
      nm.className = 'ge-profile-name';
      nm.textContent = window.__GE_USER__.name || window.__GE_USER__.username;
      const rl = document.createElement('div');
      rl.className = 'ge-profile-role';
      rl.textContent = '@' + window.__GE_USER__.username + (window.__GE_IS_ADMIN__ ? ' • Admin' : ' • Member');
      meta.appendChild(nm);
      meta.appendChild(rl);
      prof.appendChild(av);
      prof.appendChild(meta);
      prof.addEventListener('click', () => toggleDrawer('ge-prefs-modal'));
      sb.appendChild(prof);
    }

    const gMain = document.createElement('div');
    gMain.className = 'ge-side-group-title';
    gMain.textContent = 'Menu';
    sb.appendChild(gMain);

    sb.appendChild(makeSideLink('dashboard', 'Dashboard', '/', !chatOpen && path === '/'));
    if (cfg.chatEnabled && isLoggedIn()) {
      sb.appendChild(makeSideLink('chat', cfg.chatTitle || 'Global Chat', null, chatOpen, () => setChatOpen(true), chatOpen ? 0 : chatUnread));
    }

    if (pageType === 'server' && !chatOpen) {
      const subLinks = document.querySelectorAll('[class*="SubNavigation"] a[href]');
      if (subLinks.length) {
        const gSrv = document.createElement('div');
        gSrv.className = 'ge-side-group-title';
        gSrv.textContent = 'Server';
        sb.appendChild(gSrv);

        const iconMap = {
          console: 'terminal', files: 'folder', databases: 'database', schedules: 'clock',
          users: 'users', backups: 'archive', network: 'globe', startup: 'startup',
          settings: 'settings', activity: 'activity'
        };

        subLinks.forEach((a) => {
          const text = (a.textContent || '').trim();
          if (!text) return;
          const key = text.toLowerCase();
          let ico = 'dot';
          Object.keys(iconMap).forEach((k) => { if (key.includes(k)) ico = iconMap[k]; });
          const isAct = a.classList.contains('active') || a.getAttribute('aria-current') === 'page';
          sb.appendChild(makeSideLink(ico, text, null, isAct, () => {
            setChatOpen(false);
            a.click();
          }));
        });
      }
    }

    const gAcc = document.createElement('div');
    gAcc.className = 'ge-side-group-title';
    gAcc.textContent = 'Akun';
    sb.appendChild(gAcc);

    sb.appendChild(makeSideLink('account', 'Account', '/account', !chatOpen && path === '/account'));
    sb.appendChild(makeSideLink('key', 'API Keys', '/account/api', !chatOpen && path.startsWith('/account/api')));
    sb.appendChild(makeSideLink('shield', 'SSH Keys', '/account/ssh', !chatOpen && path.startsWith('/account/ssh')));
    sb.appendChild(makeSideLink('activity', 'Activity', '/account/activity', !chatOpen && path.startsWith('/account/activity')));

    if (window.__GE_IS_ADMIN__ === true) {
      const gAdm = document.createElement('div');
      gAdm.className = 'ge-side-group-title';
      gAdm.textContent = 'Admin';
      sb.appendChild(gAdm);
      sb.appendChild(makeSideLink('settings', 'Admin Panel', '/admin', false));
      sb.appendChild(makeSideLink('shield', 'Theme & Protect', null, false, () => {
        const tg = document.getElementById('ge-editor-toggle');
        if (tg) tg.click();
      }));
    }

    const spacer = document.createElement('div');
    spacer.className = 'ge-side-spacer';
    sb.appendChild(spacer);

    sb.appendChild(makeSideLink('logout', 'Logout', null, false, () => {
      const logoutBtn = document.querySelector('[class*="NavigationBar"] button[title*="Sign Out" i], [class*="NavigationBar"] button[aria-label*="Sign Out" i], [class*="NavigationBar"] button:last-of-type');
      if (logoutBtn) logoutBtn.click();
      else window.location.href = '/auth/logout';
    }));
  }

  // ===========================================================================
  // TOPBAR LIVE BREADCRUMB & TELEMETRY COUNTERS
  // ===========================================================================
  function updateTopbarState() {
    const rootEl = document.getElementById('ge-crumb-root');
    const curEl = document.getElementById('ge-crumb-cur');
    if (rootEl) rootEl.textContent = cfg.brandLeft || 'Astra-theme';

    const pageType = detectPageType();
    const path = window.location.pathname || '/';
    let curText = 'Dashboard';
    if (chatOpen) curText = cfg.chatTitle || 'Global Chat';
    else if (pageType === 'admin') curText = 'Admin Panel';
    else if (pageType === 'server') {
      const seg = path.split('/').filter(Boolean);
      const tab = seg[2] ? seg[2].charAt(0).toUpperCase() + seg[2].slice(1) : 'Console';
      curText = `Server / ${tab}`;
    } else if (path.startsWith('/account/api')) curText = 'API Keys';
    else if (path.startsWith('/account/ssh')) curText = 'SSH Keys';
    else if (path.startsWith('/account/activity')) curText = 'Activity';
    else if (path.startsWith('/account')) curText = 'Account';
    if (curEl) curEl.textContent = curText;

    const chatBtn = document.getElementById('ge-tb-chat');
    if (chatBtn) {
      chatBtn.style.display = (cfg.chatEnabled && isLoggedIn()) ? 'inline-flex' : 'none';
      chatBtn.classList.toggle('active', chatOpen);
    }
    const searchBtn = document.getElementById('ge-tb-search');
    if (searchBtn) searchBtn.style.display = cfg.showQuickSearch ? 'inline-flex' : 'none';

    const badge = document.getElementById('ge-tb-chat-badge');
    if (badge) {
      const count = chatOpen ? 0 : chatUnread;
      badge.textContent = count > 99 ? '99+' : String(count);
      badge.classList.toggle('show', count > 0);
    }

    // Live Counters
    const stOnline = document.getElementById('ge-st-online');
    const stUsers = document.getElementById('ge-st-users');
    const stNodes = document.getElementById('ge-st-nodes');
    const stPing = document.getElementById('ge-st-ping');
    const stClock = document.getElementById('ge-st-clock');

    const srvCards = document.querySelectorAll('#app a[href^="/server/"]');
    const runningCount = Array.from(srvCards).filter((c) => Boolean(c.querySelector('.bg-green-500, .bg-emerald-500'))).length;
    if (stOnline) {
      stOnline.textContent = srvCards.length ? `${runningCount}/${srvCards.length}` : (liveStats.total_servers ? String(liveStats.total_servers) : 'OK');
    }
    if (stUsers) {
      stUsers.textContent = liveStats.total_users ? `${liveStats.online_users}/${liveStats.total_users}` : String(liveStats.online_users || 1);
    }
    if (stNodes) {
      stNodes.textContent = liveStats.nodes ? String(liveStats.nodes) : '--';
    }
    if (stPing) {
      stPing.textContent = cfg.showPing && pingMs !== null ? `${pingMs}ms` : '--ms';
      stPing.parentElement.style.display = cfg.showPing ? 'inline-flex' : 'none';
    }
    if (stClock) {
      if (cfg.showClock) {
        stClock.textContent = new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' });
        stClock.parentElement.style.display = 'inline-flex';
      } else {
        stClock.parentElement.style.display = 'none';
      }
    }
  }

  async function fetchLiveStats() {
    if (!isLoggedIn() || detectPageType() === 'auth') return;
    try {
      const res = await fetch(`${CHAT_API}/stats?t=${Date.now()}`, {
        headers: { 'Accept': 'application/json' },
        credentials: 'same-origin',
        cache: 'no-store'
      });
      if (!res.ok) return;
      const data = await res.json();
      if (data && data.ok) {
        liveStats = data;
        updateTopbarState();
      }
    } catch (_) {}
  }

  async function measurePing() {
    if (!cfg.showPing) return;
    try {
      const t0 = performance.now();
      await fetch(window.location.origin + '/themes/astra-theme/config.json?p=' + Date.now(), {
        method: 'HEAD', cache: 'no-store'
      });
      pingMs = Math.round(performance.now() - t0);
      updateTopbarState();
    } catch (_) {
      pingMs = null;
    }
  }

  // ===========================================================================
  // GLOBAL CHAT v1 (Reply + @Mention + Pixel Avatars + Admin Moderation)
  // ===========================================================================
  function renderMessageTextWithMentions(container, text) {
    const str = String(text || '');
    const parts = str.split(/(@[a-zA-Z0-9_.-]{2,32})/g);
    parts.forEach((part) => {
      if (/^@[a-zA-Z0-9_.-]{2,32}$/.test(part)) {
        const sp = document.createElement('span');
        sp.className = 'ge-mention';
        sp.textContent = part;
        container.appendChild(sp);
      } else if (part) {
        container.appendChild(document.createTextNode(part));
      }
    });
  }

  function setReplyTarget(msgObj) {
    chatReplyTo = msgObj;
    const bar = document.getElementById('ge-reply-bar');
    const txt = document.getElementById('ge-reply-text');
    if (!bar || !txt) return;
    if (msgObj) {
      const snip = String(msgObj.message || '').slice(0, 64);
      txt.textContent = `Membalas @${msgObj.username}: "${snip}"`;
      bar.classList.add('open');
      const inp = document.getElementById('ge-chat-input');
      if (inp) inp.focus();
    } else {
      bar.classList.remove('open');
      txt.textContent = '';
    }
  }

  function buildChatPage() {
    const page = document.createElement('section');
    page.id = 'ge-chat-page';
    page.setAttribute('aria-label', 'Global Chat');

    const layout = document.createElement('div');
    layout.className = 'ge-chat-layout';

    const card = document.createElement('div');
    card.className = 'ge-chat-card';

    const head = document.createElement('div');
    head.className = 'ge-chat-head';
    head.innerHTML =
      '<div>' +
        '<h1 class="ge-chat-title" id="ge-chat-title-text">Global Chat</h1>' +
        '<div class="ge-chat-sub" id="ge-chat-sub-text">Diskusi langsung antar pengguna panel</div>' +
      '</div>' +
      '<div class="ge-chat-head-right" id="ge-chat-head-actions">' +
        '<span class="ge-pill" id="ge-chat-online-pill"><span class="ge-pulse-dot"></span>0 Online</span>' +
        '<span class="ge-pill ge-pill-locked" id="ge-chat-locked-pill" style="display:none;">Terkunci</span>' +
      '</div>';

    if (window.__GE_IS_ADMIN__ === true) {
      const actWrap = head.querySelector('#ge-chat-head-actions');
      const lockBtn = document.createElement('button');
      lockBtn.type = 'button';
      lockBtn.className = 'ge-btn';
      lockBtn.id = 'ge-chat-lock-btn';
      lockBtn.textContent = 'Kunci Chat';
      lockBtn.addEventListener('click', toggleChatLock);

      const clearBtn = document.createElement('button');
      clearBtn.type = 'button';
      clearBtn.className = 'ge-btn ge-btn-danger';
      clearBtn.textContent = 'Bersihkan';
      clearBtn.addEventListener('click', clearAllChat);

      actWrap.appendChild(lockBtn);
      actWrap.appendChild(clearBtn);
    }

    const feed = document.createElement('div');
    feed.className = 'ge-chat-feed';
    feed.id = 'ge-chat-feed';

    const compose = document.createElement('div');
    compose.className = 'ge-chat-compose';

    const replyBar = document.createElement('div');
    replyBar.className = 'ge-reply-bar';
    replyBar.id = 'ge-reply-bar';
    replyBar.innerHTML = '<span id="ge-reply-text"></span><button type="button" class="ge-ed-close" id="ge-reply-cancel">Batal</button>';
    replyBar.querySelector('#ge-reply-cancel').addEventListener('click', () => setReplyTarget(null));

    const emojiPop = document.createElement('div');
    emojiPop.className = 'ge-emoji-pop';
    emojiPop.id = 'ge-emoji-pop';
    ['👋', '🔥', '🌊', '😄', '👍', '❤️', '🎮', '⚡', '🚀', '✨', '🙏', '😎'].forEach((em) => {
      const eb = document.createElement('button');
      eb.type = 'button';
      eb.textContent = em;
      eb.addEventListener('click', () => {
        const inp = document.getElementById('ge-chat-input');
        if (inp) { inp.value += em; inp.focus(); updateCharCount(); }
        emojiPop.classList.remove('open');
      });
      emojiPop.appendChild(eb);
    });

    const form = document.createElement('form');
    form.className = 'ge-chat-form';
    form.id = 'ge-chat-form';

    const emojiBtn = document.createElement('button');
    emojiBtn.type = 'button';
    emojiBtn.className = 'ge-chat-emoji-btn';
    emojiBtn.title = 'Sisipkan Emoji';
    emojiBtn.innerHTML = ICONS.chat;
    emojiBtn.addEventListener('click', () => emojiPop.classList.toggle('open'));

    const input = document.createElement('input');
    input.type = 'text';
    input.id = 'ge-chat-input';
    input.className = 'ge-chat-input';
    input.maxLength = 500;
    input.autocomplete = 'off';
    input.placeholder = 'Tulis pesan... (ketik @username untuk mention)';
    input.addEventListener('input', () => {
      updateCharCount();
      const now = Date.now();
      if (input.value.trim() && (now - lastTypingSent) > 2500) {
        lastTypingSent = now;
        fetch(`${CHAT_API}/typing`, {
          method: 'POST',
          credentials: 'same-origin',
          headers: { 'Accept': 'application/json', 'X-CSRF-TOKEN': getCsrfToken() }
        }).catch(() => {});
      }
    });

    const sendBtn = document.createElement('button');
    sendBtn.type = 'submit';
    sendBtn.id = 'ge-chat-send';
    sendBtn.className = 'ge-chat-send';
    sendBtn.innerHTML = ICONS.send + '<span>Kirim</span>';

    form.appendChild(emojiBtn);
    form.appendChild(input);
    form.appendChild(sendBtn);
    form.addEventListener('submit', sendChatMessage);

    const foot = document.createElement('div');
    foot.className = 'ge-chat-foot';
    foot.innerHTML = '<span id="ge-chat-err" class="ge-chat-err"></span><span id="ge-chat-count">0 / 500</span>';

    const typingEl = document.createElement('div');
    typingEl.id = 'ge-chat-typing';
    typingEl.innerHTML = '<span class="ge-typing-dots"><i></i><i></i><i></i></span><span id="ge-chat-typing-text"></span>';
    compose.appendChild(typingEl);
    compose.appendChild(replyBar);
    compose.appendChild(emojiPop);
    compose.appendChild(form);
    compose.appendChild(foot);

    card.appendChild(head);
    card.appendChild(feed);
    card.appendChild(compose);

    const aside = document.createElement('aside');
    aside.className = 'ge-chat-aside';
    aside.innerHTML =
      '<div class="ge-chat-aside-card"><h3>Pengguna Online</h3><div class="ge-online-list" id="ge-online-list"></div></div>' +
      '<div class="ge-chat-aside-card"><h3>Aturan Chat</h3><div class="ge-rules-text" id="ge-chat-rules-text"></div></div>';

    layout.appendChild(card);
    layout.appendChild(aside);
    page.appendChild(layout);
    document.body.appendChild(page);
  }

  function updateCharCount() {
    const inp = document.getElementById('ge-chat-input');
    const cnt = document.getElementById('ge-chat-count');
    if (inp && cnt) cnt.textContent = `${inp.value.length} / 500`;
  }

  function setChatError(msg) {
    const el = document.getElementById('ge-chat-err');
    if (el) el.textContent = msg || '';
  }

  function renderChatState() {
    const titleEl = document.getElementById('ge-chat-title-text');
    const subEl = document.getElementById('ge-chat-sub-text');
    const rulesEl = document.getElementById('ge-chat-rules-text');
    if (titleEl) titleEl.textContent = cfg.chatTitle || 'Global Chat';
    if (subEl) subEl.textContent = cfg.chatSubtitle || 'Diskusi langsung antar pengguna panel';
    if (rulesEl) rulesEl.textContent = cfg.chatRules || '';

    const onlinePill = document.getElementById('ge-chat-online-pill');
    if (onlinePill) onlinePill.innerHTML = `<span class="ge-pulse-dot"></span>${chatOnline.length} Online`;

    const lockedPill = document.getElementById('ge-chat-locked-pill');
    if (lockedPill) lockedPill.style.display = chatLocked ? 'inline-flex' : 'none';

    const lockBtn = document.getElementById('ge-chat-lock-btn');
    if (lockBtn) lockBtn.textContent = chatLocked ? 'Buka Kunci' : 'Kunci Chat';

    const inp = document.getElementById('ge-chat-input');
    const sendBtn = document.getElementById('ge-chat-send');
    const disabled = chatBackendMissing || (chatLocked && window.__GE_IS_ADMIN__ !== true);
    if (inp) {
      inp.disabled = disabled;
      inp.placeholder = chatLocked && window.__GE_IS_ADMIN__ !== true
        ? 'Global Chat sedang dikunci oleh Admin...'
        : 'Tulis pesan... (ketik @username untuk mention)';
    }
    if (sendBtn) sendBtn.disabled = disabled;

    const onlineList = document.getElementById('ge-online-list');
    if (onlineList) {
      onlineList.innerHTML = '';
      if (!chatOnline.length) {
        const empty = document.createElement('div');
        empty.className = 'ge-chat-sub';
        empty.textContent = 'Belum ada pengguna aktif.';
        onlineList.appendChild(empty);
      } else {
        chatOnline.forEach((u) => {
          const item = document.createElement('div');
          item.className = 'ge-online-item';
          const dot = document.createElement('span');
          dot.className = 'ge-pulse-dot';
          const nm = document.createElement('span');
          nm.textContent = u.username || u.name || 'User';
          nm.style.cursor = 'pointer';
          nm.title = 'Klik untuk mention';
          nm.addEventListener('click', () => {
            const ci = document.getElementById('ge-chat-input');
            if (ci && !ci.disabled) {
              ci.value += `@${u.username} `;
              ci.focus();
              updateCharCount();
            }
          });
          item.appendChild(dot);
          item.appendChild(nm);
          if (u.admin) {
            const rb = document.createElement('span');
            rb.className = 'ge-role-badge';
            rb.textContent = 'ADMIN';
            item.appendChild(rb);
          }
          onlineList.appendChild(item);
        });
      }
    }

    const feed = document.getElementById('ge-chat-feed');
    if (!feed) return;
    const wasNearBottom = (feed.scrollHeight - feed.scrollTop - feed.clientHeight) < 90;
    feed.innerHTML = '';

    if (chatBackendMissing) {
      feed.innerHTML = '<div class="ge-chat-empty"><strong>Endpoint Global Chat Belum Aktif</strong><div>Jalankan "sudo astra-theme install" di VPS agar route & controller Global Chat terpasang.</div></div>';
      return;
    }

    if (!chatMessages.length) {
      feed.innerHTML = '<div class="ge-chat-empty"><strong>Belum Ada Pesan</strong><div>Mulai obrolan pertama dengan mengetik pesan di bawah.</div></div>';
      return;
    }

    const myId = window.__GE_USER__ ? Number(window.__GE_USER__.id) : -1;
    const amAdmin = window.__GE_IS_ADMIN__ === true;

    chatMessages.forEach((m) => {
      const isMine = Number(m.user_id) === myId;
      const row = document.createElement('div');
      row.className = 'ge-msg' + (isMine ? ' mine' : '') + (m.admin ? ' is-admin' : '');

      const av = document.createElement('div');
      av.className = 'ge-msg-avatar';
      av.innerHTML = makePixelAvatarSvg(m.username || m.name);

      const body = document.createElement('div');
      body.className = 'ge-msg-body';

      const meta = document.createElement('div');
      meta.className = 'ge-msg-meta';
      const userSpan = document.createElement('span');
      userSpan.className = 'ge-msg-user';
      userSpan.textContent = m.username || m.name || 'User';
      meta.appendChild(userSpan);

      if (m.admin) {
        const badge = document.createElement('span');
        badge.className = 'ge-role-badge';
        badge.textContent = 'ADMIN';
        meta.appendChild(badge);
      }

      const timeSpan = document.createElement('span');
      timeSpan.textContent = formatMsgTime(m.ts);
      meta.appendChild(timeSpan);

      const repBtn = document.createElement('button');
      repBtn.type = 'button';
      repBtn.className = 'ge-msg-act';
      repBtn.textContent = 'Balas';
      repBtn.addEventListener('click', () => setReplyTarget(m));
      meta.appendChild(repBtn);

      if (amAdmin || isMine) {
        const del = document.createElement('button');
        del.type = 'button';
        del.className = 'ge-msg-act del';
        del.textContent = 'Hapus';
        del.addEventListener('click', () => deleteChatMessage(m.id));
        meta.appendChild(del);
      }

      body.appendChild(meta);

      if (m.reply_to && m.reply_to.username) {
        const rq = document.createElement('div');
        rq.className = 'ge-msg-reply-quote';
        rq.textContent = `↩ @${m.reply_to.username}: ${m.reply_to.snippet || ''}`;
        body.appendChild(rq);
      }

      const bubble = document.createElement('div');
      bubble.className = 'ge-msg-bubble';
      renderMessageTextWithMentions(bubble, m.message || '');
      body.appendChild(bubble);

      row.appendChild(av);
      row.appendChild(body);
      feed.appendChild(row);
    });

    if (wasNearBottom) feed.scrollTop = feed.scrollHeight;

    const typEl = document.getElementById('ge-chat-typing');
    const typTxt = document.getElementById('ge-chat-typing-text');
    if (typEl && typTxt) {
      if (chatTypingUsers.length) {
        typTxt.textContent = chatTypingUsers.length === 1
          ? `${chatTypingUsers[0]} sedang mengetik...`
          : `${chatTypingUsers.slice(0, 2).join(', ')} sedang mengetik...`;
        typEl.classList.add('show');
      } else {
        typEl.classList.remove('show');
      }
    }
  }

  async function fetchChat(forceFull) {
    if (!cfg.chatEnabled || !isLoggedIn() || detectPageType() === 'auth') return;
    try {
      const activeFlag = chatOpen ? '1' : '0';
      const res = await fetch(`${CHAT_API}/messages?active=${activeFlag}&t=${Date.now()}`, {
        headers: { 'Accept': 'application/json' },
        credentials: 'same-origin',
        cache: 'no-store'
      });
      if (res.status === 404) {
        chatBackendMissing = true;
        if (chatOpen) renderChatState();
        return;
      }
      if (!res.ok) return;
      const data = await res.json();
      if (!data || !data.ok) return;

      chatBackendMissing = false;
      chatLocked = Boolean(data.locked);
      chatOnline = Array.isArray(data.online) ? data.online : [];
      chatTypingUsers = Array.isArray(data.typing) ? data.typing : [];
      liveStats.online_users = Math.max(liveStats.online_users || 0, chatOnline.length);
      const incoming = Array.isArray(data.messages) ? data.messages : [];

      const newestId = incoming.length ? Number(incoming[incoming.length - 1].id || 0) : 0;
      if (chatSeenId === 0 && !chatOpen) chatSeenId = newestId;
      if (!chatOpen && newestId > chatSeenId) {
        const myId = window.__GE_USER__ ? Number(window.__GE_USER__.id) : -1;
        const freshCount = incoming.filter((m) => Number(m.id) > chatSeenId && Number(m.user_id) !== myId).length;
        if (freshCount > chatUnread) playChime('notify');
        chatUnread = freshCount;
        renderSidebar();
        updateTopbarState();
      } else if (chatOpen) {
        if (newestId > chatLastId && chatLastId > 0) playChime('notify');
        chatSeenId = newestId;
        chatUnread = 0;
      }

      const changed = forceFull || newestId !== chatLastId || incoming.length !== chatMessages.length;
      chatMessages = incoming;
      chatLastId = newestId;

      if (chatOpen) {
        renderChatState();
        if (forceFull || changed) {
          const feed = document.getElementById('ge-chat-feed');
          if (feed) feed.scrollTop = feed.scrollHeight;
        }
      }
    } catch (_) {}
  }

  async function sendChatMessage(e) {
    e.preventDefault();
    setChatError('');
    const inp = document.getElementById('ge-chat-input');
    const sendBtn = document.getElementById('ge-chat-send');
    if (!inp || !sendBtn) return;
    const text = inp.value.trim();
    if (!text) return;

    sendBtn.disabled = true;
    try {
      const payload = { message: text };
      if (chatReplyTo && chatReplyTo.id) payload.reply_to_id = chatReplyTo.id;
      const res = await fetch(`${CHAT_API}/messages`, {
        method: 'POST',
        credentials: 'same-origin',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
          'X-CSRF-TOKEN': getCsrfToken()
        },
        body: JSON.stringify(payload)
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setChatError(data.error || 'Gagal mengirim pesan.');
      } else {
        inp.value = '';
        updateCharCount();
        setReplyTarget(null);
        playChime('send');
        if (data.message) {
          chatMessages.push(data.message);
          chatLastId = Number(data.message.id || chatLastId);
          chatSeenId = chatLastId;
          renderChatState();
          const feed = document.getElementById('ge-chat-feed');
          if (feed) feed.scrollTop = feed.scrollHeight;
        } else {
          fetchChat(true);
        }
      }
    } catch (_) {
      setChatError('Koneksi gagal saat mengirim pesan.');
    } finally {
      sendBtn.disabled = false;
      inp.focus();
    }
  }

  async function deleteChatMessage(id) {
    if (!confirm('Hapus pesan ini?')) return;
    try {
      const res = await fetch(`${CHAT_API}/messages/${encodeURIComponent(id)}`, {
        method: 'DELETE',
        credentials: 'same-origin',
        headers: { 'Accept': 'application/json', 'X-CSRF-TOKEN': getCsrfToken() }
      });
      if (res.ok) {
        chatMessages = chatMessages.filter((m) => Number(m.id) !== Number(id));
        renderChatState();
      }
    } catch (_) {}
  }

  async function clearAllChat() {
    if (!confirm('Hapus SEMUA pesan di Global Chat?')) return;
    try {
      const res = await fetch(`${CHAT_API}/clear`, {
        method: 'POST',
        credentials: 'same-origin',
        headers: { 'Accept': 'application/json', 'X-CSRF-TOKEN': getCsrfToken() }
      });
      if (res.ok) { chatMessages = []; renderChatState(); }
    } catch (_) {}
  }

  async function toggleChatLock() {
    try {
      const res = await fetch(`${CHAT_API}/settings`, {
        method: 'POST',
        credentials: 'same-origin',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
          'X-CSRF-TOKEN': getCsrfToken()
        },
        body: JSON.stringify({ locked: !chatLocked })
      });
      if (res.ok) {
        const data = await res.json();
        chatLocked = Boolean(data.locked);
        renderChatState();
      }
    } catch (_) {}
  }

  function restartChatPoller() {
    if (chatPollTimer) clearInterval(chatPollTimer);
    if (!cfg.chatEnabled || !isLoggedIn() || detectPageType() === 'auth') return;
    chatPollTimer = setInterval(() => fetchChat(false), chatOpen ? 3000 : 15000);
  }

  // ===========================================================================
  // CUSTOMER PREFERENCES & MINI HELP DRAWER
  // ===========================================================================
  function buildHelpDrawer() {
    const dr = document.createElement('aside');
    dr.id = 'ge-help-drawer';
    dr.innerHTML =
      '<div class="ge-ed-head"><strong>Bantuan & Panduan Panel</strong><button type="button" class="ge-ed-close">Tutup</button></div>' +
      '<details class="ge-help-item" open><summary>Cara Connect SFTP (Upload File Besar)</summary><p>Buka server kamu → menu <b>Settings</b> → salin <b>Server Address</b> & <b>Username</b> SFTP, lalu login di WinSCP atau FileZilla memakai password akun panel.</p></details>' +
      '<details class="ge-help-item"><summary>Cara Upload Plugin / Mod</summary><p>Masuk ke <b>Files</b> → buka folder <code>plugins</code> atau <code>mods</code> → klik <b>Upload</b> untuk file .jar/.zip lalu klik <b>Restart</b> di Console.</p></details>' +
      '<details class="ge-help-item"><summary>Shortcut Keyboard Keren</summary><p><b>Ctrl + K</b> : Quick Search server & menu<br/><b>ESC</b> : Keluar dari Zen Mode / tutup popup<br/><b>Ctrl + Shift + E</b> : Theme Editor (Admin)</p></details>' +
      '<details class="ge-help-item"><summary>Server Crash / Tidak Mau Start?</summary><p>Gunakan filter <b>Error</b> di bar atas Console untuk menemukan baris merah penyebab crash (biasanya versi Java/Node atau plugin konflik).</p></details>' +
      '<div class="ge-ed-sec" id="ge-help-links-sec"><h4>Hubungi Support</h4><div class="ge-btn-row" id="ge-help-links"></div></div>';
    dr.querySelector('.ge-ed-close').addEventListener('click', () => dr.classList.remove('open'));
    document.body.appendChild(dr);
  }

  function refreshHelpLinks() {
    const sec = document.getElementById('ge-help-links-sec');
    const wrap = document.getElementById('ge-help-links');
    if (!sec || !wrap) return;
    wrap.innerHTML = '';
    const links = [
      ['Discord Support', safeUrl(cfg.supportDiscord)],
      ['WhatsApp Support', safeUrl(cfg.supportWhatsapp)],
      ['Dokumentasi', safeUrl(cfg.supportDocs)]
    ].filter(([, url]) => Boolean(url));
    if (!links.length) {
      sec.style.display = 'none';
      return;
    }
    sec.style.display = 'flex';
    links.forEach(([label, url]) => {
      const a = document.createElement('a');
      a.className = 'ge-btn ge-btn-primary';
      a.href = url;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      a.innerHTML = ICONS.external + '<span></span>';
      a.querySelector('span').textContent = label;
      wrap.appendChild(a);
    });
  }

  function buildPrefsModal() {
    const dr = document.createElement('aside');
    dr.id = 'ge-prefs-modal';
    dr.innerHTML =
      '<div class="ge-ed-head"><strong>Preferensi Tampilan Kamu</strong><button type="button" class="ge-ed-close">Tutup</button></div>' +
      '<div class="ge-ed-sec">' +
        '<h4>Kenyamanan Personal (Lokal)</h4>' +
        '<label class="ge-check"><input type="checkbox" id="ge-pref-compact"/> Compact Mode (Lebih padat & muat banyak)</label>' +
        '<label class="ge-check"><input type="checkbox" id="ge-pref-motion"/> Reduce Motion (Hemat baterai / tanpa animasi)</label>' +
        '<label class="ge-check"><input type="checkbox" id="ge-pref-sound"/> Suara Retro 8-Bit (Klik, copy & chat masuk)</label>' +
      '</div>' +
      '<div class="ge-ed-sec">' +
        '<h4>Aksen Warna Favoritmu</h4>' +
        '<div class="ge-btn-row" id="ge-pref-accents"></div>' +
      '</div>' +
      '<div class="ge-note">Preferensi ini hanya berlaku di browser kamu dan tidak mengubah tampilan pengguna lain.</div>';

    dr.querySelector('.ge-ed-close').addEventListener('click', () => dr.classList.remove('open'));
    const cbC = dr.querySelector('#ge-pref-compact');
    const cbM = dr.querySelector('#ge-pref-motion');
    const cbS = dr.querySelector('#ge-pref-sound');

    cbC.checked = Boolean(userPrefs.compact);
    cbM.checked = Boolean(userPrefs.reduceMotion);
    cbS.checked = Boolean(userPrefs.soundFx);

    cbC.addEventListener('change', () => { userPrefs.compact = cbC.checked; saveUserPrefs(); applyUserPrefs(); });
    cbM.addEventListener('change', () => { userPrefs.reduceMotion = cbM.checked; saveUserPrefs(); applyUserPrefs(); });
    cbS.addEventListener('change', () => { userPrefs.soundFx = cbS.checked; saveUserPrefs(); if (cbS.checked) playChime('notify'); });

    const accWrap = dr.querySelector('#ge-pref-accents');
    [
      ['Default', ''],
      ['Ocean Cyan', '#38cfff'],
      ['Emerald', '#34d399'],
      ['Coral', '#ff7b54'],
      ['Violet', '#a78bfa']
    ].forEach(([lbl, hex]) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'ge-btn';
      b.textContent = lbl;
      b.addEventListener('click', () => {
        userPrefs.accentOverride = hex;
        saveUserPrefs();
        applyUserPrefs();
        showToast('Aksen diubah ke ' + lbl, 'sliders');
      });
      accWrap.appendChild(b);
    });

    document.body.appendChild(dr);
  }

  function applyUserPrefs() {
    document.body.dataset.geCompact = String(Boolean(userPrefs.compact));
    document.body.dataset.geReduceMotion = String(Boolean(userPrefs.reduceMotion));
    if (userPrefs.accentOverride) {
      document.documentElement.style.setProperty('--ge-primary', userPrefs.accentOverride);
    } else {
      document.documentElement.style.setProperty('--ge-primary', cfg.primary);
    }
  }

  // ===========================================================================
  // CONSOLE PRODUCTIVITY BAR (Snippets + Filter + Auto-Scroll + Copy + Zen)
  // ===========================================================================
  function sendNativeConsoleCommand(cmd) {
    const inp = document.querySelector('[class*="TerminalContainer"] input[type="text"], input[placeholder*="command" i], input[aria-label*="command" i]');
    if (!inp) {
      showToast('Buka tab Console dulu untuk menjalankan command', 'warning');
      return;
    }
    const setter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value')?.set;
    if (setter) setter.call(inp, cmd);
    else inp.value = cmd;
    inp.dispatchEvent(new Event('input', { bubbles: true }));
    inp.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', code: 'Enter', keyCode: 13, which: 13, bubbles: true }));
    playChime('send');
    showToast('Dikirim: ' + cmd, 'terminal');
  }

  function applyConsoleLogFilter() {
    const rows = document.querySelectorAll('.xterm-rows > div');
    rows.forEach((row) => {
      if (consoleFilter === 'all') {
        row.style.opacity = '';
        return;
      }
      const t = (row.textContent || '').toLowerCase();
      const match = consoleFilter === 'error'
        ? /(error|exception|fatal|crash|failed|severe)/.test(t)
        : /(warn|warning|deprecated|timeout)/.test(t);
      row.style.opacity = match ? '1' : '0.18';
    });
  }

  const AUTOCOMPLETE_CMDS = [
    'help', 'status', 'list', 'save-all', 'tps', 'whitelist add ', 'whitelist remove ',
    'op ', 'deop ', 'ban ', 'pardon ', 'kick ', 'say ', 'stop', 'restart', 'plugins', 'version'
  ];

  let cyberHudTimer = null;
  let cyberHudServerId = null;
  let cyberLimits = { memory: 1024, disk: 10240, cpu: 100 };
  let cyberHistory = { cpu: [], ram: [], disk: [], net: [] };
  let cyberPrevNet = null;
  let cyberLastState = null;

  function formatBytes(b) {
    const n = Number(b || 0);
    if (n >= 1073741824) return (n / 1073741824).toFixed(2) + ' GB';
    if (n >= 1048576) return (n / 1048576).toFixed(1) + ' MB';
    if (n >= 1024) return (n / 1024).toFixed(1) + ' KB';
    return n + ' B';
  }

  function clickNativePowerButton(action) {
    const kw = action.toLowerCase();
    const btns = Array.from(document.querySelectorAll('#app button'));
    const match = btns.find((b) => {
      if (b.closest('#ge-console-bar')) return false;
      const t = (b.textContent || '').trim().toLowerCase();
      if (kw === 'stop') return t === 'stop' || t === 'kill';
      return t === kw;
    });
    if (match && !match.disabled) {
      match.click();
      playChime('click');
      showToast('Aksi server: ' + action.toUpperCase(), action === 'start' ? 'play' : (action === 'restart' ? 'restart' : 'stop'));
    } else {
      showToast('Tombol ' + action.toUpperCase() + ' sedang tidak tersedia', 'warning');
    }
  }

  function setupConsoleTabAutocomplete() {
    const inp = document.querySelector('[class*="TerminalContainer"] input[type="text"], input[placeholder*="command" i], input[aria-label*="command" i]');
    if (!inp || inp.dataset.geTabReady) return;
    inp.dataset.geTabReady = '1';
    inp.addEventListener('keydown', (e) => {
      if (e.key !== 'Tab') return;
      const cur = (inp.value || '').trim().toLowerCase();
      if (!cur) return;
      const pool = Array.from(new Set([...userSnippets, ...AUTOCOMPLETE_CMDS]));
      const found = pool.find((c) => c.toLowerCase().startsWith(cur) && c.toLowerCase() !== cur);
      if (found) {
        e.preventDefault();
        const setter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value')?.set;
        if (setter) setter.call(inp, found);
        else inp.value = found;
        inp.dispatchEvent(new Event('input', { bubbles: true }));
        playChime('click');
      }
    });
  }

  function setupXtermScrollLock() {
    const vp = document.querySelector('.xterm-viewport');
    if (!vp || vp.dataset.geScrollLockHooked) return;
    vp.dataset.geScrollLockHooked = '1';
    let lockedTop = vp.scrollTop;
    vp.addEventListener('scroll', () => {
      if (!consoleAutoScroll) {
        if (Math.abs(vp.scrollTop - lockedTop) > 120 && vp.scrollTop > lockedTop) {
          vp.scrollTop = lockedTop;
        } else {
          lockedTop = vp.scrollTop;
        }
      }
    }, { passive: true });
    vp.__geLockNow = () => { lockedTop = vp.scrollTop; };
  }

  function drawCyberCanvas(canvas, series, color, maxVal, unit, hoverIdx) {
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.round(rect.width * dpr);
    const h = Math.round(rect.height * dpr);
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
    }
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.clearRect(0, 0, w, h);

    const padT = 8 * dpr;
    const padB = 6 * dpr;
    const drawH = Math.max(10, h - padT - padB);
    const pts = series.length ? series : [0, 0];
    const peak = Math.max(maxVal || 100, ...pts, 1);

    // Horizontal cyber guide lines
    ctx.strokeStyle = 'rgba(56, 207, 255, 0.14)';
    ctx.lineWidth = 1 * dpr;
    for (let i = 1; i <= 3; i++) {
      const y = padT + (drawH * i) / 4;
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }

    const stepX = pts.length > 1 ? w / (pts.length - 1) : w;
    const coords = pts.map((v, i) => ({
      x: i * stepX,
      y: padT + drawH - (Math.max(0, v) / peak) * drawH,
      v
    }));

    // Gradient area fill
    const grad = ctx.createLinearGradient(0, padT, 0, h);
    grad.addColorStop(0, color + '55');
    grad.addColorStop(1, color + '04');
    ctx.beginPath();
    ctx.moveTo(coords[0].x, h);
    coords.forEach((p) => ctx.lineTo(p.x, p.y));
    ctx.lineTo(coords[coords.length - 1].x, h);
    ctx.closePath();
    ctx.fillStyle = grad;
    ctx.fill();

    // Neon glowing line
    ctx.save();
    ctx.strokeStyle = color;
    ctx.lineWidth = 2 * dpr;
    ctx.shadowColor = color;
    ctx.shadowBlur = 8 * dpr;
    ctx.beginPath();
    coords.forEach((p, i) => {
      if (i === 0) ctx.moveTo(p.x, p.y);
      else ctx.lineTo(p.x, p.y);
    });
    ctx.stroke();
    ctx.restore();

    // Hover crosshair & value pill
    if (hoverIdx !== null && hoverIdx >= 0 && hoverIdx < coords.length) {
      const p = coords[hoverIdx];
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.45)';
      ctx.setLineDash([3 * dpr, 3 * dpr]);
      ctx.beginPath();
      ctx.moveTo(p.x, 0);
      ctx.lineTo(p.x, h);
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(p.x, p.y, 3.5 * dpr, 0, Math.PI * 2);
      ctx.fill();

      const lbl = `${p.v.toFixed(1)}${unit}`;
      ctx.font = `700 ${10 * dpr}px 'JetBrains Mono', monospace`;
      const tw = ctx.measureText(lbl).width + 10 * dpr;
      const bx = Math.min(w - tw - 4 * dpr, Math.max(4 * dpr, p.x - tw / 2));
      const by = Math.max(4 * dpr, p.y - 20 * dpr);
      ctx.fillStyle = 'rgba(7, 21, 37, 0.92)';
      ctx.fillRect(bx, by, tw, 16 * dpr);
      ctx.strokeStyle = color;
      ctx.lineWidth = 1 * dpr;
      ctx.strokeRect(bx, by, tw, 16 * dpr);
      ctx.fillStyle = '#ffffff';
      ctx.fillText(lbl, bx + 5 * dpr, by + 11.5 * dpr);
    }
  }

  function renderAllCyberCharts() {
    const map = [
      ['ge-hud-cpu-cv', cyberHistory.cpu, '#38cfff', Math.max(100, cyberLimits.cpu || 100), '%'],
      ['ge-hud-ram-cv', cyberHistory.ram, '#34d399', Math.max(128, cyberLimits.memory || 1024), ' MB'],
      ['ge-hud-disk-cv', cyberHistory.disk, '#ffd452', Math.max(256, cyberLimits.disk || 4096), ' MB'],
      ['ge-hud-net-cv', cyberHistory.net, '#ff7b54', 100, ' KB/s']
    ];
    map.forEach(([id, data, col, mx, unit]) => {
      const cv = document.getElementById(id);
      if (!cv) return;
      const hIdx = cv.__geHoverIdx !== undefined ? cv.__geHoverIdx : null;
      drawCyberCanvas(cv, data, col, mx, unit, hIdx);
    });
  }

  function toggleNativeChartsVisibility(hide) {
    document.querySelectorAll('#app [class*="ChartBlock"], #app div:has(> canvas)').forEach((el) => {
      if (el.closest('#ge-cyber-hud') || el.closest('[class*="TerminalContainer"]')) return;
      if (el.querySelector('.xterm')) return;
      el.classList.toggle('ge-native-chart-hidden', Boolean(hide && cfg.cyberCharts));
    });
  }

  async function pollCyberResources(serverId) {
    if (!cfg.cyberCharts || detectPageType() !== 'server') return;
    if (!document.getElementById('ge-cyber-hud')) return;
    try {
      const res = await fetch(`/api/client/servers/${encodeURIComponent(serverId)}/resources`, {
        headers: { 'Accept': 'application/json' },
        credentials: 'same-origin',
        cache: 'no-store'
      });
      if (!res.ok) {
        toggleNativeChartsVisibility(false);
        return;
      }
      const json = await res.json();
      const attr = json && json.attributes;
      if (!attr || !attr.resources) return;

      toggleNativeChartsVisibility(true);
      const r = attr.resources;
      const cpu = Number(r.cpu_absolute || 0);
      const ramMb = Number(r.memory_bytes || 0) / 1048576;
      const diskMb = Number(r.disk_bytes || 0) / 1048576;
      const netTotal = Number(r.network_rx_bytes || 0) + Number(r.network_tx_bytes || 0);
      let netKbps = 0;
      if (cyberPrevNet !== null && netTotal >= cyberPrevNet) {
        netKbps = ((netTotal - cyberPrevNet) / 1024) / 3;
      }
      cyberPrevNet = netTotal;

      const pushCap = (arr, val) => { arr.push(val); if (arr.length > 26) arr.shift(); };
      pushCap(cyberHistory.cpu, cpu);
      pushCap(cyberHistory.ram, ramMb);
      pushCap(cyberHistory.disk, diskMb);
      pushCap(cyberHistory.net, netKbps);

      const setTxt = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
      setTxt('ge-hud-cpu-val', cpu.toFixed(1) + '%');
      setTxt('ge-hud-cpu-sub', `Limit: ${cyberLimits.cpu ? cyberLimits.cpu + '%' : 'Unlimited'}`);
      setTxt('ge-hud-ram-val', formatBytes(r.memory_bytes));
      setTxt('ge-hud-ram-sub', `Limit: ${cyberLimits.memory ? cyberLimits.memory + ' MB' : 'Unlimited'}`);
      setTxt('ge-hud-disk-val', formatBytes(r.disk_bytes));
      setTxt('ge-hud-disk-sub', `Limit: ${cyberLimits.disk ? cyberLimits.disk + ' MB' : 'Unlimited'}`);
      setTxt('ge-hud-net-val', netKbps.toFixed(1) + ' KB/s');
      setTxt('ge-hud-net-sub', `RX ${formatBytes(r.network_rx_bytes)} • TX ${formatBytes(r.network_tx_bytes)}`);

      const st = String(attr.current_state || '').toLowerCase();
      if (cyberLastState && cyberLastState !== st) {
        if (st === 'running') {
          playChime('notify');
          showToast('Server sekarang ONLINE!', 'check');
        } else if (st === 'offline') {
          showToast('Server berhenti (OFFLINE)', 'warning');
        }
      }
      cyberLastState = st;
      renderAllCyberCharts();
    } catch (_) {
      toggleNativeChartsVisibility(false);
    }
  }

  async function mountCyberHud(serverId, anchorTerm) {
    if (!cfg.cyberCharts || !anchorTerm || !anchorTerm.parentElement) return;
    if (document.getElementById('ge-cyber-hud')) return;

    if (cyberHudServerId !== serverId) {
      cyberHudServerId = serverId;
      cyberHistory = { cpu: [], ram: [], disk: [], net: [] };
      cyberPrevNet = null;
      cyberLastState = null;
      try {
        const metaRes = await fetch(`/api/client/servers/${encodeURIComponent(serverId)}`, {
          headers: { 'Accept': 'application/json' },
          credentials: 'same-origin'
        });
        if (metaRes.ok) {
          const mj = await metaRes.json();
          const lim = mj && mj.attributes && mj.attributes.limits;
          if (lim) {
            cyberLimits = {
              memory: Number(lim.memory || 0),
              disk: Number(lim.disk || 0),
              cpu: Number(lim.cpu || 100)
            };
          }
        }
      } catch (_) {}
    }

    const hud = document.createElement('div');
    hud.id = 'ge-cyber-hud';
    const cards = [
      ['cpu', 'CPU LOAD', '#38cfff', 'ge-hud-cpu-val', 'ge-hud-cpu-sub', 'ge-hud-cpu-cv'],
      ['ram', 'MEMORY', '#34d399', 'ge-hud-ram-val', 'ge-hud-ram-sub', 'ge-hud-ram-cv'],
      ['disk', 'DISK SPACE', '#ffd452', 'ge-hud-disk-val', 'ge-hud-disk-sub', 'ge-hud-disk-cv'],
      ['globe', 'NETWORK I/O', '#ff7b54', 'ge-hud-net-val', 'ge-hud-net-sub', 'ge-hud-net-cv']
    ];
    cards.forEach(([ico, title, accent, valId, subId, cvId]) => {
      const card = document.createElement('div');
      card.className = 'ge-hud-card ge-spotlight';
      card.style.setProperty('--ge-hud-accent', accent);
      card.innerHTML =
        `<div class="ge-hud-head"><span class="ge-hud-title">${ICONS[ico]}<span>${title}</span></span><span class="ge-hud-val" id="${valId}">--</span></div>` +
        `<div class="ge-hud-canvas-wrap"><canvas class="ge-hud-canvas" id="${cvId}"></canvas></div>` +
        `<div class="ge-hud-sub"><span id="${subId}">Menghubungkan...</span><span>LIVE</span></div>`;
      const cv = card.querySelector('canvas');
      cv.addEventListener('mousemove', (e) => {
        const r = cv.getBoundingClientRect();
        const frac = Math.max(0, Math.min(1, (e.clientX - r.left) / Math.max(1, r.width)));
        const key = ico === 'globe' ? 'net' : ico;
        const len = cyberHistory[key].length;
        cv.__geHoverIdx = len > 1 ? Math.round(frac * (len - 1)) : 0;
        renderAllCyberCharts();
      });
      cv.addEventListener('mouseleave', () => {
        cv.__geHoverIdx = null;
        renderAllCyberCharts();
      });
      hud.appendChild(card);
    });

    anchorTerm.parentElement.insertBefore(hud, anchorTerm.nextSibling);
    if (cyberHudTimer) clearInterval(cyberHudTimer);
    pollCyberResources(serverId);
    cyberHudTimer = setInterval(() => pollCyberResources(serverId), 3000);
  }

  function enhanceConsolePage() {
    const term = document.querySelector('[class*="TerminalContainer"]');
    if (!term) return;

    setupConsoleTabAutocomplete();
    setupXtermScrollLock();

    const m = window.location.pathname.match(/^\/server\/([^/]+)/);
    if (m && m[1]) {
      mountCyberHud(m[1], term);
    }

    if (document.getElementById('ge-console-bar')) return;

    const bar = document.createElement('div');
    bar.id = 'ge-console-bar';

    const left = document.createElement('div');
    left.className = 'ge-con-group';
    left.innerHTML = '<span class="ge-led-dots"><i></i><i></i><i></i></span>';

    // Quick Power Proxy Buttons
    [
      ['start', 'play', 'Start', 'ge-pwr-start'],
      ['restart', 'restart', 'Restart', 'ge-pwr-restart'],
      ['stop', 'stop', 'Stop', 'ge-pwr-stop']
    ].forEach(([act, ico, lbl, cls]) => {
      const pb = document.createElement('button');
      pb.type = 'button';
      pb.className = 'ge-pwr-btn ' + cls;
      pb.innerHTML = ICONS[ico] + '<span>' + lbl + '</span>';
      pb.addEventListener('click', () => clickNativePowerButton(act));
      left.appendChild(pb);
    });

    const snipWrap = document.createElement('div');
    snipWrap.className = 'ge-con-group';
    snipWrap.id = 'ge-snip-wrap';

    const renderSnippets = () => {
      snipWrap.innerHTML = '';
      userSnippets.forEach((cmd, idx) => {
        const chip = document.createElement('button');
        chip.type = 'button';
        chip.className = 'ge-snip-chip';
        const tx = document.createElement('span');
        tx.textContent = cmd;
        chip.appendChild(tx);
        if (idx >= DEFAULT_SNIPPETS.length) {
          const dx = document.createElement('span');
          dx.className = 'ge-snip-del';
          dx.textContent = '×';
          dx.title = 'Hapus snippet';
          dx.addEventListener('click', (ev) => {
            ev.stopPropagation();
            userSnippets.splice(idx, 1);
            try { localStorage.setItem(SNIPS_KEY, JSON.stringify(userSnippets)); } catch (_) {}
            renderSnippets();
          });
          chip.appendChild(dx);
        }
        chip.addEventListener('click', () => sendNativeConsoleCommand(cmd));
        snipWrap.appendChild(chip);
      });
      const addBtn = document.createElement('button');
      addBtn.type = 'button';
      addBtn.className = 'ge-snip-chip';
      addBtn.textContent = '+ Snippet';
      addBtn.addEventListener('click', () => {
        const next = prompt('Tambah perintah cepat baru (misal: whitelist add Steve):');
        if (next && next.trim()) {
          userSnippets.push(next.trim().slice(0, 64));
          try { localStorage.setItem(SNIPS_KEY, JSON.stringify(userSnippets)); } catch (_) {}
          renderSnippets();
        }
      });
      snipWrap.appendChild(addBtn);
    };
    renderSnippets();
    left.appendChild(snipWrap);

    const right = document.createElement('div');
    right.className = 'ge-con-group';

    [['all', 'All'], ['warn', 'Warn'], ['error', 'Error']].forEach(([key, lbl]) => {
      const fb = document.createElement('button');
      fb.type = 'button';
      fb.className = 'ge-chip' + (consoleFilter === key ? ' active' : '');
      fb.textContent = lbl;
      fb.dataset.flt = key;
      fb.addEventListener('click', () => {
        consoleFilter = key;
        right.querySelectorAll('.ge-chip[data-flt]').forEach((el) => el.classList.remove('active'));
        fb.classList.add('active');
        applyConsoleLogFilter();
      });
      right.appendChild(fb);
    });

    // Pause / Resume Auto-Scroll Button
    const scrollBtn = document.createElement('button');
    scrollBtn.type = 'button';
    scrollBtn.className = 'ge-chip' + (consoleAutoScroll ? '' : ' paused');
    scrollBtn.textContent = consoleAutoScroll ? '⏸ Scroll' : '▶ Resume';
    scrollBtn.title = 'Kunci / lanjutkan auto-scroll log terminal';
    scrollBtn.addEventListener('click', () => {
      consoleAutoScroll = !consoleAutoScroll;
      scrollBtn.textContent = consoleAutoScroll ? '⏸ Scroll' : '▶ Resume';
      scrollBtn.classList.toggle('paused', !consoleAutoScroll);
      const vp = document.querySelector('.xterm-viewport');
      if (vp) {
        if (!consoleAutoScroll && vp.__geLockNow) vp.__geLockNow();
        else if (consoleAutoScroll) vp.scrollTop = vp.scrollHeight;
      }
      showToast(consoleAutoScroll ? 'Auto-scroll dilanjutkan' : 'Auto-scroll dijeda (aman baca log)', 'terminal');
    });

    const copyBtn = document.createElement('button');
    copyBtn.type = 'button';
    copyBtn.className = 'ge-chip';
    copyBtn.innerHTML = ICONS.copy + '<span>Copy</span>';
    copyBtn.addEventListener('click', () => {
      const rows = Array.from(document.querySelectorAll('.xterm-rows > div')).map((r) => r.textContent || '').join('\n').trim();
      if (rows && navigator.clipboard) {
        navigator.clipboard.writeText(rows).then(() => showToast('Log terminal disalin!', 'copy')).catch(() => {});
      }
    });

    const zenBtn = document.createElement('button');
    zenBtn.type = 'button';
    zenBtn.className = 'ge-chip';
    zenBtn.innerHTML = ICONS.zen + '<span>Zen</span>';
    zenBtn.addEventListener('click', () => setZenMode(!zenMode));

    right.appendChild(scrollBtn);
    right.appendChild(copyBtn);
    right.appendChild(zenBtn);

    bar.appendChild(left);
    bar.appendChild(right);
    if (term.parentElement) term.parentElement.insertBefore(bar, term);
  }

  function enhanceFileManagerBar() {
    if (!window.location.pathname.includes('/files')) return;
    const editor = document.querySelector('.cm-editor, .CodeMirror');
    const target = editor || document.querySelector('[class*="FileObjectRow"], [class*="PageContentBlock"] > div');
    if (!target || !target.parentElement || document.getElementById('ge-file-bar')) return;

    const bar = document.createElement('div');
    bar.id = 'ge-file-bar';
    const isEd = Boolean(editor);
    bar.innerHTML =
      `<span class="ge-file-bar-title">${isEd ? ICONS.code : ICONS.folder}<span>${isEd ? 'Astra Code Editor' : 'Astra File Manager'}</span></span>` +
      '<div class="ge-con-group">' +
        `<button type="button" class="ge-chip" id="ge-file-zen">${ICONS.zen}<span>Zen Mode</span></button>` +
      '</div>';
    bar.querySelector('#ge-file-zen').addEventListener('click', () => setZenMode(!zenMode));
    target.parentElement.insertBefore(bar, target);
  }

  // ===========================================================================
  // ENHANCE LOGIN (3D Tilt + Radar Crest + Eye Toggle + Auth Bar)
  // ===========================================================================
  function enhanceLoginView() {
    const container = document.querySelector('[class*="LoginFormContainer"]');
    if (!container) return;

    if (!document.getElementById('ge-auth-brand')) {
      const hdr = document.createElement('div');
      hdr.id = 'ge-auth-brand';
      hdr.innerHTML =
        `<div class="ge-auth-crest"><img src="${BUILTIN_FAV}" alt="GE"/></div>` +
        '<div class="ge-auth-title" id="ge-auth-title"></div>' +
        '<div class="ge-auth-divider"></div>' +
        '<span id="ge-auth-sub"></span>';
      hdr.querySelector('#ge-auth-title').appendChild(brandHtml());
      hdr.querySelector('#ge-auth-sub').textContent = cfg.brandSubtitle || '';
      container.prepend(hdr);
    }

    const card = container.querySelector(':scope > div:not(#ge-auth-brand)');
    if (card && !card.dataset.geAuthReady) {
      card.dataset.geAuthReady = '1';
      const bar = document.createElement('div');
      bar.id = 'ge-auth-bar';
      card.prepend(bar);

      // Smooth 3D hover tilt
      card.addEventListener('mousemove', (e) => {
        if (userPrefs.reduceMotion) return;
        const r = card.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        card.style.transform = `rotateX(${(-y * 5).toFixed(2)}deg) rotateY(${(x * 5).toFixed(2)}deg)`;
      });
      card.addEventListener('mouseleave', () => {
        card.style.transform = '';
      });

      // Password eye toggle
      const passInput = card.querySelector('input[type="password"]');
      if (passInput && passInput.parentElement && !passInput.parentElement.querySelector('.ge-pass-eye')) {
        passInput.parentElement.classList.add('ge-pass-wrap');
        passInput.style.paddingRight = '42px';
        const eyeBtn = document.createElement('button');
        eyeBtn.type = 'button';
        eyeBtn.className = 'ge-pass-eye';
        eyeBtn.title = 'Tampilkan / Sembunyikan Password';
        eyeBtn.innerHTML = ICONS.eye;
        eyeBtn.addEventListener('click', () => {
          passInput.type = passInput.type === 'password' ? 'text' : 'password';
        });
        passInput.parentElement.appendChild(eyeBtn);
      }

      // Submit 3-Step Cyber Auth Sequence (non-blocking, CSRF intact)
      const seqEl = document.createElement('div');
      seqEl.id = 'ge-auth-seq';
      seqEl.innerHTML = '<span class="ge-pulse-dot"></span><span id="ge-auth-seq-txt">[1/3] Memverifikasi kredensial...</span>';
      const form = card.querySelector('form');
      if (form) {
        form.prepend(seqEl);
        form.addEventListener('submit', () => {
          seqEl.classList.add('show');
          const txt = seqEl.querySelector('#ge-auth-seq-txt');
          bar.style.width = '40%';
          if (txt) txt.textContent = '[1/3] Memverifikasi kredensial...';
          setTimeout(() => {
            bar.style.width = '72%';
            if (txt) txt.textContent = '[2/3] Mengenkripsi sesi Astra...';
          }, 320);
          setTimeout(() => {
            bar.style.width = '94%';
            if (txt) txt.textContent = '[3/3] Menghubungkan ke Dashboard...';
          }, 760);
        });
      }
    }
  }

  // ===========================================================================
  // UNIVERSAL RETRO ICONS + DASHBOARD PIN & FILTER + SPOTLIGHT
  // ===========================================================================
  function mapDataIconName(raw) {
    const k = String(raw || '').toLowerCase();
    if (!k) return null;
    if (k.includes('server') || k.includes('cubes') || k.includes('layer')) return 'server';
    if (k.includes('terminal') || k.includes('console')) return 'terminal';
    if (k.includes('folder')) return 'folder';
    if (k.includes('file-archive') || k.includes('archive') || k.includes('box')) return 'archive';
    if (k.includes('file-code') || k.includes('code')) return 'code';
    if (k.includes('file')) return 'file';
    if (k.includes('database')) return 'database';
    if (k.includes('clock') || k.includes('history') || k.includes('calendar')) return 'clock';
    if (k.includes('users') || k.includes('user-friends') || k.includes('user-plus')) return 'users';
    if (k.includes('user')) return 'account';
    if (k.includes('network') || k.includes('globe') || k.includes('ethernet') || k.includes('wifi')) return 'globe';
    if (k.includes('microchip') || k.includes('cpu')) return 'cpu';
    if (k.includes('memory')) return 'ram';
    if (k.includes('hdd') || k.includes('save') || k.includes('disk')) return 'disk';
    if (k.includes('rocket') || k.includes('bolt')) return 'startup';
    if (k.includes('cog') || k.includes('wrench') || k.includes('sliders')) return 'settings';
    if (k.includes('key')) return 'key';
    if (k.includes('shield')) return 'shield';
    if (k.includes('lock') || k.includes('unlock')) return 'lock';
    if (k.includes('sign-out') || k.includes('power')) return 'logout';
    if (k.includes('search')) return 'search';
    if (k.includes('bell')) return 'bell';
    if (k.includes('trash')) return 'trash';
    if (k.includes('pencil') || k.includes('edit')) return 'edit';
    if (k.includes('copy') || k.includes('clipboard')) return 'copy';
    if (k.includes('plus')) return 'plus';
    if (k.includes('download')) return 'download';
    if (k.includes('upload')) return 'upload';
    if (k.includes('play')) return 'play';
    if (k.includes('redo') || k.includes('sync') || k.includes('refresh')) return 'restart';
    if (k.includes('stop') || k.includes('skull') || k.includes('ban')) return 'stop';
    if (k.includes('exclamation') || k.includes('warning')) return 'warning';
    if (k.includes('check')) return 'check';
    if (k.includes('times') || k.includes('close')) return 'close';
    if (k.includes('eye')) return 'eye';
    if (k.includes('chevron') || k.includes('angle') || k.includes('arrow')) return 'chevron';
    if (k.includes('external') || k.includes('link')) return 'external';
    if (k.includes('comment')) return 'chat';
    if (k.includes('chart') || k.includes('heartbeat') || k.includes('wave')) return 'activity';
    return null;
  }

  function applyDashFilter() {
    document.querySelectorAll('#app a[href^="/server/"]').forEach((card) => {
      const sid = (card.getAttribute('href') || '').replace('/server/', '').split('/')[0];
      const isPinned = pinnedServers.includes(sid);
      const isOnline = Boolean(card.querySelector('.bg-green-500, .bg-emerald-500'));
      card.classList.toggle('ge-server-pinned', isPinned);

      let show = true;
      if (dashFilter === 'online') show = isOnline;
      else if (dashFilter === 'offline') show = !isOnline;
      else if (dashFilter === 'pinned') show = isPinned;
      card.classList.toggle('ge-server-hidden', !show);
    });
  }

  function ensureDashToolbar(gridParent) {
    if (!gridParent || document.getElementById('ge-dash-toolbar')) return;
    const tb = document.createElement('div');
    tb.id = 'ge-dash-toolbar';
    const grp = document.createElement('div');
    grp.className = 'ge-filter-group';

    [['all', 'Semua'], ['online', 'Online'], ['offline', 'Offline'], ['pinned', 'Dipin ★']].forEach(([id, lbl]) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'ge-chip' + (dashFilter === id ? ' active' : '');
      b.textContent = lbl;
      b.addEventListener('click', () => {
        dashFilter = id;
        grp.querySelectorAll('.ge-chip').forEach((c) => c.classList.remove('active'));
        b.classList.add('active');
        applyDashFilter();
      });
      grp.appendChild(b);
    });

    const info = document.createElement('span');
    info.className = 'ge-chat-sub';
    info.textContent = 'Klik ★ untuk menyematkan server ke atas';
    tb.appendChild(grp);
    tb.appendChild(info);
    if (gridParent.parentElement) gridParent.parentElement.insertBefore(tb, gridParent);
  }

  function enhanceRetroAndCards() {
    const pageType = detectPageType();

    // 1. Dashboard Server Cards: Auto Game Icon + Pin + Quick Actions + Filter
    const serverCards = document.querySelectorAll('#app a[href^="/server/"]');
    if (serverCards.length > 0 && pageType === 'client') {
      const parent = serverCards[0].parentElement;
      if (parent) {
        parent.classList.add('ge-server-grid');
        ensureDashToolbar(parent);
      }
    }

    serverCards.forEach((card) => {
      const href = card.getAttribute('href') || '';
      const sid = href.replace('/server/', '').split('/')[0];
      if (cfg.retroIcons) {
        const gameIco = detectGameIcon(card.textContent || '');
        const cardSvg = card.querySelector('.icon svg, [class*="icon"] svg, > div:first-child svg');
        if (cardSvg) cardSvg.dataset.geRetroIcon = gameIco;
      }

      if (cfg.showQuickActions && pageType === 'client' && /^\/server\/[^/]+$/.test(href)) {
        if (!card.querySelector('.ge-qa-bar')) {
          const bar = document.createElement('div');
          bar.className = 'ge-qa-bar';
          [
            ['terminal', 'Console', href],
            ['folder', 'Files', href + '/files'],
            ['startup', 'Startup', href + '/startup'],
            ['settings', 'Settings', href + '/settings']
          ].forEach(([ico, label, dest]) => {
            const b = document.createElement('button');
            b.type = 'button';
            b.className = 'ge-qa-btn';
            b.innerHTML = ICONS[ico] + '<span>' + label + '</span>';
            b.addEventListener('click', (ev) => {
              ev.preventDefault();
              ev.stopPropagation();
              window.location.href = dest;
            });
            bar.appendChild(b);
          });

          const pinBtn = document.createElement('button');
          pinBtn.type = 'button';
          const isPin = pinnedServers.includes(sid);
          pinBtn.className = 'ge-qa-btn ge-qa-pin' + (isPin ? ' pinned' : '');
          pinBtn.title = 'Sematkan server ke posisi atas';
          pinBtn.innerHTML = (isPin ? ICONS.star_filled : ICONS.star);
          pinBtn.addEventListener('click', (ev) => {
            ev.preventDefault();
            ev.stopPropagation();
            const idx = pinnedServers.indexOf(sid);
            if (idx >= 0) {
              pinnedServers.splice(idx, 1);
              pinBtn.classList.remove('pinned');
              pinBtn.innerHTML = ICONS.star;
              showToast('Pin server dilepas', 'star');
            } else {
              pinnedServers.push(sid);
              pinBtn.classList.add('pinned');
              pinBtn.innerHTML = ICONS.star_filled;
              showToast('Server disematkan ke atas!', 'star_filled');
            }
            try { localStorage.setItem(PINS_KEY, JSON.stringify(pinnedServers)); } catch (_) {}
            applyDashFilter();
          });
          bar.appendChild(pinBtn);
          card.appendChild(bar);
        }
      }
    });
    if (serverCards.length > 0 && pageType === 'client') applyDashFilter();

    // 2. StatBlocks (Icons + One-Click Copy IP/Address)
    document.querySelectorAll('[class*="StatBlock"]').forEach((block) => {
      const txt = (block.textContent || '').toLowerCase();
      if (cfg.retroIcons) {
        const svg = block.querySelector('svg');
        if (svg) {
          if (txt.includes('cpu')) svg.dataset.geRetroIcon = 'cpu';
          else if (txt.includes('memory') || txt.includes('ram')) svg.dataset.geRetroIcon = 'ram';
          else if (txt.includes('disk') || txt.includes('storage')) svg.dataset.geRetroIcon = 'disk';
          else if (txt.includes('address') || txt.includes('network') || txt.includes('ip')) svg.dataset.geRetroIcon = 'globe';
          else if (txt.includes('uptime')) svg.dataset.geRetroIcon = 'clock';
          else if (!svg.dataset.geRetroIcon) svg.dataset.geRetroIcon = 'server';
        }
      }
      if ((txt.includes('address') || /\d+\.\d+\.\d+\.\d+:\d+/.test(txt)) && !block.dataset.geCopyReady) {
        block.dataset.geCopyReady = '1';
        block.style.cursor = 'pointer';
        block.title = 'Klik untuk menyalin Address';
        block.addEventListener('click', () => {
          const m = (block.textContent || '').match(/[a-zA-Z0-9.-]+:\d+/);
          if (m && navigator.clipboard) {
            navigator.clipboard.writeText(m[0]).then(() => showToast('Disalin: ' + m[0], 'copy')).catch(() => {});
          }
        });
      }
    });

    // 3. Console Bar, Cyber HUD & File Manager Zen Bar
    if (pageType === 'server') {
      enhanceConsolePage();
      enhanceFileManagerBar();
      if (consoleFilter !== 'all') applyConsoleLogFilter();
    } else if (cyberHudTimer) {
      clearInterval(cyberHudTimer);
      cyberHudTimer = null;
    }

    // 4. File Manager Icons
    if (cfg.retroIcons && window.location.pathname.includes('/files')) {
      document.querySelectorAll('[class*="FileObjectRow"], [class*="GreyRowBox"]').forEach((row) => {
        const first = row.querySelector('svg');
        if (!first) return;
        const txt = (row.textContent || '').toLowerCase();
        const isDir = Boolean(row.querySelector('a[href*="#/"]')) || first.getAttribute('data-icon') === 'folder';
        if (isDir) first.dataset.geRetroIcon = 'folder';
        else if (/\.(zip|tar|gz|rar|7z|jar)\b/.test(txt)) first.dataset.geRetroIcon = 'archive';
        else if (/\.(js|ts|py|php|json|yml|yaml|properties|sh|cfg|ini|html|css)\b/.test(txt)) first.dataset.geRetroIcon = 'code';
        else if (row.querySelector('input[type="checkbox"]')) first.dataset.geRetroIcon = 'file';
      });
    }

    // 5. Universal Scan of All Remaining Small React SVGs
    if (cfg.retroIcons) {
      document.querySelectorAll('#app svg').forEach((svg) => {
        if (svg.dataset.geRetroIcon) return;
        const rect = svg.getBoundingClientRect();
        if (rect.width > 42 || rect.height > 42) return;
        const byData = mapDataIconName(svg.getAttribute('data-icon'));
        if (byData) { svg.dataset.geRetroIcon = byData; return; }
        const parent = svg.closest('button, a, [role="button"], [class*="MessageBox"]');
        if (parent) {
          const hint = ((parent.getAttribute('href') || '') + ' ' + (parent.getAttribute('title') || '') + ' ' + (parent.getAttribute('aria-label') || '') + ' ' + (parent.textContent || '')).toLowerCase();
          if (hint.includes('sign out') || hint.includes('logout')) svg.dataset.geRetroIcon = 'logout';
          else if (hint.includes('search')) svg.dataset.geRetroIcon = 'search';
          else if (hint.includes('delete') || hint.includes('remove') || hint.includes('trash')) svg.dataset.geRetroIcon = 'trash';
          else if (hint.includes('download')) svg.dataset.geRetroIcon = 'download';
          else if (hint.includes('upload')) svg.dataset.geRetroIcon = 'upload';
          else if (hint.includes('copy')) svg.dataset.geRetroIcon = 'copy';
          else if (hint.includes('edit') || hint.includes('rename')) svg.dataset.geRetroIcon = 'edit';
          else if (hint.includes('create') || hint.includes('new') || hint.includes('add')) svg.dataset.geRetroIcon = 'plus';
          else if (hint.includes('restart')) svg.dataset.geRetroIcon = 'restart';
          else if (hint.includes('start')) svg.dataset.geRetroIcon = 'play';
          else if (hint.includes('stop') || hint.includes('kill')) svg.dataset.geRetroIcon = 'stop';
          else if (hint.includes('sftp') || hint.includes('launch')) svg.dataset.geRetroIcon = 'external';
          else if (hint.includes('/admin')) svg.dataset.geRetroIcon = 'settings';
          else if (hint.includes('/account')) svg.dataset.geRetroIcon = 'account';
          else if (parent.className && String(parent.className).includes('MessageBox')) svg.dataset.geRetroIcon = 'warning';
        }
      });
    }
  }

  function setupCursorSpotlight() {
    document.addEventListener('mousemove', (e) => {
      if (userPrefs.reduceMotion) return;
      const target = e.target && e.target.closest ? e.target.closest('[class*="ServerRow"], [class*="StatBlock"], .ge-spotlight') : null;
      if (!target) return;
      const r = target.getBoundingClientRect();
      target.style.setProperty('--ge-mx', (e.clientX - r.left) + 'px');
      target.style.setProperty('--ge-my', (e.clientY - r.top) + 'px');
    }, { passive: true });
  }

  // ===========================================================================
  // QUICK SEARCH COMMAND PALETTE (Ctrl+K)
  // ===========================================================================
  let cachedServers = [];
  let serversFetched = false;

  async function loadClientServersForSearch() {
    if (serversFetched || !isLoggedIn() || detectPageType() === 'auth') return;
    serversFetched = true;
    try {
      const res = await fetch('/api/client?per_page=50', {
        headers: { 'Accept': 'application/json' },
        credentials: 'same-origin'
      });
      if (!res.ok) return;
      const json = await res.json();
      if (json && Array.isArray(json.data)) {
        cachedServers = json.data.map((item) => ({
          id: item.attributes && item.attributes.identifier,
          name: item.attributes && item.attributes.name,
          desc: (item.attributes && item.attributes.description) || ''
        })).filter((s) => s.id && s.name);
      }
    } catch (_) {}
  }

  function buildCmdPalette() {
    if (document.getElementById('ge-cmd-overlay')) return;
    const ov = document.createElement('div');
    ov.id = 'ge-cmd-overlay';
    ov.innerHTML =
      '<div id="ge-cmd-box">' +
        '<div class="ge-cmd-head">' +
          ICONS.search +
          '<input type="text" id="ge-cmd-input" placeholder="Cari server, halaman, Global Chat, atau Zen Mode..." autocomplete="off"/>' +
          '<span class="ge-kbd">ESC</span>' +
        '</div>' +
        '<div id="ge-cmd-list"></div>' +
      '</div>';
    ov.addEventListener('click', (e) => { if (e.target === ov) closeCmdPalette(); });
    document.body.appendChild(ov);

    const inp = document.getElementById('ge-cmd-input');
    if (inp) {
      inp.addEventListener('input', () => renderCmdResults(inp.value));
      inp.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeCmdPalette();
        else if (e.key === 'Enter') {
          const first = document.querySelector('#ge-cmd-list .ge-cmd-item');
          if (first) first.click();
        }
      });
    }
  }

  function openCmdPalette() {
    if (!cfg.showQuickSearch || detectPageType() === 'auth') return;
    buildCmdPalette();
    const ov = document.getElementById('ge-cmd-overlay');
    const inp = document.getElementById('ge-cmd-input');
    if (!ov) return;
    ov.classList.add('open');
    if (inp) { inp.value = ''; inp.focus(); }
    loadClientServersForSearch().then(() => renderCmdResults(inp ? inp.value : ''));
    renderCmdResults('');
  }

  function closeCmdPalette() {
    const ov = document.getElementById('ge-cmd-overlay');
    if (ov) ov.classList.remove('open');
  }

  function renderCmdResults(query) {
    const list = document.getElementById('ge-cmd-list');
    if (!list) return;
    const q = String(query || '').trim().toLowerCase();
    const items = [
      { ico: 'dashboard', label: 'Dashboard', tag: 'Halaman', action: () => triggerSpaOrNavigate('/') }
    ];
    if (cfg.chatEnabled && isLoggedIn()) {
      items.push({ ico: 'chat', label: cfg.chatTitle || 'Global Chat', tag: 'Chat', action: () => setChatOpen(true) });
    }
    items.push({ ico: 'zen', label: zenMode ? 'Keluar Zen Mode' : 'Aktifkan Zen / Focus Mode', tag: 'Aksi', action: () => setZenMode(!zenMode) });
    items.push({ ico: 'help', label: 'Bantuan & Panduan Panel', tag: 'Support', action: () => toggleDrawer('ge-help-drawer') });
    items.push({ ico: 'sliders', label: 'Preferensi Tampilan Personal', tag: 'Pengaturan', action: () => toggleDrawer('ge-prefs-modal') });
    items.push({ ico: 'account', label: 'Account Settings', tag: 'Akun', action: () => triggerSpaOrNavigate('/account') });
    items.push({ ico: 'key', label: 'API Keys', tag: 'Akun', action: () => triggerSpaOrNavigate('/account/api') });
    items.push({ ico: 'shield', label: 'SSH Keys', tag: 'Akun', action: () => triggerSpaOrNavigate('/account/ssh') });
    if (window.__GE_IS_ADMIN__ === true) {
      items.push({ ico: 'settings', label: 'Admin Panel', tag: 'Admin', action: () => { window.location.href = '/admin'; } });
    }

    const srvList = cachedServers.length
      ? cachedServers
      : Array.from(document.querySelectorAll('#app a[href^="/server/"]')).map((a) => ({
          id: (a.getAttribute('href') || '').replace('/server/', '').split('/')[0],
          name: (a.querySelector('p')?.textContent || a.textContent || 'Server').trim().slice(0, 40),
          desc: ''
        }));

    srvList.forEach((s) => {
      items.push({
        ico: detectGameIcon(s.name + ' ' + s.desc),
        label: s.name,
        tag: 'Server • ' + s.id,
        action: () => { window.location.href = '/server/' + s.id; }
      });
    });

    const filtered = q ? items.filter((it) => (it.label + ' ' + it.tag).toLowerCase().includes(q)) : items;
    list.innerHTML = '';
    if (!filtered.length) {
      list.innerHTML = '<div class="ge-cmd-empty">Tidak ada hasil.</div>';
      return;
    }
    filtered.slice(0, 14).forEach((it, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'ge-cmd-item' + (idx === 0 ? ' selected' : '');
      btn.innerHTML = `<span class="ge-side-ico">${ICONS[it.ico] || ICONS.dot}</span><span></span><span class="ge-cmd-tag"></span>`;
      btn.children[1].textContent = it.label;
      btn.children[2].textContent = it.tag;
      btn.addEventListener('click', () => { closeCmdPalette(); it.action(); });
      list.appendChild(btn);
    });
  }

  function patchChartTheme() {
    try {
      const C = window.Chart;
      if (C && C.defaults) {
        if (C.defaults.color !== undefined) C.defaults.color = '#a6cde6';
        if (C.defaults.borderColor !== undefined) C.defaults.borderColor = 'rgba(56, 207, 255, 0.14)';
        if (C.defaults.font) C.defaults.font.family = "'JetBrains Mono', monospace";
      }
    } catch (_) {}
  }

  // ===========================================================================
  // APPLY CONFIG & DYNAMIC VIEW SYNC
  // ===========================================================================
  function enhanceDynamicViews() {
    const pageType = detectPageType();
    document.body.dataset.gePage = pageType;
    if (pageType === 'auth') enhanceLoginView();

    const navLogo = document.querySelector('[class*="NavigationBar"] a[href="/"]');
    if (navLogo) {
      let geBrand = document.getElementById('ge-nav-brand');
      if (!geBrand) {
        geBrand = document.createElement('span');
        geBrand.id = 'ge-nav-brand';
        navLogo.textContent = '';
        navLogo.appendChild(geBrand);
      }
      geBrand.innerHTML = '';
      geBrand.appendChild(brandHtml());
    }

    enhanceRetroAndCards();
    updateTopbarState();
    renderSidebar();
  }

  function applyConfig(next) {
    cfg = { ...DEFAULTS, ...next };
    const alpha = Math.max(20, Math.min(95, Number(cfg.opacity) || 64)) / 100;
    const alphaStrong = Math.min(0.95, alpha + 0.22);
    const rgb = hexToRgb(cfg.surfaceHex);
    const r = document.documentElement.style;
    r.setProperty('--ge-primary', userPrefs.accentOverride || cfg.primary);
    r.setProperty('--ge-secondary', cfg.secondary);
    r.setProperty('--ge-bg-1', cfg.bg1);
    r.setProperty('--ge-bg-2', cfg.bg2);
    r.setProperty('--ge-surface-rgb', rgb);
    r.setProperty('--ge-surface-alpha', alpha.toFixed(2));
    r.setProperty('--ge-surface-alpha-strong', alphaStrong.toFixed(2));
    r.setProperty('--ge-surface', `rgba(${rgb}, ${alpha.toFixed(2)})`);
    r.setProperty('--ge-surface-strong', `rgba(${rgb}, ${alphaStrong.toFixed(2)})`);
    r.setProperty('--ge-ink', cfg.inkHex || '#071322');
    r.setProperty('--ge-text', cfg.text);
    r.setProperty('--ge-muted', cfg.muted);
    r.setProperty('--ge-blur', (Math.max(0, Math.min(36, Number(cfg.blur) || 0))) + 'px');
    r.setProperty('--ge-radius', (Math.max(0, Math.min(28, Number(cfg.radius) || 0))) + 'px');
    r.setProperty('--ge-bg-overlay', (Math.max(0, Math.min(90, Number(cfg.bgOverlay) || 0)) / 100).toFixed(2));

    document.body.dataset.geRetroIcons = String(Boolean(cfg.retroIcons));
    document.body.dataset.geCyberCharts = String(Boolean(cfg.cyberCharts));
    document.body.dataset.geQuickActions = String(Boolean(cfg.showQuickActions));
    document.body.dataset.geGlass = String(Boolean(cfg.glass));
    document.body.dataset.geRetro = String(Boolean(cfg.retro));
    document.body.dataset.geManga = String(Boolean(cfg.manga));
    document.body.dataset.geBubbles = String(Boolean(cfg.bubbles));
    document.body.dataset.geTopbar = String(Boolean(cfg.showTopbar));
    document.body.dataset.geSidebar = String(Boolean(cfg.showSidebar));
    document.body.dataset.geGrid = String(Boolean(cfg.serverGrid));

    const imgEl = document.getElementById('ge-ocean-bg-img');
    if (imgEl) {
      let chosenUrl = '';
      if (cfg.bgMode === 'custom-url') chosenUrl = safeUrl(cfg.bgUrl);
      else if (cfg.bgMode === 'anime-svg') chosenUrl = BUILTIN_BG;
      if (chosenUrl) {
        imgEl.style.backgroundImage = `url("${chosenUrl}")`;
        imgEl.classList.add('has-img');
      } else {
        imgEl.style.backgroundImage = '';
        imgEl.classList.remove('has-img');
      }
    }

    const banner = document.getElementById('ge-ocean-banner');
    const bMsg = document.getElementById('ge-banner-msg');
    if (banner && bMsg) {
      const msg = String(cfg.announcement || '').trim();
      bMsg.textContent = msg;
      banner.classList.toggle('visible', Boolean(msg));
    }

    const authTitle = document.getElementById('ge-auth-title');
    const authSub = document.getElementById('ge-auth-sub');
    if (authTitle) { authTitle.innerHTML = ''; authTitle.appendChild(brandHtml()); }
    if (authSub) authSub.textContent = cfg.brandSubtitle || '';

    const customStyle = document.getElementById('ge-custom-css');
    if (customStyle) customStyle.textContent = String(cfg.customCss || '');

    if (!cfg.chatEnabled && chatOpen) setChatOpen(false);
    applyUserPrefs();
    refreshHelpLinks();
    renderChatState();
    updateEditorVisibility();
    enhanceDynamicViews();
  }

  // ===========================================================================
  // ADMIN-ONLY THEME & PROTECT STUDIO v1 (Strict Root Admin Access + Live API Save)
  // ===========================================================================
  const PROTECT_GROUPS = [
    {
      title: 'Menu & Sistem Admin (/admin)',
      items: [
        ['admin_settings', 'Kunci Menu Settings', 'Hanya Owner Panel yang bisa membuka & mengubah Panel Settings'],
        ['admin_mail', 'Kunci Menu Mail', 'Lindungi konfigurasi SMTP & Mail agar tidak dilihat sub-admin'],
        ['admin_advanced', 'Kunci Menu Advanced', 'Batasi akses Advanced Settings (reCAPTCHA, HTTP, dll)'],
        ['admin_locations', 'Kunci Menu Locations', 'Cegah sub-admin membuat, mengubah, atau menghapus Location'],
        ['admin_nodes', 'Kunci Menu Nodes', 'Lindungi konfigurasi Node & Daemon token Wings'],
        ['admin_nests_eggs', 'Kunci Nests & Eggs', 'Lindungi konfigurasi Nest, Egg, dan script instalasi'],
        ['admin_mounts', 'Kunci Menu Mounts', 'Batasi pengelolaan Mount volume server hanya untuk Owner'],
        ['admin_databases', 'Kunci Database Hosts', 'Lindungi kredensial root Database Host panel'],
        ['admin_sidebar_hide', 'Sembunyikan Sidebar Terkunci', 'Otomatis sembunyikan menu Admin yang terkunci di sidebar']
      ]
    },
    {
      title: 'User & API Keys',
      items: [
        ['admin_users', 'Isolasi & Kunci User', 'Sub-admin hanya lihat dirinya sendiri; cegah buat/edit/hapus user lain'],
        ['admin_api_isolation', 'Isolasi Admin API Key', 'Sub-admin hanya bisa lihat & kelola Application API Key miliknya'],
        ['client_api_limit', 'Limit Client API Key (10)', 'Batasi maksimal 10 Client API Key per akun pengguna'],
        ['client_two_factor', 'Kunci Pengaturan 2FA', 'Batasi aktivasi/nonaktif Two-Step Verification hanya Owner']
      ]
    },
    {
      title: 'Anti-Rusuh Server Admin',
      items: [
        ['server_list_isolation', 'Isolasi Daftar Server Admin', 'Sub-admin hanya melihat & mengelola server miliknya di /admin'],
        ['server_delete', 'Anti-Hapus Server Orang Lain', 'Cegah penghapusan / force-delete server milik orang lain'],
        ['server_reinstall', 'Anti-Reinstall Server Orang Lain', 'Cegah reinstall & toggle install server milik orang lain'],
        ['server_suspend', 'Anti-Suspend Server Orang Lain', 'Cegah suspend / unsuspend server milik orang lain'],
        ['server_details_build_startup', 'Anti-Edit Detail / Build / Startup', 'Cegah ubah nama, RAM/CPU/Disk, dan startup server orang lain'],
        ['server_transfer', 'Anti-Transfer Server Orang Lain', 'Cegah transfer server orang lain antar node'],
        ['server_databases', 'Anti-Edit Database Server Lain', 'Cegah buat atau hapus database di server orang lain']
      ]
    },
    {
      title: 'Client Server & File Manager',
      items: [
        ['client_server_view', 'Kunci View Server Client', 'Hanya Owner Panel atau pemilik server yang dapat mengakses server'],
        ['client_files', 'Kunci File Manager Client', 'Blokir akses baca/tulis/hapus file server bukan milik sendiri']
      ]
    }
  ];

  let protectState = {
    master_enabled: true,
    protect_owner_only: true,
    owner_ids: [1],
    modules: {}
  };
  let protectCanEdit = false;
  let protectIsOwner = false;
  let protectLoaded = false;

  function canAccessEditor() {
    // STRICTLY ROOT ADMIN ONLY — regular users can never see or open settings
    return window.__GE_IS_ADMIN__ === true;
  }

  function updateEditorVisibility() {
    const btn = document.getElementById('ge-editor-toggle');
    if (btn) btn.classList.toggle('visible', canAccessEditor());
  }

  async function sha256Hex(str) {
    const enc = new TextEncoder().encode(str);
    const buf = await crypto.subtle.digest('SHA-256', enc);
    return Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, '0')).join('');
  }

  async function verifyPinIfNeeded() {
    if (!serverCfg.requirePin || !serverCfg.pinHash || pinUnlocked) return true;
    if (!window.crypto || !window.crypto.subtle) {
      alert('PIN Lock butuh HTTPS/localhost. Ubah atau matikan PIN lewat CLI: sudo astra-theme set-pin');
      return false;
    }
    const input = prompt('Masukkan PIN Astra-theme Studio:');
    if (input === null) return false;
    const digest = await sha256Hex(PIN_SALT + input);
    if (digest === String(serverCfg.pinHash).toLowerCase()) {
      pinUnlocked = true;
      return true;
    }
    alert('PIN salah.');
    return false;
  }

  function fieldEl(labelText, inputEl) {
    const wrap = document.createElement('div');
    wrap.className = 'ge-field';
    const lbl = document.createElement('label');
    lbl.textContent = labelText;
    wrap.appendChild(lbl);
    wrap.appendChild(inputEl);
    return wrap;
  }

  async function fetchProtectConfig() {
    if (!canAccessEditor()) return;
    try {
      const res = await fetch(`${CONTROL_API}/protect-config?t=${Date.now()}`, {
        headers: { 'Accept': 'application/json' },
        credentials: 'same-origin',
        cache: 'no-store'
      });
      if (!res.ok) return;
      const data = await res.json();
      if (data && data.ok && data.protect) {
        protectState = data.protect;
        protectCanEdit = Boolean(data.can_edit);
        protectIsOwner = Boolean(data.is_owner);
        protectLoaded = true;
        renderProtectTab();
      }
    } catch (_) {}
  }

  async function saveProtectConfigToServer() {
    if (!canAccessEditor()) return;
    const btn = document.getElementById('ge-prot-save-btn');
    if (btn) btn.disabled = true;
    try {
      const res = await fetch(`${CONTROL_API}/protect-config`, {
        method: 'POST',
        credentials: 'same-origin',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
          'X-CSRF-TOKEN': getCsrfToken()
        },
        body: JSON.stringify({ protect: protectState })
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        showToast(data.error || 'Gagal menyimpan proteksi.', 'warning');
      } else {
        if (data.protect) protectState = data.protect;
        protectCanEdit = Boolean(data.can_edit);
        protectIsOwner = Boolean(data.is_owner);
        renderProtectTab();
        playChime('notify');
        showToast('Pengaturan Protect tersimpan & langsung aktif!', 'shield');
      }
    } catch (_) {
      showToast('Koneksi gagal saat menyimpan proteksi.', 'warning');
    } finally {
      if (btn) btn.disabled = !protectCanEdit;
    }
  }

  async function saveThemeConfigToServer() {
    if (!canAccessEditor()) return;
    const btn = document.getElementById('ge-theme-save-global');
    if (btn) btn.disabled = true;
    try {
      const payload = { ...cfg };
      delete payload.pinHash;
      delete payload.requirePin;
      const res = await fetch(`${CONTROL_API}/theme-config`, {
        method: 'POST',
        credentials: 'same-origin',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
          'X-CSRF-TOKEN': getCsrfToken()
        },
        body: JSON.stringify({ config: payload })
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        showToast(data.error || 'Gagal menyimpan tema global.', 'warning');
      } else {
        serverCfg = { ...DEFAULTS, ...(data.config || payload) };
        try { localStorage.removeItem(STORAGE_KEY); } catch (_) {}
        playChime('notify');
        showToast('Tema tersimpan & aktif untuk SEMUA user!', 'check');
      }
    } catch (_) {
      showToast('Koneksi gagal saat menyimpan tema.', 'warning');
    } finally {
      if (btn) btn.disabled = false;
    }
  }

  function makeToggleSwitch(checked, disabled, onChange) {
    const lbl = document.createElement('label');
    lbl.className = 'ge-switch';
    const cb = document.createElement('input');
    cb.type = 'checkbox';
    cb.checked = Boolean(checked);
    cb.disabled = Boolean(disabled);
    cb.addEventListener('change', () => onChange(cb.checked));
    const tr = document.createElement('span');
    tr.className = 'ge-switch-track';
    lbl.appendChild(cb);
    lbl.appendChild(tr);
    return lbl;
  }

  function renderProtectTab() {
    const host = document.getElementById('ge-pane-protect');
    if (!host) return;
    host.innerHTML = '';

    if (!protectLoaded) {
      host.innerHTML = '<div class="ge-note">Memuat status proteksi server...</div>';
      return;
    }

    const mods = protectState.modules || {};
    const allKeys = PROTECT_GROUPS.flatMap((g) => g.items.map((it) => it[0]));
    const activeCount = allKeys.filter((k) => Boolean(mods[k])).length;

    // Master Shield Card
    const masterCard = document.createElement('div');
    masterCard.className = 'ge-prot-master' + (protectState.master_enabled ? '' : ' off');
    const mInfo = document.createElement('div');
    mInfo.className = 'ge-prot-info';
    mInfo.innerHTML =
      `<div class="ge-prot-name">${protectState.master_enabled ? 'Astra Protect Shield: AKTIF' : 'Astra Protect Shield: NONAKTIF'}</div>` +
      `<div class="ge-prot-desc">${activeCount} / ${allKeys.length} modul aktif • ${protectCanEdit ? 'Klik toggle lalu Simpan' : 'Mode Baca Saja (Khusus Owner)'}</div>`;
    masterCard.appendChild(mInfo);
    masterCard.appendChild(makeToggleSwitch(protectState.master_enabled, !protectCanEdit, (val) => {
      protectState.master_enabled = val;
      renderProtectTab();
    }));
    host.appendChild(masterCard);

    // Owner IDs & Quick Actions
    const sOwner = document.createElement('div');
    sOwner.className = 'ge-ed-sec';
    sOwner.innerHTML = '<h4>Konfigurasi Owner & Aksi Cepat</h4>';

    const oidInp = document.createElement('input');
    oidInp.type = 'text';
    oidInp.value = (protectState.owner_ids || [1]).join(', ');
    oidInp.placeholder = 'Contoh: 1 atau 1, 2';
    oidInp.disabled = !protectIsOwner;
    oidInp.addEventListener('input', () => {
      const nums = oidInp.value.split(/[\s,;]+/).map((s) => parseInt(s, 10)).filter((n) => n > 0);
      if (nums.length) protectState.owner_ids = Array.from(new Set(nums));
    });
    sOwner.appendChild(fieldEl('Owner User IDs (Bebas Proteksi, pisahkan koma)', oidInp));

    const ownerOnlyRow = document.createElement('div');
    ownerOnlyRow.className = 'ge-prot-row';
    ownerOnlyRow.innerHTML = '<div class="ge-prot-info"><div class="ge-prot-name">Kunci Setting Protect Khusus Owner</div><div class="ge-prot-desc">Sub-admin tetap bisa lihat, tapi tidak bisa mematikan proteksi</div></div>';
    ownerOnlyRow.appendChild(makeToggleSwitch(protectState.protect_owner_only, !protectIsOwner, (val) => {
      protectState.protect_owner_only = val;
    }));
    sOwner.appendChild(ownerOnlyRow);

    if (protectCanEdit) {
      const qRow = document.createElement('div');
      qRow.className = 'ge-btn-row';
      const btnOnAll = document.createElement('button');
      btnOnAll.type = 'button';
      btnOnAll.className = 'ge-btn';
      btnOnAll.textContent = 'ON Semua';
      btnOnAll.addEventListener('click', () => {
        protectState.master_enabled = true;
        allKeys.forEach((k) => { protectState.modules[k] = true; });
        renderProtectTab();
      });

      const btnOffAll = document.createElement('button');
      btnOffAll.type = 'button';
      btnOffAll.className = 'ge-btn ge-btn-danger';
      btnOffAll.textContent = 'OFF Semua';
      btnOffAll.addEventListener('click', () => {
        allKeys.forEach((k) => { protectState.modules[k] = false; });
        renderProtectTab();
      });

      const saveBtn = document.createElement('button');
      saveBtn.type = 'button';
      saveBtn.id = 'ge-prot-save-btn';
      saveBtn.className = 'ge-btn ge-btn-primary';
      saveBtn.innerHTML = ICONS.shield + '<span>Simpan Protect</span>';
      saveBtn.addEventListener('click', saveProtectConfigToServer);

      qRow.appendChild(saveBtn);
      qRow.appendChild(btnOnAll);
      qRow.appendChild(btnOffAll);
      sOwner.appendChild(qRow);
    }
    host.appendChild(sOwner);

    // Individual Toggle Groups
    PROTECT_GROUPS.forEach((grp) => {
      const sec = document.createElement('div');
      sec.className = 'ge-ed-sec';
      const h4 = document.createElement('h4');
      h4.textContent = grp.title;
      sec.appendChild(h4);

      grp.items.forEach(([key, name, desc]) => {
        const row = document.createElement('div');
        row.className = 'ge-prot-row';
        const info = document.createElement('div');
        info.className = 'ge-prot-info';
        const nm = document.createElement('div');
        nm.className = 'ge-prot-name';
        nm.textContent = name;
        const ds = document.createElement('div');
        ds.className = 'ge-prot-desc';
        ds.textContent = desc;
        info.appendChild(nm);
        info.appendChild(ds);
        row.appendChild(info);

        const sw = makeToggleSwitch(Boolean(mods[key]), !protectCanEdit, (val) => {
          protectState.modules[key] = val;
        });
        row.appendChild(sw);
        sec.appendChild(row);
      });
      host.appendChild(sec);
    });

    if (protectCanEdit) {
      const footSave = document.createElement('button');
      footSave.type = 'button';
      footSave.className = 'ge-btn ge-btn-primary';
      footSave.style.justifyContent = 'center';
      footSave.innerHTML = ICONS.shield + '<span>Simpan & Terapkan Perubahan Protect</span>';
      footSave.addEventListener('click', saveProtectConfigToServer);
      host.appendChild(footSave);
    }
  }

  function buildEditor() {
    if (!canAccessEditor()) return;
    if (document.getElementById('ge-editor-toggle')) return;

    const btn = document.createElement('button');
    btn.id = 'ge-editor-toggle';
    btn.type = 'button';
    btn.innerHTML = ICONS.shield + '<span>Astra Studio</span>';
    document.body.appendChild(btn);

    const panel = document.createElement('div');
    panel.id = 'ge-editor-panel';

    const head = document.createElement('div');
    head.className = 'ge-ed-head';
    head.innerHTML = '<strong>Astra-theme Studio v1</strong><button type="button" class="ge-ed-close">Tutup</button>';
    const closeBtn = head.querySelector('.ge-ed-close');
    panel.appendChild(head);

    // 2 Tabs: Theme | Protect
    const tabs = document.createElement('div');
    tabs.className = 'ge-ed-tabs';
    const tabTheme = document.createElement('button');
    tabTheme.type = 'button';
    tabTheme.className = 'ge-ed-tab active';
    tabTheme.innerHTML = ICONS.sliders + '<span>Theme</span>';

    const tabProtect = document.createElement('button');
    tabProtect.type = 'button';
    tabProtect.className = 'ge-ed-tab';
    tabProtect.innerHTML = ICONS.shield + '<span>Protect (22)</span>';

    tabs.appendChild(tabTheme);
    tabs.appendChild(tabProtect);
    panel.appendChild(tabs);

    const paneTheme = document.createElement('div');
    paneTheme.id = 'ge-pane-theme';
    paneTheme.className = 'ge-ed-pane active';

    const paneProtect = document.createElement('div');
    paneProtect.id = 'ge-pane-protect';
    paneProtect.className = 'ge-ed-pane';

    const switchTab = (name) => {
      tabTheme.classList.toggle('active', name === 'theme');
      tabProtect.classList.toggle('active', name === 'protect');
      paneTheme.classList.toggle('active', name === 'theme');
      paneProtect.classList.toggle('active', name === 'protect');
      if (name === 'protect') fetchProtectConfig();
    };
    tabTheme.addEventListener('click', () => switchTab('theme'));
    tabProtect.addEventListener('click', () => switchTab('protect'));

    const inputs = {};
    const syncForm = () => {
      Object.keys(inputs).forEach((k) => {
        const el = inputs[k];
        if (el.type === 'checkbox') el.checked = Boolean(cfg[k]);
        else el.value = cfg[k] ?? '';
      });
    };

    const emitChange = (k, val) => {
      applyConfig({ ...cfg, [k]: val });
      saveLocalOverride(cfg);
    };

    const makeInput = (key, type, attrs) => {
      let el;
      if (type === 'textarea') el = document.createElement('textarea');
      else if (type === 'select') el = document.createElement('select');
      else { el = document.createElement('input'); el.type = type; }
      Object.entries(attrs || {}).forEach(([a, v]) => el.setAttribute(a, v));
      el.addEventListener((type === 'checkbox' || type === 'select') ? 'change' : 'input', () => {
        const val = type === 'checkbox' ? el.checked : (type === 'range' ? Number(el.value) : el.value);
        emitChange(key, val);
      });
      inputs[key] = el;
      return el;
    };

    // Presets
    const sPreset = document.createElement('div');
    sPreset.className = 'ge-ed-sec';
    sPreset.innerHTML = '<h4>Preset Gaya</h4>';
    const pWrap = document.createElement('div');
    pWrap.className = 'ge-presets';
    const pLabels = {
      'cyber-ocean': 'Cyber Ocean',
      'retro-sunset': 'Retro Sunset',
      'deep-minimal': 'Deep Minimal',
      'manga-ink': 'Manga Ink',
      'coral-breeze': 'Coral Breeze'
    };
    Object.keys(PRESETS).forEach((id) => {
      const pb = document.createElement('button');
      pb.type = 'button';
      pb.className = 'ge-btn';
      pb.textContent = pLabels[id] || id;
      pb.addEventListener('click', () => {
        applyConfig({ ...cfg, ...PRESETS[id], preset: id });
        syncForm();
        saveLocalOverride(cfg);
      });
      pWrap.appendChild(pb);
    });
    sPreset.appendChild(pWrap);
    paneTheme.appendChild(sPreset);

    // Colors
    const sColor = document.createElement('div');
    sColor.className = 'ge-ed-sec';
    sColor.innerHTML = '<h4>Warna & Kaca</h4>';
    const gColor = document.createElement('div');
    gColor.className = 'ge-grid-2';
    gColor.appendChild(fieldEl('Aksen Ocean', makeInput('primary', 'color')));
    gColor.appendChild(fieldEl('Aksen Coral', makeInput('secondary', 'color')));
    gColor.appendChild(fieldEl('Warna Kartu Glass', makeInput('surfaceHex', 'color')));
    gColor.appendChild(fieldEl('Garis Tinta', makeInput('inkHex', 'color')));
    gColor.appendChild(fieldEl('Gradien Atas', makeInput('bg1', 'color')));
    gColor.appendChild(fieldEl('Gradien Bawah', makeInput('bg2', 'color')));
    sColor.appendChild(gColor);
    const gSlide = document.createElement('div');
    gSlide.className = 'ge-grid-2';
    gSlide.appendChild(fieldEl('Blur Kaca (px)', makeInput('blur', 'range', { min: 0, max: 32 })));
    gSlide.appendChild(fieldEl('Opasitas Kartu (%)', makeInput('opacity', 'range', { min: 25, max: 95 })));
    gSlide.appendChild(fieldEl('Radius Sudut (px)', makeInput('radius', 'range', { min: 0, max: 24 })));
    gSlide.appendChild(fieldEl('Gelap Overlay BG (%)', makeInput('bgOverlay', 'range', { min: 0, max: 85 })));
    sColor.appendChild(gSlide);
    paneTheme.appendChild(sColor);

    // Brand, Support & Chat
    const sBrand = document.createElement('div');
    sBrand.className = 'ge-ed-sec';
    sBrand.innerHTML = '<h4>Brand, Support & Global Chat</h4>';
    const gBrand = document.createElement('div');
    gBrand.className = 'ge-grid-2';
    gBrand.appendChild(fieldEl('Brand Kiri', makeInput('brandLeft', 'text', { placeholder: 'ASTRA' })));
    gBrand.appendChild(fieldEl('Brand Kanan', makeInput('brandRight', 'text', { placeholder: 'THEME' })));
    sBrand.appendChild(gBrand);
    sBrand.appendChild(fieldEl('Subjudul Login', makeInput('brandSubtitle', 'text')));
    sBrand.appendChild(fieldEl('Banner Pengumuman', makeInput('announcement', 'text', { placeholder: 'Kosongkan jika tidak perlu' })));
    sBrand.appendChild(fieldEl('URL Discord Support', makeInput('supportDiscord', 'text', { placeholder: 'https://discord.gg/...' })));
    sBrand.appendChild(fieldEl('URL WhatsApp Support', makeInput('supportWhatsapp', 'text', { placeholder: 'https://wa.me/...' })));
    sBrand.appendChild(fieldEl('URL Dokumentasi', makeInput('supportDocs', 'text', { placeholder: 'https://docs...' })));
    sBrand.appendChild(fieldEl('Judul Global Chat', makeInput('chatTitle', 'text')));
    sBrand.appendChild(fieldEl('Aturan Global Chat', makeInput('chatRules', 'textarea')));

    const bgSel = makeInput('bgMode', 'select');
    [
      ['anime-svg', 'Anime Ocean Sunset (Animasi Bawaan)'],
      ['custom-url', 'Custom Wallpaper URL / GIF'],
      ['gradient', 'Gradient Ocean Saja']
    ].forEach(([val, text]) => {
      const opt = document.createElement('option');
      opt.value = val;
      opt.textContent = text;
      bgSel.appendChild(opt);
    });
    sBrand.appendChild(fieldEl('Mode Background', bgSel));
    sBrand.appendChild(fieldEl('URL Wallpaper / GIF', makeInput('bgUrl', 'text', { placeholder: 'https://.../ocean.jpg' })));
    paneTheme.appendChild(sBrand);

    // Toggles (Admin-only, no allowUserCustomize)
    const sFeat = document.createElement('div');
    sFeat.className = 'ge-ed-sec';
    sFeat.innerHTML = '<h4>Layout & Fitur</h4>';
    [
      ['cyberCharts', '4 Grafik Cyber Telemetry HUD Live (CPU/RAM/Disk/Net)'],
      ['retroIcons', 'Semua Icon Retro 16-Bit (55 Icon)'],
      ['showQuickActions', 'Quick-Action & Pin Server di Dashboard'],
      ['showQuickSearch', 'Quick Search (Ctrl+K)'],
      ['showPixelAvatar', 'Avatar Pixel Retro di Sidebar'],
      ['chatEnabled', 'Aktifkan Page Global Chat'],
      ['showSidebar', 'Floating Glass Sidebar'],
      ['showTopbar', 'Floating 3-Zone Top Navbar'],
      ['serverGrid', 'Dashboard Kartu 2-Kolom'],
      ['glass', 'Efek Glassmorphism (Blur)'],
      ['manga', 'Aksen Manga Ink & Halftone'],
      ['retro', 'Efek Retro Scanline & LED Bar'],
      ['bubbles', 'Animasi Gelembung Ocean'],
      ['showClock', 'Tampilkan Jam di Navbar'],
      ['showPing', 'Tampilkan Ping di Navbar'],
      ['protectContext', 'Deterrent klik kanan & shortcut (non-admin)']
    ].forEach(([k, label]) => {
      const lbl = document.createElement('label');
      lbl.className = 'ge-check';
      lbl.appendChild(makeInput(k, 'checkbox'));
      lbl.appendChild(document.createTextNode(label));
      sFeat.appendChild(lbl);
    });
    paneTheme.appendChild(sFeat);

    // Custom CSS
    const sCss = document.createElement('div');
    sCss.className = 'ge-ed-sec';
    sCss.innerHTML = '<h4>Custom CSS</h4>';
    sCss.appendChild(fieldEl('CSS tambahan', makeInput('customCss', 'textarea', { placeholder: '/* CSS opsional */' })));
    paneTheme.appendChild(sCss);

    // Live Save Global + Export / Import
    const sAct = document.createElement('div');
    sAct.className = 'ge-ed-sec';
    sAct.innerHTML = '<h4>Simpan & Terapkan Global</h4>';
    const row = document.createElement('div');
    row.className = 'ge-btn-row';

    const saveGlobalBtn = document.createElement('button');
    saveGlobalBtn.type = 'button';
    saveGlobalBtn.id = 'ge-theme-save-global';
    saveGlobalBtn.className = 'ge-btn ge-btn-primary';
    saveGlobalBtn.innerHTML = ICONS.check + '<span>Simpan Global (Live)</span>';
    saveGlobalBtn.addEventListener('click', saveThemeConfigToServer);

    const expBtn = document.createElement('button');
    expBtn.type = 'button';
    expBtn.className = 'ge-btn';
    expBtn.textContent = 'Export JSON';
    expBtn.addEventListener('click', () => {
      const exportObj = { ...cfg };
      delete exportObj.pinHash;
      delete exportObj.requirePin;
      const blob = new Blob([JSON.stringify(exportObj, null, 2)], { type: 'application/json' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'astra-theme-config.json';
      a.click();
      URL.revokeObjectURL(a.href);
    });

    const impInput = document.createElement('input');
    impInput.type = 'file';
    impInput.accept = 'application/json';
    impInput.style.display = 'none';
    impInput.addEventListener('change', async () => {
      const file = impInput.files && impInput.files[0];
      if (!file) return;
      try {
        const parsed = JSON.parse(await file.text());
        delete parsed.pinHash;
        delete parsed.requirePin;
        delete parsed.allowUserCustomize;
        applyConfig({ ...cfg, ...parsed });
        syncForm();
        saveLocalOverride(cfg);
      } catch (_) { alert('File JSON tidak valid.'); }
      impInput.value = '';
    });

    const impBtn = document.createElement('button');
    impBtn.type = 'button';
    impBtn.className = 'ge-btn';
    impBtn.textContent = 'Import JSON';
    impBtn.addEventListener('click', () => impInput.click());

    const resetBtn = document.createElement('button');
    resetBtn.type = 'button';
    resetBtn.className = 'ge-btn';
    resetBtn.textContent = 'Reset';
    resetBtn.addEventListener('click', () => {
      try { localStorage.removeItem(STORAGE_KEY); } catch (_) {}
      applyConfig({ ...DEFAULTS, ...serverCfg });
      syncForm();
    });

    row.appendChild(saveGlobalBtn);
    row.appendChild(expBtn);
    row.appendChild(impBtn);
    row.appendChild(impInput);
    row.appendChild(resetBtn);
    sAct.appendChild(row);
    const note = document.createElement('div');
    note.className = 'ge-note';
    note.textContent = 'Klik "Simpan Global (Live)" untuk langsung menerapkan perubahan tema ke semua user tanpa perlu SSH/CLI.';
    sAct.appendChild(note);
    paneTheme.appendChild(sAct);

    panel.appendChild(paneTheme);
    panel.appendChild(paneProtect);
    document.body.appendChild(panel);

    const togglePanel = async () => {
      if (!canAccessEditor()) return;
      if (panel.classList.contains('open')) { panel.classList.remove('open'); return; }
      if (!(await verifyPinIfNeeded())) return;
      syncForm();
      toggleDrawer('ge-editor-panel');
      fetchProtectConfig();
    };

    btn.addEventListener('click', togglePanel);
    closeBtn.addEventListener('click', () => panel.classList.remove('open'));
    document.addEventListener('keydown', (e) => {
      if (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === 'e' && canAccessEditor()) {
        e.preventDefault();
        togglePanel();
      }
    });
  }

  function setupProtectListeners() {
    document.addEventListener('contextmenu', (e) => {
      if (cfg.protectContext && window.__GE_IS_ADMIN__ !== true) e.preventDefault();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        if (zenMode) setZenMode(false);
        closeCmdPalette();
        ['ge-help-drawer', 'ge-prefs-modal', 'ge-editor-panel'].forEach((id) => {
          const el = document.getElementById(id);
          if (el) el.classList.remove('open');
        });
      }
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k' && cfg.showQuickSearch && detectPageType() !== 'auth') {
        e.preventDefault();
        const ov = document.getElementById('ge-cmd-overlay');
        if (ov && ov.classList.contains('open')) closeCmdPalette();
        else openCmdPalette();
      }
      if (!cfg.protectContext || window.__GE_IS_ADMIN__ === true) return;
      const k = e.key.toLowerCase();
      if (e.key === 'F12' || (e.ctrlKey && e.shiftKey && (k === 'i' || k === 'j' || k === 'c')) || (e.ctrlKey && k === 'u')) {
        e.preventDefault();
      }
    });
  }

  function watchSpaNavigation() {
    let timer = null;
    const schedule = () => {
      if (timer) clearTimeout(timer);
      timer = setTimeout(enhanceDynamicViews, 140);
    };
    const appRoot = document.getElementById('app') || document.body;
    const obs = new MutationObserver(schedule);
    obs.observe(appRoot, { childList: true, subtree: true });

    window.addEventListener('popstate', () => {
      if (window.location.hash === '#ge-chat') setChatOpen(true);
      else if (chatOpen) setChatOpen(false);
      schedule();
    });
    window.addEventListener('hashchange', () => {
      if (window.location.hash === '#ge-chat') setChatOpen(true);
      else if (chatOpen) setChatOpen(false);
    });

    const origPush = history.pushState;
    history.pushState = function () {
      const r = origPush.apply(this, arguments);
      schedule();
      return r;
    };
  }

  async function init() {
    loadLocalData();
    ensureShell();
    buildEditor();
    buildCmdPalette();
    patchChartTheme();
    setupCursorSpotlight();
    setupProtectListeners();

    try {
      const apiRes = await fetch(`${CONTROL_API}/theme-config?t=${Date.now()}`, {
        headers: { 'Accept': 'application/json' },
        credentials: 'same-origin',
        cache: 'no-store'
      });
      if (apiRes.ok) {
        const j = await apiRes.json();
        if (j && j.ok && j.config) serverCfg = { ...DEFAULTS, ...j.config };
      } else {
        const res = await fetch('/themes/astra-theme/config.json?t=' + Date.now(), { cache: 'no-store' });
        if (res.ok) serverCfg = { ...DEFAULTS, ...(await res.json()) };
      }
    } catch (_) {
      try {
        const res = await fetch('/themes/astra-theme/config.json?t=' + Date.now(), { cache: 'no-store' });
        if (res.ok) serverCfg = { ...DEFAULTS, ...(await res.json()) };
      } catch (__) {}
    }

    let localOverride = {};
    if (canAccessEditor()) {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (raw) localOverride = JSON.parse(raw) || {};
      } catch (_) {}
    }

    delete localOverride.pinHash;
    delete localOverride.requirePin;
    applyConfig({ ...serverCfg, ...localOverride });
    watchSpaNavigation();

    if (window.location.hash === '#ge-chat' && cfg.chatEnabled && isLoggedIn()) {
      setChatOpen(true);
    } else if (cfg.chatEnabled && isLoggedIn() && detectPageType() !== 'auth') {
      fetchChat(false);
      restartChatPoller();
    }

    fetchLiveStats();
    setInterval(fetchLiveStats, 25000);
    setInterval(updateTopbarState, 5000);
    measurePing();
    setInterval(measurePing, 30000);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
