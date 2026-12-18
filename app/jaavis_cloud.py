import os
import json
import time
import requests

GEMINI_API_KEY = os.environ.get("GEMINI_API_KEY")
GROQ_API_KEY = os.environ.get("GROQ_API_KEY")
SUPABASE_URL = os.environ.get("SUPABASE_URL")
SUPABASE_KEY = os.environ.get("SUPABASE_KEY")
TELEGRAM_BOT_TOKEN = os.environ.get("TELEGRAM_BOT_TOKEN")
TELEGRAM_CHAT_ID = os.environ.get("TELEGRAM_CHAT_ID")
COMMANDER_PIN = os.environ.get("COMMANDER_PIN", "2040")

def call_ai(prompt: str) -> str:
    if GEMINI_API_KEY:
        try:
            url = "https://" + "generativelanguage.googleapis." + "com/v1beta/models/gemini-2.5-flash:generateContent?key=" + GEMINI_API_KEY
            payload = {
                "contents": [{"parts": [{"text": prompt}]}],
                "generationConfig": {"maxOutputTokens": 2000, "temperature": 0.4, "responseMimeType": "application/json"}
            }
            res = requests.post(url, json=payload, timeout=90)
            if res.status_code == 200:
                return res.json()["candidates"][0]["content"]["parts"][0]["text"]
        except Exception as e:
            print("Gemini fallback:", e)

    if GROQ_API_KEY:
        url = "https://" + "api.groq." + "com/openai/v1/chat/completions"
        headers = {"Authorization": f"Bearer {GROQ_API_KEY}", "Content-Type": "application/json"}
        payload = {
            "model": "llama-3.3-70b-versatile",
            "messages": [{"role": "user", "content": prompt}],
            "response_format": {"type": "json_object"}
        }
        res = requests.post(url, headers=headers, json=payload, timeout=90)
        if res.status_code == 200:
            return res.json()["choices"][0]["message"]["content"]

    raise Exception("AI connection failed")

def run_autonomous_cycle():
    prompt = """
    Act as Chief Infrastructure Officer for AFGIGlobal (Munich Hub).
    Generate ONE high-priority infrastructure development briefing for Afghanistan (Railway, Energy, Water, Transport, Urban, or Digital).
    Return ONLY valid JSON with all 8 global languages:
    {
      "topic": "Official English Title",
      "sector": "One of: Railway, Energy, Water, Transport, Urban, Digital",
      "en": "2-sentence engineering summary in English",
      "fa": "خلاصه مهندسی به فارسی دری (۲ جمله)",
      "ps": "په پښتو ژبه انجینري لنډیز (۲ جملې)",
      "de": "Projektzusammenfassung auf Deutsch (2 Sätze)",
      "fr": "Résumé technique en français (2 phrases)",
      "ar": "ملخص هندسي باللغة العربية (جملتان)",
      "zh": "中文工程摘要（两句话）",
      "ru": "Инженерное резюме на русском языке (2 предложения)"
    }
    """
    raw = call_ai(prompt).replace("```json", "").replace("```", "").strip()
    data = json.loads(raw)

    record = {
        "topic": data.get("topic"),
        "sector": data.get("sector", "Railway"),
        "summary_en": data.get("en"),
        "summary_fa": data.get("fa"),
        "summary_ps": data.get("ps"),
        "summary_de": data.get("de"),
        "summary_fr": data.get("fr"),
        "summary_ar": data.get("ar"),
        "summary_zh": data.get("zh"),
        "summary_ru": data.get("ru"),
    }

    base_url = "https://" + "api.telegram." + "org/bot" + TELEGRAM_BOT_TOKEN
    msg = (
        f"🛰️ **گزارش خودکار ۸ زبانه JAAVIS | تایید سرپرست**\n\n"
        f"📌 **طرح:** {record['topic']} ({record['sector']})\n"
        f"🇬🇧 EN: {record['summary_en']}\n"
        f"🇦🇫 دری: {record['summary_fa']}\n"
        f"🇦🇫 پښتو: {record['summary_ps']}\n"
        f"🇩🇪 DE: {record['summary_de']}\n"
        f"🇫🇷 FR: {record['summary_fr']}\n"
        f"🇸🇦 AR: {record['summary_ar']}\n"
        f"🇨🇳 ZH: {record['summary_zh']}\n"
        f"🇷🇺 RU: {record['summary_ru']}\n\n"
        f"🔐 برای انتشار روی سایت بفرستید: `/approve {COMMANDER_PIN}`\n"
        f"❌ برای رد کردن بفرستید: `/reject`"
    )
    requests.post(f"{base_url}/sendMessage", json={"chat_id": TELEGRAM_CHAT_ID, "text": msg, "parse_mode": "Markdown"})

    last_id = 0
    init = requests.get(f"{base_url}/getUpdates").json()
    if init.get("result"):
        last_id = init["result"][-1]["update_id"]

    for _ in range(180):
        time.sleep(3)
        updates = requests.get(f"{base_url}/getUpdates", params={"offset": last_id + 1}).json()
        for item in updates.get("result", []):
            last_id = item["update_id"]
            txt = item.get("message", {}).get("text", "").strip()
            sender = str(item.get("message", {}).get("chat", {}).get("id", ""))
            if sender == str(TELEGRAM_CHAT_ID):
                if txt == f"/approve {COMMANDER_PIN}":
                    endpoint = f"{SUPABASE_URL.rstrip('/')}/rest/v1/afgi_intelligence"
                    headers = {"apikey": SUPABASE_KEY, "Authorization": f"Bearer {SUPABASE_KEY}", "Content-Type": "application/json"}
                    requests.post(endpoint, headers=headers, json=record)
                    requests.post(f"{base_url}/sendMessage", json={"chat_id": TELEGRAM_CHAT_ID, "text": "✅ با امضای سرپرست به ۸ زبان در سایت AFGIGlobal.org منتشر شد!"})
                    return
                elif txt.lower() == "/reject":
                    requests.post(f"{base_url}/sendMessage", json={"chat_id": TELEGRAM_CHAT_ID, "text": "🚫 لغو شد."})
                    return

if __name__ == "__main__":
    run_autonomous_cycle()
