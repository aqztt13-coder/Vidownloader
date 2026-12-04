"""Vidownloader lightweight Flask + yt-dlp backend optimized for Android Termux."""

from __future__ import annotations

import ipaddress
import mimetypes
import os
import re
import shutil
import socket
import tempfile
from pathlib import Path
from typing import Any
from urllib.parse import urlparse

import yt_dlp
from flask import Flask, Response, jsonify, request, send_file, send_from_directory
from flask_cors import CORS

BASE_DIR = Path(__file__).resolve().parent
DIST_DIR = BASE_DIR / "dist"

SUPPORTED_PLATFORM_DOMAINS: dict[str, tuple[str, ...]] = {
    "youtube": ("youtube.com", "youtu.be", "music.youtube.com"),
    "tiktok": ("tiktok.com", "vm.tiktok.com", "vt.tiktok.com"),
    "instagram": ("instagram.com", "instagr.am"),
    "facebook": ("facebook.com", "fb.watch", "fb.com"),
    "twitter": ("x.com", "twitter.com", "t.co"),
    "pinterest": ("pinterest.com", "pin.it"),
    "snapchat": ("snapchat.com", "story.snapchat.com"),
    "reddit": ("reddit.com", "redd.it", "v.redd.it"),
    "vimeo": ("vimeo.com", "player.vimeo.com"),
}

NO_WATERMARK_PLATFORMS = {"tiktok", "instagram", "snapchat"}

VIDEO_QUALITY_PRESETS: list[tuple[int, str, str]] = [
    (2160, "4K Ultra HD", "2160p"),
    (1080, "1080p Full HD", "1080p"),
    (720, "720p HD", "720p"),
    (480, "480p SD", "480p"),
    (360, "360p Compact", "360p"),
]

AUDIO_QUALITY_PRESETS: list[tuple[int, str, str]] = [
    (320, "320kbps Studio", "320kbps"),
    (192, "192kbps High", "192kbps"),
    (128, "128kbps Standard", "128kbps"),
]

FORMAT_ID_PATTERN = re.compile(r"^[a-zA-Z0-9._+-]{1,64}$")

app = Flask(__name__, static_folder=None)

allowed_origins_raw = os.environ.get("ALLOWED_ORIGINS", "").strip()
if allowed_origins_raw:
    cors_origins: list[str] | str = [o.strip() for o in allowed_origins_raw.split(",") if o.strip()]
else:
    default_origins = [
        "http://localhost:3000",
        "http://127.0.0.1:3000",
        "http://localhost:8000",
        "http://127.0.0.1:8000",
        "http://localhost:5173",
        "http://127.0.0.1:5173",
    ]
    app_url = os.environ.get("APP_URL", "").strip()
    if app_url.startswith(("http://", "https://")):
        parsed_app_url = urlparse(app_url)
        if parsed_app_url.scheme and parsed_app_url.netloc:
            default_origins.append(f"{parsed_app_url.scheme}://{parsed_app_url.netloc}")
    cors_origins = default_origins

CORS(
    app,
    resources={r"/api/*": {"origins": cors_origins}},
    methods=["GET", "POST", "OPTIONS"],
    allow_headers=["Content-Type"],
)


def normalize_url(raw_url: str) -> str:
    trimmed = raw_url.strip()
    if not trimmed:
        return ""
    if re.match(r"^https?://", trimmed, re.IGNORECASE):
        return trimmed
    if re.match(r"^[a-z0-9.-]+\.[a-z]{2,}(/|$)", trimmed, re.IGNORECASE):
        return f"https://{trimmed}"
    return trimmed


def detect_platform(host: str) -> str | None:
    clean_host = host.lower().removeprefix("www.").removeprefix("m.")
    for platform_id, domains in SUPPORTED_PLATFORM_DOMAINS.items():
        for domain in domains:
            if clean_host == domain or clean_host.endswith(f".{domain}"):
                return platform_id
    return None


def is_public_routable_host(hostname: str) -> bool:
    try:
        ip_obj = ipaddress.ip_address(hostname)
        return not (
            ip_obj.is_private
            or ip_obj.is_loopback
            or ip_obj.is_link_local
            or ip_obj.is_multicast
            or ip_obj.is_reserved
            or ip_obj.is_unspecified
        )
    except ValueError:
        pass

    try:
        addr_infos = socket.getaddrinfo(hostname, None, proto=socket.IPPROTO_TCP)
    except socket.gaierror:
        # Let yt-dlp handle transient DNS failures if host is in our allowlist
        return True

    for info in addr_infos:
        ip_str = info[4][0].split("%")[0]
        try:
            resolved_ip = ipaddress.ip_address(ip_str)
        except ValueError:
            return False
        if (
            resolved_ip.is_private
            or resolved_ip.is_loopback
            or resolved_ip.is_link_local
            or resolved_ip.is_multicast
            or resolved_ip.is_reserved
            or resolved_ip.is_unspecified
        ):
            return False
    return True


def validate_and_parse_url(raw_url: str) -> tuple[str | None, str | None, str | None]:
    trimmed = raw_url.strip()
    if not trimmed:
        return None, None, "يرجى لصق رابط الفيديو أولاً."
    if len(trimmed) > 2048:
        return None, None, "الرابط المدخل طويل جداً وغير صالح."

    normalized = normalize_url(trimmed)
    try:
        parsed = urlparse(normalized)
    except ValueError:
        return None, None, "الرابط المدخل غير صالح. تأكد من نسخ الرابط كاملاً."

    if parsed.scheme not in ("http", "https") or not parsed.netloc or not parsed.hostname:
        return None, None, "يجب أن يبدأ الرابط ببروتوكول https:// أو http://."

    hostname = parsed.hostname.lower()
    if "." not in hostname or hostname.startswith(".") or hostname.endswith("."):
        return None, None, "صيغة اسم النطاق في الرابط غير صحيحة."

    platform = detect_platform(hostname)
    if not platform:
        return (
            None,
            None,
            "هذه المنصة غير مدعومة حالياً. جرّب رابطاً من YouTube أو TikTok أو Instagram أو Facebook أو X أو Pinterest أو Snapchat أو Reddit أو Vimeo.",
        )

    if not is_public_routable_host(hostname):
        return None, None, "غير مسموح بالوصول إلى عناوين الشبكة الداخلية."

    return normalized, platform, None


def format_duration(seconds: int | float | None) -> str:
    if not seconds or seconds <= 0:
        return "00:00"
    total = int(round(seconds))
    hours, rem = divmod(total, 3600)
    minutes, secs = divmod(rem, 60)
    if hours > 0:
        return f"{hours:02d}:{minutes:02d}:{secs:02d}"
    return f"{minutes:02d}:{secs:02d}"


def format_upload_date(upload_date: str | None) -> str:
    if upload_date and len(upload_date) == 8 and upload_date.isdigit():
        return f"{upload_date[0:4]}-{upload_date[4:6]}-{upload_date[6:8]}"
    return "متاح الآن"


def format_size_label(size_bytes: int) -> str:
    if size_bytes <= 0:
        return "حجم تلقائي"
    mb = size_bytes / (1024 * 1024)
    if mb >= 1024:
        return f"{mb / 1024:.2f} GB"
    if mb >= 10:
        return f"{round(mb)} MB"
    return f"{mb:.1f} MB"


def estimate_format_bytes(fmt: dict[str, Any], duration_sec: float) -> int:
    size = fmt.get("filesize") or fmt.get("filesize_approx") or 0
    if isinstance(size, (int, float)) and size > 0:
        return int(size)
    tbr = fmt.get("tbr") or fmt.get("vbr") or 0
    if isinstance(tbr, (int, float)) and tbr > 0 and duration_sec > 0:
        # tbr is in kbps
        return int((tbr * 1000 / 8) * duration_sec)
    return 0


def build_video_formats(
    raw_formats: list[dict[str, Any]],
    duration_sec: float,
    no_watermark: bool,
) -> list[dict[str, Any]]:
    # Pick best audio size estimate to add to video-only streams
    best_audio_bytes = 0
    for fmt in raw_formats:
        vcodec = fmt.get("vcodec") or "none"
        acodec = fmt.get("acodec") or "none"
        if vcodec == "none" and acodec != "none":
            est = estimate_format_bytes(fmt, duration_sec)
            if est > best_audio_bytes:
                best_audio_bytes = est

    available_heights = sorted(
        {
            int(fmt["height"])
            for fmt in raw_formats
            if isinstance(fmt.get("height"), (int, float))
            and int(fmt["height"]) > 0
            and (fmt.get("vcodec") or "none") != "none"
        },
        reverse=True,
    )

    max_height = available_heights[0] if available_heights else 1080
    selected: list[dict[str, Any]] = []

    for target_h, quality_label, resolution_tag in VIDEO_QUALITY_PRESETS:
        if target_h > max_height and not any(h >= target_h for h in available_heights):
            continue

        matching = [
            fmt
            for fmt in raw_formats
            if isinstance(fmt.get("height"), (int, float))
            and (fmt.get("vcodec") or "none") != "none"
            and int(fmt["height"]) <= target_h
        ]
        if not matching:
            continue

        # Prefer highest height <= target_h, then mp4 container, then muxed/largest bitrate
        matching.sort(
            key=lambda f: (
                int(f.get("height") or 0),
                1 if f.get("ext") == "mp4" else 0,
                1 if (f.get("acodec") or "none") != "none" else 0,
                float(f.get("tbr") or 0),
            ),
            reverse=True,
        )
        chosen = matching[0]
        est_bytes = estimate_format_bytes(chosen, duration_sec)
        if est_bytes > 0 and (chosen.get("acodec") or "none") == "none" and best_audio_bytes > 0:
            est_bytes += best_audio_bytes

        selected.append(
            {
                "id": f"v-{target_h}",
                "kind": "video",
                "qualityLabel": quality_label,
                "resolutionTag": resolution_tag,
                "ext": "MP4",
                "sizeLabel": format_size_label(est_bytes),
                "sizeBytes": est_bytes,
                "noWatermark": no_watermark,
                "recommended": target_h in (1080, 720) and len(selected) == 0,
            }
        )

    if not selected:
        # Fallback single best format when extractor does not report heights
        fallback_bytes = 0
        if raw_formats:
            fallback_bytes = estimate_format_bytes(raw_formats[-1], duration_sec)
        selected.append(
            {
                "id": "v-best",
                "kind": "video",
                "qualityLabel": "أفضل جودة متاحة",
                "resolutionTag": "HD",
                "ext": "MP4",
                "sizeLabel": format_size_label(fallback_bytes),
                "sizeBytes": fallback_bytes,
                "noWatermark": no_watermark,
                "recommended": True,
            }
        )
    elif not any(item.get("recommended") for item in selected):
        selected[0]["recommended"] = True

    return selected


def build_audio_formats(duration_sec: float) -> list[dict[str, Any]]:
    audio_options: list[dict[str, Any]] = []
    for idx, (kbps, quality_label, res_tag) in enumerate(AUDIO_QUALITY_PRESETS):
        est_bytes = int((kbps * 1000 / 8) * duration_sec) if duration_sec > 0 else 0
        audio_options.append(
            {
                "id": f"a-{kbps}",
                "kind": "audio",
                "qualityLabel": quality_label,
                "resolutionTag": res_tag,
                "ext": "MP3",
                "sizeLabel": format_size_label(est_bytes),
                "sizeBytes": est_bytes,
                "noWatermark": True,
                "recommended": idx == 0,
            }
        )
    return audio_options


def sanitize_filename(title: str, suffix: str, ext: str) -> str:
    cleaned = re.sub(r'[\\/:*?"<>|؟\x00-\x1f]', "", title).strip()
    cleaned = re.sub(r"\s+", "_", cleaned)[:48] or "vidownloader_media"
    return f"{cleaned}_{suffix}.{ext.lower()}"


@app.post("/api/info")
def get_video_info() -> tuple[Response, int] | Response:
    raw_payload = request.get_json(silent=True)
    payload = raw_payload if isinstance(raw_payload, dict) else {}
    url_value = payload.get("url")
    raw_url = url_value if isinstance(url_value, str) else ""

    normalized_url, platform, error_msg = validate_and_parse_url(raw_url)
    if error_msg or not normalized_url or not platform:
        return jsonify({"detail": error_msg or "الرابط غير صالح."}), 400

    ydl_opts: dict[str, Any] = {
        "quiet": True,
        "no_warnings": True,
        "noplaylist": True,
        "skip_download": True,
        "socket_timeout": 20,
    }

    try:
        with yt_dlp.YoutubeDL(ydl_opts) as ydl:
            info = ydl.extract_info(normalized_url, download=False)
    except yt_dlp.utils.DownloadError:
        return (
            jsonify(
                {
                    "detail": "تعذّر جلب بيانات الفيديو. تأكد من أن الرابط عام وصالح للعرض ثم أعد المحاولة."
                }
            ),
            422,
        )
    except Exception:
        return (
            jsonify({"detail": "حدث خطأ غير متوقع أثناء تحليل الرابط على الخادم."}),
            500,
        )

    if not isinstance(info, dict):
        return jsonify({"detail": "لم يتم العثور على بيانات صالحة لهذا الرابط."}), 422

    # If a playlist slipped through, pick first entry
    if "entries" in info and isinstance(info["entries"], list) and info["entries"]:
        first = info["entries"][0]
        if isinstance(first, dict):
            info = first

    duration_sec = float(info.get("duration") or 0)
    raw_formats_raw = info.get("formats")
    raw_formats = (
        [f for f in raw_formats_raw if isinstance(f, dict)]
        if isinstance(raw_formats_raw, list)
        else []
    )
    no_watermark = platform in NO_WATERMARK_PLATFORMS

    video_formats = build_video_formats(raw_formats, duration_sec, no_watermark)
    audio_formats = build_audio_formats(duration_sec)

    author = (
        info.get("uploader")
        or info.get("channel")
        or info.get("creator")
        or info.get("uploader_id")
        or "صانع محتوى"
    )

    response_body: dict[str, Any] = {
        "id": str(info.get("id") or f"{platform}-media"),
        "sourceUrl": normalized_url,
        "platform": platform,
        "title": str(info.get("title") or "مقطع فيديو"),
        "author": str(author),
        "duration": format_duration(duration_sec),
        "publishedAt": format_upload_date(info.get("upload_date")),
        "thumbnailUrl": info.get("thumbnail") or None,
        "videoFormats": video_formats,
        "audioFormats": audio_formats,
    }
    return jsonify(response_body), 200


@app.get("/api/download")
def download_media() -> tuple[Response, int] | Response:
    raw_url = str(request.args.get("url") or "")
    format_id = str(request.args.get("format_id") or "v-best").strip()

    normalized_url, _, error_msg = validate_and_parse_url(raw_url)
    if error_msg or not normalized_url:
        return jsonify({"detail": error_msg or "الرابط غير صالح."}), 400

    if not FORMAT_ID_PATTERN.match(format_id):
        return jsonify({"detail": "صيغة الجودة المطلوبة غير صالحة."}), 400

    has_ffmpeg = shutil.which("ffmpeg") is not None
    is_audio = format_id.startswith("a-")

    if is_audio and not has_ffmpeg:
        return (
            jsonify(
                {
                    "detail": "تحويل الصوت إلى MP3 يتطلب تثبيت ffmpeg على الجهاز (نفّذ الأمر: pkg install ffmpeg)."
                }
            ),
            422,
        )

    tmp_dir = tempfile.mkdtemp(prefix="vidownloader_")
    tmp_root = Path(tmp_dir).resolve()

    def cleanup_temp() -> None:
        shutil.rmtree(tmp_root, ignore_errors=True)

    try:
        ydl_opts: dict[str, Any] = {
            "quiet": True,
            "no_warnings": True,
            "noplaylist": True,
            "restrictfilenames": True,
            "outtmpl": str(tmp_root / "media.%(ext)s"),
            "socket_timeout": 30,
        }

        if is_audio:
            kbps = format_id.split("-", 1)[1]
            if kbps not in ("320", "192", "128"):
                kbps = "192"
            ydl_opts["format"] = "bestaudio/best"
            ydl_opts["postprocessors"] = [
                {
                    "key": "FFmpegExtractAudio",
                    "preferredcodec": "mp3",
                    "preferredquality": kbps,
                }
            ]
            target_ext = "MP3"
            quality_suffix = f"{kbps}kbps"
        elif format_id.startswith("v-"):
            height_token = format_id.split("-", 1)[1]
            if height_token.isdigit():
                max_h = int(height_token)
                if has_ffmpeg:
                    ydl_opts["format"] = (
                        f"bestvideo[height<={max_h}][ext=mp4]+bestaudio[ext=m4a]/"
                        f"bestvideo[height<={max_h}]+bestaudio/"
                        f"best[height<={max_h}][ext=mp4]/best[height<={max_h}]/best"
                    )
                    ydl_opts["merge_output_format"] = "mp4"
                else:
                    ydl_opts["format"] = (
                        f"best[height<={max_h}][ext=mp4]/best[height<={max_h}]/best"
                    )
                quality_suffix = f"{max_h}p"
            else:
                ydl_opts["format"] = (
                    "bestvideo[ext=mp4]+bestaudio[ext=m4a]/best[ext=mp4]/best"
                    if has_ffmpeg
                    else "best[ext=mp4]/best"
                )
                if has_ffmpeg:
                    ydl_opts["merge_output_format"] = "mp4"
                quality_suffix = "HD"
            target_ext = "MP4"
        else:
            ydl_opts["format"] = format_id
            target_ext = "MP4"
            quality_suffix = format_id

        with yt_dlp.YoutubeDL(ydl_opts) as ydl:
            info = ydl.extract_info(normalized_url, download=True)

        title = str((info or {}).get("title") or "vidownloader_media")

        candidates = [p for p in tmp_root.iterdir() if p.is_file()]
        if not candidates:
            cleanup_temp()
            return jsonify({"detail": "تعذّر العثور على الملف بعد التنزيل."}), 500

        # Prefer .mp3 for audio or .mp4 for video if multiple files exist
        preferred_ext = f".{target_ext.lower()}"
        chosen_file = next(
            (p for p in candidates if p.suffix.lower() == preferred_ext),
            candidates[0],
        ).resolve()

        if not chosen_file.is_relative_to(tmp_root):
            cleanup_temp()
            return jsonify({"detail": "مسار الملف الناتج غير صالح."}), 500

        actual_ext = chosen_file.suffix.lstrip(".").upper() or target_ext
        download_name = sanitize_filename(title, quality_suffix, actual_ext)
        guessed_mime, _ = mimetypes.guess_type(chosen_file.name)
        mimetype = guessed_mime or ("audio/mpeg" if actual_ext == "MP3" else "video/mp4")

        response = send_file(
            chosen_file,
            mimetype=mimetype,
            as_attachment=True,
            download_name=download_name,
            max_age=0,
        )
        response.call_on_close(cleanup_temp)
        return response

    except yt_dlp.utils.DownloadError:
        cleanup_temp()
        return (
            jsonify(
                {"detail": "فشل تنزيل هذه الجودة من المصدر. جرّب دقة أخرى أو أعد المحاولة."}
            ),
            422,
        )
    except Exception:
        cleanup_temp()
        return jsonify({"detail": "حدث خطأ أثناء تجهيز الملف للتنزيل."}), 500


@app.route("/api/<path:_subpath>", methods=["GET", "POST", "PUT", "DELETE", "PATCH"])
def api_not_found(_subpath: str) -> tuple[Response, int]:
    return jsonify({"detail": "نقطة النهاية المطلوبة غير موجودة."}), 404


@app.route("/", defaults={"path": ""})
@app.route("/<path:path>")
def serve_spa(path: str) -> tuple[Response, int] | Response:
    if not DIST_DIR.is_dir():
        return (
            jsonify(
                {
                    "detail": "مجلد الواجهة الأمامية dist/ غير موجود. قم ببناء الواجهة أولاً عبر npm run build."
                }
            ),
            503,
        )

    if path:
        candidate = (DIST_DIR / path).resolve()
        if candidate.is_relative_to(DIST_DIR) and candidate.is_file():
            return send_from_directory(DIST_DIR, path)

    index_file = DIST_DIR / "index.html"
    if not index_file.is_file():
        return jsonify({"detail": "ملف dist/index.html غير موجود."}), 503

    return send_from_directory(DIST_DIR, "index.html")


if __name__ == "__main__":
    port = int(os.environ.get("PORT", "8000"))
    app.run(host="0.0.0.0", port=port, debug=False, threaded=True)
