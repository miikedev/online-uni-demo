import type { NewsCategory } from "./types";

export const openingCeremony: NewsCategory = {
  slug: "opening-ceremony",
  label: "Opening Ceremony",
  countLabel: "articles",
  articles: [
    {
      id: "crph-congratulatory-letter",
      title: {
        en: "Congratulatory letter from the Committee Representing the Pyidaungsu Hluttaw for MNOU's opening ceremony",
        my: "မြန်မာ့နွေဦးတက္ကသိုလ် - Myanmar Nway-Oo University (MNOU) ဖွင့်ပွဲအခမ်းအနားသို့ ပေးပို့သည့်ပြည်ထောင်စုလွှတ်တော်ကိုယ်စားပြုကော်မတီ၏ ဝမ်းမြောက်ကြောင်း သဝဏ်လွှာ",
      },
      date: "",
      tag: "Opening Ceremony",
      excerpt:
        "A message of congratulations sent to MNOU's opening ceremony by the committee representing the Pyidaungsu Hluttaw.",
      thumbnail: "https://mnou.s3.amazonaws.com/news/images/Artboard_1.png",
      detailUrl: "/news-and-events/opening-ceremony/crph-congratulatory-letter",
    },
    {
      id: "mnou-opening-announcement",
      title: {
        en: "Announcement declaring the opening of MNOU as an education program for higher-education students",
        my: "အဆင့်မြင့်ပညာကဏ္ဍမှ ကျောင်းသား၊ ကျောင်းသူများအတွက် ပညာရေးအစီအစဉ်တစ်ခုဖြစ်သော မြန်မာ့နွေဦးတက္ကသိုလ်၊ Myanmar Nway-Oo University (MNOU) ဖွင့်လှစ်ကြောင်း ထုတ်ပြန်ကြေညာချက်",
      },
      date: "Oct 7, 2022",
      tag: "Opening Ceremony",
      excerpt:
        "Announcement No. 15/2022 from the Ministry of Education, dated October 7, 2022, declaring the establishment of MNOU as an education program for students in higher education.",
      thumbnail: "https://mnou.s3.amazonaws.com/news/images/Artboard_1.png",
      detailUrl: "/news-and-events/opening-ceremony/mnou-opening-announcement",
    },
  ],
};
