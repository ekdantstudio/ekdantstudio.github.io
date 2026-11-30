# Google Play Store Listing & Console Preparation Guide

**Application:** Fruitopia Quest  
**Developer:** Ekdant Studio  
**Official Website:** [https://ekdantstudio.github.io/index.html](https://ekdantstudio.github.io/index.html)  
**Privacy Policy URL (host on GitHub Pages):** `https://ekdantstudio.github.io/privacy-policy.html` (or link to `docs/PRIVACY_POLICY.md`)  

---

## 1. Store Metadata

### App Title (Max 30 characters)
`Fruitopia Quest: Cozy Puzzle` *(29 chars)*  
*Alternative:* `Fruitopia Quest` *(15 chars)*

### Short Description (Max 80 characters)
`Collect juicy fruits across millions of cozy puzzle levels & daily challenges!` *(78 chars)*  
*Alternative:* `Solve millions of cozy grid puzzles, collect fruits, and beat daily challenges!` *(79 chars)*

### Full Description (Max 4000 characters)
```text
Welcome to Fruitopia Quest, the cozy grid puzzle adventure built for endless brain-teasing fun!

Guide your adorable fluffy companion across vibrant puzzle boards, chart the perfect path, collect juicy fruits, and clear satisfying tile mazes. With millions of procedurally crafted levels and fresh daily challenges, you'll never run out of puzzles to explore!

🍓 GAMEPLAY FEATURES:
• Millions of Puzzle Levels: Experience an endless journey of handcrafted and algorithmic grid puzzles ranging from relaxing paths to cunning brain teasers.
• Daily Challenges & Rewards: Wake up to a brand-new daily puzzle every day! Keep your streak alive and claim daily login rewards.
• Cute Character Skins: Unlock and equip adorable companion skins and cosmetics as you progress.
• Achievements & Tasks: Complete bite-sized quests and milestone achievements to earn extra coins, gems, and bragging rights.
• Cozy & Relaxing Experience: No stressful timers! Use undos, hints, and boosters to take each turn at your own pace with soothing audio and tactile feedback.
• Play Offline Anytime: Seamlessly enjoy your puzzle adventure on the go, whether on your daily commute or relaxing at home—zero Wi-Fi required.
• Family-Friendly & Wholesome: Delightful character animations, crisp visuals, and accessible controls suitable for players of all ages.

HOW TO PLAY:
1. Use the on-screen controls or swipe to move your fluffy buddy across the grid.
2. Step across tiles to collect every strawberry and juicy item.
3. Use teleporters, steer clear of hazards, and plan your path to clear the board.
4. Complete your goal to advance to the next level or crack the Daily Challenge!

Download Fruitopia Quest today and embark on your cozy, infinite puzzle journey!

---
Developer: Ekdant Studio
Official Website: https://ekdantstudio.github.io/index.html
Support & Inquiries: ekdant.studio@gmail.com
```

---

## 2. Play Console Category & Tags
* **Application Type:** Game
* **Category:** Puzzle / Casual
* **Tags (up to 5):**
  * Puzzle
  * Brain Teaser
  * Casual
  * Offline
  * Single Player

---

## 3. Data Safety Section (Play Console Questionnaire)

When completing the **App Content > Data Safety** questionnaire in Google Play Console:

| Question | Recommended Answer | Note |
|---|---|---|
| **Does your app collect or share any user data?** | **No** (no live AdMob/analytics SDK active yet) | Local save files (`user://`) are NOT considered "data collection" by Google because data never leaves the user's device. Remote config fetches (`payload.ekdant-studio.workers.dev`) and connectivity checks (`connectivitycheck.gstatic.com/generate_204`) are non-personalized. Update to **Yes** if live AdMob/analytics SDKs are enabled later. |
| **Is all user data encrypted in transit?** | **Yes** | Standard HTTPS used for remote config/catalog fetches. |
| **Do you provide a way for users to request data deletion?** | **Yes / Not Applicable** | No server account is created; uninstalling the app deletes all local data immediately. |
| **Data types collected (only if live AdMob is enabled later):** | Device or other IDs (Advertising ID), Diagnostics (Crash logs). | Handled directly by Google Mobile Ads SDK when `enable_admob_stub` is disabled. |

---

## 4. Content Rating (IARC Questionnaire)
* **Violence:** No
* **Sexuality / Mature content:** No
* **Language:** No profanity
* **Controlled substances:** No
* **User interaction / Shares location:** No
* **Digital purchases:** No (while `enable_iap_stub` is enabled; switch to **Yes** if live Google Play Billing SKUs are enabled)
* **Resulting Rating:** Typically **PEGI 3**, **ESRB Everyone**, or **USK 0**

---

## 5. Contact Details (Store Listing)
* **Email:** `ekdant.studio@gmail.com`
* **Phone:** (Optional for personal accounts in select regions; use business contact if required)
* **Website:** `https://ekdantstudio.github.io/index.html`
* **Privacy Policy URL:** Host `PRIVACY_POLICY.md` or an HTML equivalent under your GitHub Pages domain (`https://ekdantstudio.github.io/privacy-policy.html`).
