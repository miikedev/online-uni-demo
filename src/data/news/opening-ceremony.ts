import type { NewsCategory } from "./types";

export const openingCeremony: NewsCategory = {
  slug: "opening-ceremony",
  label: "Opening Ceremony",
  countLabel: "articles",
  relatedLabel: "More from Opening Ceremony",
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
      detailUrl: "/news/opening-ceremony/crph-congratulatory-letter",
      body: [
        {
          type: "figure",
          src: "https://mnou.s3.amazonaws.com/news/images/Artboard_1.png",
          caption: "Congratulatory letter graphic released alongside MNOU's opening ceremony coverage.",
          alt: "Congratulatory letter graphic for MNOU's opening ceremony",
        },
        {
          type: "paragraph",
          text: "The Committee Representing the Pyidaungsu Hluttaw sent a formal letter of congratulations to Myanmar Nway-Oo University (MNOU) to mark the opening ceremony of its Interim Education Program. The letter was shared with the university community as part of the wider correspondence received on the occasion of the university's founding.",
        },
        {
          type: "letter",
          paragraphs: [
            "On behalf of the Committee Representing the Pyidaungsu Hluttaw, we extend our warmest congratulations to Myanmar Nway-Oo University on the occasion of the opening of its Interim Education Program.",
            "The establishment of this university reflects a shared commitment to the educational rights of students who have been unable to continue their studies. We recognize the dedication of the faculty, staff, and volunteers who have worked to make this program possible, and we extend our appreciation to the students who continue to pursue their education under difficult circumstances.",
            "We wish Myanmar Nway-Oo University every success in its mission, and we look forward to the contribution this institution will make toward rebuilding access to education for the people of Myanmar.",
          ],
          my: "ပြည်ထောင်စုလွှတ်တော်ကိုယ်စားပြုကော်မတီအနေဖြင့် မြန်မာ့နွေဦးတက္ကသိုလ် (MNOU) ၏ ယာယီပညာရေးအစီအစဉ် ဖွင့်ပွဲအခမ်းအနားအတွက် လှိုက်လှဲစွာ ဂုဏ်ပြုအပ်ပါသည်။ ပညာသင်ခွင့်ဆုံးရှုံးနေသော ကျောင်းသား၊ ကျောင်းသူများအတွက် ဤတက္ကသိုလ်ကို တည်ထောင်ခဲ့ခြင်းသည် ပညာရေးအခွင့်အရေးအား တန်ဖိုးထားမှုကို ထင်ဟပ်စေပါသည်။",
        },
        {
          type: "paragraph",
          text: "MNOU's Interim Education Program was launched to serve students who lost access to their studies, offering continued academic support and pathways toward degree completion. The university has continued to publish official correspondence, announcements, and news related to its opening and ongoing activities on this News & Events page.",
        },
        {
          type: "signature",
          text: "Committee Representing the Pyidaungsu Hluttaw",
        },
      ],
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
      detailUrl: "/news/opening-ceremony/mnou-opening-announcement",
      body: [
        {
          type: "paragraph",
          text: "The Ministry of Education issued Announcement No. 15/2022, dated October 7, 2022, declaring the opening of Myanmar Nway-Oo University (MNOU) as an education program for students in the higher-education sector.",
        },
        {
          type: "paragraph",
          text: "The announcement formalizes the university's establishment as an interim education program serving students who have been unable to continue their studies, and sets out the university's role in providing continued academic opportunities and pathways toward degree completion.",
        },
        {
          type: "paragraph",
          text: "Myanmar Nway-Oo University operates as a public comprehensive online university. Further official correspondence, announcements, and news related to its opening and ongoing activities continue to be published on this News & Events page.",
        },
      ],
    },
  ],
};