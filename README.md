# English Master AI

မြန်မာဘာသာဖြင့် English လေ့လာနိုင်ရန် responsive starter website။

## ပါဝင်သည့်အရာများ
- English Library နမူနာကတ်များ
- မြန်မာလို Grammar ရှင်းပြချက်နမူနာများ
- Vocabulary quiz နမူနာ
- Browser text-to-speech ဖြင့် Speaking practice
- Gemini AI chat အတွက် server-side API endpoint
- ဖုန်းနှင့် ကွန်ပျူတာအတွက် responsive layout

## ကိုယ့်ကွန်ပျူတာမှာ စမ်းရန်
1. Node.js 18 သို့မဟုတ် ပိုသစ်သော version တပ်ဆင်ပါ။
2. ဒီ folder ထဲမှာ terminal ဖွင့်ပါ။
3. `GEMINI_API_KEY` environment variable ထည့်ပါ။
   - macOS/Linux: `export GEMINI_API_KEY="YOUR_KEY"`
   - Windows PowerShell: `$env:GEMINI_API_KEY="YOUR_KEY"`
4. `npm start` ကို run ပါ။
5. Browser မှာ `http://localhost:3000` ကို ဖွင့်ပါ။

Gemini API key ကို browser code ထဲ မထည့်ပါနှင့်။ Server environment variable အဖြစ်သာ ထည့်ပါ။

## Public link အဖြစ် တင်ရန်
ဒီ project ကို Node.js app ကို support လုပ်တဲ့ hosting service (ဥပမာ Render) သို့ Git repository ကနေ deploy လုပ်ပါ။ Environment Variables ထဲမှာ `GEMINI_API_KEY` ထည့်ပြီး deploy လုပ်ပါ။ Hosting provider က public URL တစ်ခု ပေးပါလိမ့်မယ်။

## မှတ်ချက်
ဒီ package က စတင်အသုံးပြုနိုင်တဲ့ starter website ဖြစ်ပါတယ်။ စာအုပ် Library ထဲက ကတ်တွေက နမူနာများသာဖြစ်ပြီး PDF စာအုပ်များ၊ user accounts၊ progress saving၊ voice conversation နှင့် production-grade rate limiting တို့ကို နောက်ထပ်တည်ဆောက်ရန် လိုအပ်ပါသေးသည်။ Gemini API အသုံးပြုမှုအတွက် Google AI Studio မှ API key နှင့် သက်ဆိုင်ရာ usage/billing စည်းမျဉ်းများ လိုအပ်နိုင်သည်။
