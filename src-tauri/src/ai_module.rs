//! Smart explanations. Default: built-in offline dictionary (English/Urdu),
//! zero network. Optional: bring-your-own-key — the user places their own
//! key in `ai.config.json` in the app-data folder. No key is embedded in
//! the app, the key is never returned to the frontend, and only an HTTPS
//! endpoint the user configured is ever contacted. Any failure falls back
//! to the offline explanation.

use serde::{Deserialize, Serialize};
use std::path::Path;
use std::time::Duration;

#[derive(Deserialize, Default)]
struct AiConfig {
    api_key: Option<String>,
    /// OpenAI-compatible chat-completions endpoint. HTTPS only.
    endpoint: Option<String>,
    model: Option<String>,
}

#[derive(Serialize)]
pub struct AiStatus {
    pub configured: bool,
}

fn load_config(data_dir: &Path) -> AiConfig {
    let path = data_dir.join("ai.config.json");
    std::fs::read_to_string(path)
        .ok()
        .and_then(|t| serde_json::from_str(&t).ok())
        .unwrap_or_default()
}

pub fn status(data_dir: &Path) -> AiStatus {
    let cfg = load_config(data_dir);
    AiStatus {
        configured: cfg.api_key.map(|k| !k.trim().is_empty()).unwrap_or(false),
    }
}

/// Built-in explanations. Honest, easy words, no scare tactics.
pub fn offline_explain(topic: &str, lang: &str) -> &'static str {
    let ur = lang == "ur";
    match (topic, ur) {
        ("temp_files", false) => "Temporary files are leftovers apps create while working. Deleting old ones is safe; Windows and apps recreate what they need.",
        ("temp_files", true) => "عارضی فائلیں ایپس کے کام کے دوران بنتی ہیں۔ پرانی حذف کرنا محفوظ ہے؛ ونڈوز اور ایپس ضرورت پڑنے پر دوبارہ بنا لیتی ہیں۔",
        ("browser_cache", false) => "Browser cache stores copies of web files so pages load faster. Clearing it frees space; sites may load slightly slower the first time after.",
        ("browser_cache", true) => "براؤزر کیشے ویب فائلوں کی کاپیاں رکھتا ہے تاکہ صفحات تیز کھلیں۔ صاف کرنے سے جگہ خالی ہوتی ہے؛ اس کے بعد سائٹس پہلی بار تھوڑی سست کھل سکتی ہیں۔",
        ("focus_mode", false) => "Focus Mode pauses Windows indexing and update services for a while, then restores them exactly as they were. Nothing is uninstalled or permanently changed.",
        ("focus_mode", true) => "فوکس موڈ ونڈوز انڈیکسنگ اور اپ ڈیٹ سروسز کو کچھ دیر روکتا ہے، پھر انہیں ویسے ہی بحال کر دیتا ہے۔ کچھ بھی مستقل طور پر نہیں بدلا جاتا۔",
        ("ram", false) => "RAM is your PC's short-term memory. High use is often normal — Windows keeps useful things ready. Apex never force-clears RAM, because that makes PCs slower, not faster.",
        ("ram", true) => "رام آپ کے کمپیوٹر کی قلیل مدتی میموری ہے۔ زیادہ استعمال اکثر معمول ہے۔ Apex رام کو زبردستی صاف نہیں کرتا، کیونکہ اس سے کمپیوٹر تیز نہیں، سست ہوتا ہے۔",
        ("ssd_trim", false) => "SSD trim tells your SSD which blocks are truly free, keeping it fast and healthy. Apex runs it quietly during Smart Clean only when your drive really is an SSD.",
        ("ssd_trim", true) => "SSD ٹرم آپ کی SSD کو بتاتا ہے کہ کون سے بلاک واقعی خالی ہیں، جس سے وہ تیز اور صحت مند رہتی ہے۔ Apex یہ صرف تب چلاتا ہے جب ڈرائیو واقعی SSD ہو۔",
        (_, false) => "Apex shows real numbers and explains every action before doing it. If something is unclear, the safe choice is to do nothing — your PC will keep working.",
        (_, true) => "Apex اصل اعداد دکھاتا ہے اور ہر عمل سے پہلے وضاحت کرتا ہے۔ اگر کچھ واضح نہ ہو تو محفوظ انتخاب یہ ہے کہ کچھ نہ کریں — آپ کا کمپیوٹر چلتا رہے گا۔",
    }
}

/// Explain a topic. Uses the user's own key only if they configured one;
/// otherwise (and on any error) returns the offline explanation.
pub fn explain(data_dir: &Path, topic: &str, lang: &str) -> String {
    let cfg = load_config(data_dir);
    let Some(key) = cfg.api_key.filter(|k| !k.trim().is_empty()) else {
        return offline_explain(topic, lang).to_string();
    };
    let endpoint = cfg
        .endpoint
        .unwrap_or_else(|| "https://api.openai.com/v1/chat/completions".into());
    if !endpoint.starts_with("https://") {
        return offline_explain(topic, lang).to_string(); // never send a key over plain HTTP
    }
    let model = cfg.model.unwrap_or_else(|| "gpt-4o-mini".into());
    let prompt = format!(
        "Explain '{topic}' for a Windows user in very easy {} words, 2-3 sentences, honest, no scare tactics.",
        if lang == "ur" { "Urdu (Urdu script)" } else { "English" }
    );
    let body = serde_json::json!({
        "model": model,
        "messages": [{ "role": "user", "content": prompt }],
        "max_tokens": 200
    });
    let result = ureq::post(&endpoint)
        .set("Authorization", &format!("Bearer {key}"))
        .timeout(Duration::from_secs(15))
        .send_json(body);
    match result {
        Ok(resp) => resp
            .into_json::<serde_json::Value>()
            .ok()
            .and_then(|v| {
                v["choices"][0]["message"]["content"]
                    .as_str()
                    .map(|s| s.trim().to_string())
            })
            .filter(|s| !s.is_empty())
            .unwrap_or_else(|| offline_explain(topic, lang).to_string()),
        Err(_) => offline_explain(topic, lang).to_string(),
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn offline_dictionary_covers_topics_both_languages() {
        for topic in ["temp_files", "browser_cache", "focus_mode", "ram", "ssd_trim", "other"] {
            assert!(!offline_explain(topic, "en").is_empty());
            assert!(!offline_explain(topic, "ur").is_empty());
        }
    }
}
