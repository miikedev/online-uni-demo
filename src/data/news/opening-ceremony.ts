import type { NewsCategory } from "./types";

/**
 * Deterministic inline-SVG placeholders in place of the dead
 * https://mnou.s3.amazonaws.com/news/images/Artboard_1.png reference URL.
 * Each is the reference prototype's own onerror fallback graphic, used
 * directly as the <img> src so the OC cards/figures never render broken.
 */
const LETTER_ART = 'data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%220%200%20400%20300%22%3E%20%3Cdefs%3E%20%20%20%3ClinearGradient%20id%3D%22g1%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%20%20%20%20%20%3Cstop%20offset%3D%220%25%22%20stop-color%3D%22%230E5C8C%22/%3E%20%20%20%20%20%3Cstop%20offset%3D%22100%25%22%20stop-color%3D%22%23053553%22/%3E%20%20%20%3C/linearGradient%3E%20%3C/defs%3E%20%3Crect%20width%3D%22400%22%20height%3D%22300%22%20fill%3D%22url%28%23g1%29%22/%3E%20%3Ccircle%20cx%3D%2270%22%20cy%3D%22240%22%20r%3D%2290%22%20fill%3D%22%23ffffff%22%20opacity%3D%220.05%22/%3E%20%3Ccircle%20cx%3D%22360%22%20cy%3D%2240%22%20r%3D%2260%22%20fill%3D%22%23ffffff%22%20opacity%3D%220.06%22/%3E%20%3Cg%20transform%3D%22translate%28200%2C150%29%22%3E%20%20%20%3Crect%20x%3D%22-84%22%20y%3D%22-58%22%20width%3D%22168%22%20height%3D%22116%22%20rx%3D%2210%22%20fill%3D%22%23EAF2F7%22/%3E%20%20%20%3Cpath%20d%3D%22M-84%20-48%20L0%2020%20L84%20-48%22%20fill%3D%22none%22%20stroke%3D%22%2307466E%22%20stroke-width%3D%227%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22/%3E%20%20%20%3Crect%20x%3D%22-84%22%20y%3D%22-58%22%20width%3D%22168%22%20height%3D%22116%22%20rx%3D%2210%22%20fill%3D%22none%22%20stroke%3D%22%2307466E%22%20stroke-width%3D%227%22/%3E%20%20%20%3Ccircle%20cx%3D%2260%22%20cy%3D%22-42%22%20r%3D%2222%22%20fill%3D%22%230E5C8C%22/%3E%20%20%20%3Cpath%20d%3D%22M50%20-42%20l7%207%2014%20-14%22%20fill%3D%22none%22%20stroke%3D%22%23ffffff%22%20stroke-width%3D%224%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22/%3E%20%3C/g%3E%20%3C/svg%3E';
const DOC_ART = 'data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%220%200%20400%20300%22%3E%20%3Cdefs%3E%20%20%20%3ClinearGradient%20id%3D%22g2%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%20%20%20%20%20%3Cstop%20offset%3D%220%25%22%20stop-color%3D%22%2307466E%22/%3E%20%20%20%20%20%3Cstop%20offset%3D%22100%25%22%20stop-color%3D%22%23032538%22/%3E%20%20%20%3C/linearGradient%3E%20%3C/defs%3E%20%3Crect%20width%3D%22400%22%20height%3D%22300%22%20fill%3D%22url%28%23g2%29%22/%3E%20%3Ccircle%20cx%3D%22340%22%20cy%3D%22250%22%20r%3D%2290%22%20fill%3D%22%23ffffff%22%20opacity%3D%220.05%22/%3E%20%3Ccircle%20cx%3D%2240%22%20cy%3D%2250%22%20r%3D%2255%22%20fill%3D%22%23ffffff%22%20opacity%3D%220.06%22/%3E%20%3Cg%20transform%3D%22translate%28190%2C150%29%22%3E%20%20%20%3Crect%20x%3D%22-90%22%20y%3D%22-68%22%20width%3D%22132%22%20height%3D%22136%22%20rx%3D%228%22%20fill%3D%22%23EAF2F7%22/%3E%20%20%20%3Cline%20x1%3D%22-70%22%20y1%3D%22-42%22%20x2%3D%2210%22%20y2%3D%22-42%22%20stroke%3D%22%2307466E%22%20stroke-width%3D%226%22%20stroke-linecap%3D%22round%22/%3E%20%20%20%3Cline%20x1%3D%22-70%22%20y1%3D%22-14%22%20x2%3D%2210%22%20y2%3D%22-14%22%20stroke%3D%22%2307466E%22%20stroke-width%3D%226%22%20stroke-linecap%3D%22round%22/%3E%20%20%20%3Cline%20x1%3D%22-70%22%20y1%3D%2214%22%20x2%3D%22-20%22%20y2%3D%2214%22%20stroke%3D%22%2307466E%22%20stroke-width%3D%226%22%20stroke-linecap%3D%22round%22/%3E%20%20%20%3Cg%20transform%3D%22translate%2858%2C4%29%22%3E%20%20%20%20%20%3Ccircle%20r%3D%2246%22%20fill%3D%22%230E5C8C%22/%3E%20%20%20%20%20%3Cpath%20d%3D%22M-18%206%20a18%2018%200%201%201%2026%2016%20L2%2034%20z%22%20fill%3D%22none%22%20stroke%3D%22%23ffffff%22%20stroke-width%3D%225%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22/%3E%20%20%20%20%20%3Ccircle%20cx%3D%22-2%22%20cy%3D%22-4%22%20r%3D%223.5%22%20fill%3D%22%23ffffff%22/%3E%20%20%20%3C/g%3E%20%3C/g%3E%20%3C/svg%3E';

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
      thumbnail: LETTER_ART,
      detailUrl: "/news/opening-ceremony/crph-congratulatory-letter",
      body: [
        {
          type: "figure",
          src: LETTER_ART,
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
      thumbnail: DOC_ART,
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

/** Reused by API-backed news posts when the CMS has no cover image. */
export const NEWS_LETTER_FALLBACK_IMAGE = LETTER_ART;
export const NEWS_DOCUMENT_FALLBACK_IMAGE = DOC_ART;
