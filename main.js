"use strict";

// Add direct video links to the matching videos array.
// Example: { title: "Episode 01", src: "https://example.com/episode-01.mp4", duration: "03:20" }
// The duration is optional.
const collections = [
  { id: "tv", tone: "#ffa36c", wash: "#87472d", label: "MOF TV", videos: [
    {"title": "MOF Tv 2024 (Latest)", "src": "https://pub-44ff7600153049fd909226ce2b52913c.r2.dev/MOF_TV_2024_dr4dtm.mp4", "duration": "14:22"},
    {"title": "MOF Tv 01", "src": "https://pub-44ff7600153049fd909226ce2b52913c.r2.dev/MOF_Tv_1_-_MARS_2020.mp4", "duration": "9:19"},
    {"title": "MOF Tv 02", "src": "https://pub-44ff7600153049fd909226ce2b52913c.r2.dev/MOF_Tv_2_-_APRIL_2020.mp4", "duration": "7:00"},
    {"title": "MOF Tv 03", "src": "https://pub-44ff7600153049fd909226ce2b52913c.r2.dev/MOF-Tv-3-MAI-2020-compressed_le8e5t.mp4", "duration": "16:15"},
    {"title": "MOF Tv 04", "src": "https://pub-44ff7600153049fd909226ce2b52913c.r2.dev/MOF_Tv_THE_BIG_SHOW_-_compressed.mp4", "duration": "22:38"},
    {"title": "MOF Tv 05", "src": "https://pub-44ff7600153049fd909226ce2b52913c.r2.dev/MOF-TV-5-DEC-2021-compressed_vdupi0.mp4", "duration": "20:02"},
    {"title": "OLD Tv 2017", "src": "https://pub-44ff7600153049fd909226ce2b52913c.r2.dev/OLD_MOF_Tv_-_2018_ab4yvy.mp4", "duration": "9:13"},
    {"title": "OLD Tv 2018", "src": "https://pub-44ff7600153049fd909226ce2b52913c.r2.dev/OLD_MOF_Tv_-_2019_m9nywa.mp4", "duration": "10:33"}
  ] },
  { id: "reports", tone: "#d2acff", wash: "#513477", label: "MOF REPORTS", videos: [
    {"title": "MOF REPORTS - Ep 01", "src": "https://pub-44ff7600153049fd909226ce2b52913c.r2.dev/MOF_REPORTS_-_EP01.mp4", "duration": "5:10"},
    {"title": "MOF REPORTS - Ep 02", "src": "https://pub-44ff7600153049fd909226ce2b52913c.r2.dev/MOF_REPORTS_-_EP02.mp4", "duration": "5:23"},
    {"title": "MOF REPORTS - Ep 03", "src": "https://pub-44ff7600153049fd909226ce2b52913c.r2.dev/MOF_REPORTS_-_EP03.mp4", "duration": "7:30"},
    {"title": "MOF REPORTS - Ep 04", "src": "https://pub-44ff7600153049fd909226ce2b52913c.r2.dev/MOF_REPORTS_-_EP04.mp4", "duration": "6:17"},
    {"title": "MOF REPORTS - Ep 05", "src": "https://pub-44ff7600153049fd909226ce2b52913c.r2.dev/MOF_REPORTS_-_EP05.mp4", "duration": "6:40"},
    {"title": "MOF REPORTS - Ep 06 END", "src": "https://pub-44ff7600153049fd909226ce2b52913c.r2.dev/MOF_REPORTS_-_EP06_END.mp4", "duration": "6:08"}
  ] },
  { id: "tapes", tone: "#81d9f2", wash: "#285a68", label: "MOF TAPES", videos: [
    {"title": "MOF TAPES - 01", "src": "https://pub-44ff7600153049fd909226ce2b52913c.r2.dev/MOF_TAPES_01.mp4", "duration": "10:58"},
    {"title": "MOF TAPES - 02", "src": "https://pub-44ff7600153049fd909226ce2b52913c.r2.dev/MOF_TAPES_02.mp4", "duration": "12:57"},
    {"title": "MOF TAPES - 03", "src": "https://pub-44ff7600153049fd909226ce2b52913c.r2.dev/MOF_TAPES_03.mp4", "duration": "9:27"}
  ] },
  { id: "dub", tone: "#ffa0cb", wash: "#793650", label: "MOF DUB", videos: [
    {"title": "DUB 2019 - SNK", "src": "https://pub-44ff7600153049fd909226ce2b52913c.r2.dev/DUB_2019_-_SNK_pzskep.mp4", "duration": "6:50"},
    {"title": "DUB 2020 - CLASS", "src": "https://pub-44ff7600153049fd909226ce2b52913c.r2.dev/DUB_2020_-_CLASS_ph01pg.mp4", "duration": "16:02"},
    {"title": "DUB 2021 - TEAM 1", "src": "https://pub-44ff7600153049fd909226ce2b52913c.r2.dev/DUB_2021_-_TEAM_1.mp4", "duration": "10:45"},
    {"title": "DUB 2021 - TEAM 2", "src": "https://pub-44ff7600153049fd909226ce2b52913c.r2.dev/MOF_DUB_DREAM_TEAM_FINAL.mp4", "duration": "9:18"},
    {"title": "DUB 2021 - TEAM 3", "src": "https://pub-44ff7600153049fd909226ce2b52913c.r2.dev/DUB_2021_-_TEAM_3.mp4", "duration": "7:17"},
    {"title": "DUB 2021 - TEAM 4", "src": "https://pub-44ff7600153049fd909226ce2b52913c.r2.dev/DUB_2021_-_TEAM_4.mp4", "duration": "4:56"},
    {"title": "DUB 2022 - PRIME 1", "src": "https://pub-44ff7600153049fd909226ce2b52913c.r2.dev/DUB_2022_-_PRIME_1_qkntvf.mp4", "duration": "16:40"},
    {"title": "DUB 2022 - PRIME 2", "src": "https://pub-44ff7600153049fd909226ce2b52913c.r2.dev/DUB_2022_-_PRIME_2_cm0ixx.mp4", "duration": "15:05"},
    {"title": "DUB 2022 - PRIME 3", "src": "https://pub-44ff7600153049fd909226ce2b52913c.r2.dev/DUB_2022_-_PRIME_3_a85rzj.mp4", "duration": "14:26"},
    {"title": "DUB 2022 - PRIME 4", "src": "https://pub-44ff7600153049fd909226ce2b52913c.r2.dev/Dub_2022_-_Prime_4_pkqgpq.mp4", "duration": "17:07"},
    {"title": "DUB 2022 - TEAM 1", "src": "https://pub-44ff7600153049fd909226ce2b52913c.r2.dev/DUB_2022_-_TEAM_1.mp4", "duration": "8:11"},
    {"title": "DUB 2022 - TEAM 2", "src": "https://pub-44ff7600153049fd909226ce2b52913c.r2.dev/DUB_2022_-_TEAM_2.mp4", "duration": "1:26"},
    {"title": "DUB 2022 - TEAM 3", "src": "https://pub-44ff7600153049fd909226ce2b52913c.r2.dev/DUB_2022_-_TEAM_3.mp4", "duration": "7:46"}
  ] },
  { id: "news", tone: "#f4ce78", wash: "#765726", label: "MOF NEWS", videos: [
    {"title": "MOF NEWS 1", "src": "https://pub-44ff7600153049fd909226ce2b52913c.r2.dev/Mof_News_1_wjq6oj.mp4", "duration": "12:12", "introEnd": 72},
    {"title": "MOF NEWS 2", "src": "https://pub-44ff7600153049fd909226ce2b52913c.r2.dev/Mof_News_2_lpa68j.mp4", "duration": "17:06", "introEnd": 71},
    {"title": "MOF NEWS 3", "src": "https://pub-44ff7600153049fd909226ce2b52913c.r2.dev/MOF_NEWS_3_uu1wdi.mp4", "duration": "8:16"},
    {"title": "MOF NEWS 4", "src": "https://pub-44ff7600153049fd909226ce2b52913c.r2.dev/MOF_NEWS_4_bktsbf.mp4", "duration": "7:41"},
    {"title": "MOF NEWS 5", "src": "https://pub-44ff7600153049fd909226ce2b52913c.r2.dev/MOF_NEWS_5_blwktr.mp4", "duration": "5:29"}
  ] },
  { id: "live", tone: "#86e7bf", wash: "#2d674f", label: "MOF LIVE", videos: [
    {"title": "MOF COMMENTS P1 (19.03.2020)", "src": "https://pub-44ff7600153049fd909226ce2b52913c.r2.dev/19.03.2020_TOP_MOF_COMMENTS_LIVE_PART_1_s51fa3.mp4", "duration": "44:22", "introEnd": 42},
    {"title": "MOF COMMENTS P2 (19.03.2020)", "src": "https://pub-44ff7600153049fd909226ce2b52913c.r2.dev/19.03.2020_TOP_MOF_COMMENTS_LIVE_PART_2_pcbl44.mp4", "duration": "21:36", "startNote": "هادي تتمة للايف الأول"},
    {"title": "MOF COMMENTS P3 (22.03.2020)", "src": "https://pub-44ff7600153049fd909226ce2b52913c.r2.dev/22_03_2020_TOP_MOF_Comments_LIVE_zti4cv.mp4", "duration": "109:40", "introEnd": 118},
    {"title": "TALENT SHOW 1 (24.03.2020)", "src": "https://pub-44ff7600153049fd909226ce2b52913c.r2.dev/Talent-Show-2020-03-24-compressed_jktfa7.mp4", "duration": "112:36", "introEnd": 20},
    {"title": "TALENT SHOW 2 (27.06.2020)", "src": "https://pub-44ff7600153049fd909226ce2b52913c.r2.dev/Talent-Show-2020-06-27-compressed_reil8w.mp4", "duration": "123:28", "introEnd": 32},
    {"title": "MOF LIVE 1 (21.06.2020)", "src": "https://pub-44ff7600153049fd909226ce2b52913c.r2.dev/21-06-2020-compressed_xjwwcn.mp4", "duration": "138:26", "introEnd": 64},
    {"title": "MOF LIVE 2 (25.07.2020)", "src": "https://pub-44ff7600153049fd909226ce2b52913c.r2.dev/25-07-2020-compressed_wjfaye.mp4", "duration": "129:49", "introEnd": 215}
  ] },
  { id: "call", tone: "#91baff", wash: "#344f82", label: "MOF CALL", title: "المكالمة الموفية", videos: [
    {"title": "المكالمة الموفية - الحلقة الأولى", "src": "https://pub-44ff7600153049fd909226ce2b52913c.r2.dev/%D8%A7%D9%84%D9%85%D9%83%D8%A7%D9%84%D9%85%D8%A9_%D8%A7%D9%84%D9%85%D9%88%D9%81%D9%8A%D8%A9_-_%D8%A7%D9%84%D8%AD%D9%84%D9%82%D8%A9_1_ctyuoz.mp4", "duration": "10:39"},
    {"title": "المكالمة الموفية - الحلقة الثانية", "src": "https://pub-44ff7600153049fd909226ce2b52913c.r2.dev/%D8%A7%D9%84%D9%85%D9%83%D8%A7%D9%84%D9%85%D8%A9_%D8%A7%D9%84%D9%85%D9%88%D9%81%D9%8A%D8%A9_-_%D8%A7%D9%84%D8%AD%D9%84%D9%82%D8%A9_2_e7se2i.mp4", "duration": "5:51"},
    {"title": "المكالمة الموفية - الحلقة الثالثة", "src": "https://pub-44ff7600153049fd909226ce2b52913c.r2.dev/%D8%A7%D9%84%D9%85%D9%83%D8%A7%D9%84%D9%85%D8%A9_%D8%A7%D9%84%D9%85%D9%88%D9%81%D9%8A%D8%A9_-_%D8%A7%D9%84%D8%AD%D9%84%D9%82%D8%A9_3_fwgibl.mp4", "duration": "7:26"},
    {"title": "المكالمة الموفية - الحلقة الرابعة", "src": "https://pub-44ff7600153049fd909226ce2b52913c.r2.dev/%D8%A7%D9%84%D9%85%D9%83%D8%A7%D9%84%D9%85%D8%A9_%D8%A7%D9%84%D9%85%D9%88%D9%81%D9%8A%D8%A9_-_%D8%A7%D9%84%D8%AD%D9%84%D9%82%D8%A9_4_twwzw0.mp4", "duration": "6:59"},
    {"title": "المكالمة الموفية - الحلقة الخامسة", "src": "https://pub-44ff7600153049fd909226ce2b52913c.r2.dev/%D8%A7%D9%84%D9%85%D9%83%D8%A7%D9%84%D9%85%D8%A9_%D8%A7%D9%84%D9%85%D9%88%D9%81%D9%8A%D8%A9_-_%D8%A7%D9%84%D8%AD%D9%84%D9%82%D8%A9_5_yewcap.mp4", "duration": "9:41"},
    {"title": "المكالمة الموفية - الحلقة السادسة", "src": "https://pub-44ff7600153049fd909226ce2b52913c.r2.dev/%D8%A7%D9%84%D9%85%D9%83%D8%A7%D9%84%D9%85%D8%A9_%D8%A7%D9%84%D9%85%D9%88%D9%81%D9%8A%D8%A9_-_%D8%A7%D9%84%D8%AD%D9%84%D9%82%D8%A9_6_hvvwn7.mp4", "duration": "7:07"},
    {"title": "المكالمة الموفية - الحلقة الأخيرة", "src": "https://pub-44ff7600153049fd909226ce2b52913c.r2.dev/%D8%A7%D9%84%D9%85%D9%83%D8%A7%D9%84%D9%85%D8%A9_%D8%A7%D9%84%D9%85%D9%88%D9%81%D9%8A%D8%A9_-_%D8%A7%D9%84%D8%AD%D9%84%D9%82%D8%A9_7_cvrqp1.mp4", "duration": "7:45"}
  ] },
  { id: "serie", tone: "#ff8d82", wash: "#77383c", label: "MOF SERIE", title: "شبحان و روح واحدة", videos: [
    {"title": "شبحان و روح واحدة - الحلقة الأولى", "src": "https://pub-44ff7600153049fd909226ce2b52913c.r2.dev/two_ghosts_and_one_spirit_-_01.mp4", "duration": "8:09"},
    {"title": "شبحان و روح واحدة - الحلقة الثانية", "src": "https://pub-44ff7600153049fd909226ce2b52913c.r2.dev/two_ghosts_and_one_spirit_-_02.mp4", "duration": "13:25"},
    {"title": "شبحان و روح واحدة - الحلقة الثالثة", "src": "https://pub-44ff7600153049fd909226ce2b52913c.r2.dev/two_ghosts_and_one_spirit_-_03.mp4", "duration": "9:55"},
    {"title": "شبحان و روح واحدة - الحلقة الرابعة", "src": "https://pub-44ff7600153049fd909226ce2b52913c.r2.dev/two_ghosts_and_one_spirit_-_04.mp4", "duration": "10:02"},
    {"title": "شبحان و روح واحدة - الحلقة الخامسة", "src": "https://pub-44ff7600153049fd909226ce2b52913c.r2.dev/two_ghosts_and_one_spirit_-_05.mp4", "duration": "20:11"}
  ] },
  { id: "stories", tone: "#f6a9ed", wash: "#71376f", label: "MOF STORIES", videos: [
    {"title": "MOF STORIES - Teaser", "src": "https://pub-44ff7600153049fd909226ce2b52913c.r2.dev/MOF_STORIES_Pv.mp4", "duration": "0:15"},
    {"title": "MOF STORIES - EP01", "src": "https://pub-44ff7600153049fd909226ce2b52913c.r2.dev/MOF_Stories_-_EP01.mp4", "duration": "11:43"},
    {"title": "MOF STORIES - EP02", "src": "https://pub-44ff7600153049fd909226ce2b52913c.r2.dev/MOF_Stories_-_EP02.mp4", "duration": "8:45"},
    {"title": "MOF STORIES - EP03", "src": "https://pub-44ff7600153049fd909226ce2b52913c.r2.dev/MOF_Stories_-_EP03.mp4", "duration": "13:03"},
    {"title": "MOF STORIES - EP04", "src": "https://pub-44ff7600153049fd909226ce2b52913c.r2.dev/MOF_Stories_-_EP04.mp4", "duration": "8:48"},
    {"title": "MOF STORIES - EP05", "src": "https://pub-44ff7600153049fd909226ce2b52913c.r2.dev/MOF_Stories_-_EP05_pdowkk.mp4", "duration": "12:39"}
  ] },
  { id: "comments", tone: "#c7df87", wash: "#536639", label: "MOF COMMENTS", title: "TOP MOF COMMENTS", videos: [
    {"title": "Top Mof Comments 1", "src": "https://pub-44ff7600153049fd909226ce2b52913c.r2.dev/Top_Mof_Comments_1.mp4", "duration": "6:10"},
    {"title": "Top Mof Comments 2", "src": "https://pub-44ff7600153049fd909226ce2b52913c.r2.dev/Top_Mof_Comments_2.mp4", "duration": "5:56"},
    {"title": "Top Mof Comments 3", "src": "https://pub-44ff7600153049fd909226ce2b52913c.r2.dev/Top_Mof_Comments_3.mp4", "duration": "5:28"},
    {"title": "Top Mof Comments 4", "src": "https://pub-44ff7600153049fd909226ce2b52913c.r2.dev/Top_Mof_Comments_4.mp4", "duration": "8:02"},
    {"title": "Top Mof Comments 5", "src": "https://pub-44ff7600153049fd909226ce2b52913c.r2.dev/Top_Mof_Comments_5_m2yfsm.mp4", "duration": "7:31"}
  ] },
  { id: "voice-over", tone: "#9caaff", wash: "#414b81", label: "MOF VOICE OVER", videos: [
    {"title": "العابر الأخير", "src": "https://pub-44ff7600153049fd909226ce2b52913c.r2.dev/Al-Aabir-Al-Akhir-FastStart.mp4", "duration": "2:03"},
    {"title": "كفاح روح", "src": "https://pub-44ff7600153049fd909226ce2b52913c.r2.dev/kifah-rouh_j3vj75.mp4", "duration": "10:55"},
    {"title": "أفضل 5 أفلام موسيقية", "src": "https://pub-44ff7600153049fd909226ce2b52913c.r2.dev/TOP_5_MUSICAL_MOVIES_-_compressed.mp4", "duration": "11:10"}
  ] },
  { id: "randoms", tone: "#ffb38d", wash: "#794a45", label: "MOF RANDOMS", title: "عشوائيات", videos: [
    {"title": "Wissada chan Review 1", "src": "https://pub-44ff7600153049fd909226ce2b52913c.r2.dev/Wissada_chan_Review_di93l4.mp4", "duration": "2:51"},
    {"title": "Wissada chan Review 2", "src": "https://pub-44ff7600153049fd909226ce2b52913c.r2.dev/Wissada_Chan_-_REVIEW_bvi4s0.mp4", "duration": "6:28"},
    {"title": "MOF Anniversary 2019", "src": "https://pub-44ff7600153049fd909226ce2b52913c.r2.dev/MOF_anniversary_2019_igonb8.mp4", "duration": "4:01"},
    {"title": "Yahya Legend Song", "src": "https://pub-44ff7600153049fd909226ce2b52913c.r2.dev/Yahya%20Song.mp4", "duration": "2:45", "still": "randoms-yahya.jpg"},
    {"title": "Daddy Son Ozil", "src": "https://pub-44ff7600153049fd909226ce2b52913c.r2.dev/Daddy%20Son%20Ozil.mp4", "duration": "0:12", "still": "randoms-daddy.jpg"},
    {"title": "Hanae Makeup Tutorial", "src": "https://pub-44ff7600153049fd909226ce2b52913c.r2.dev/Hanae%20Makeup%20Tutorial.mp4", "duration": "5:05", "still": "randoms-hanae.jpg"},
    {"title": "STORY TIME", "src": "https://pub-44ff7600153049fd909226ce2b52913c.r2.dev/STORY_TIME_z8yvp7.mp4", "duration": "4:36"},
    {"title": "MOF BUZZ 01", "src": "https://pub-44ff7600153049fd909226ce2b52913c.r2.dev/mof_buz_1_rktazf.mp4", "duration": "2:15"},
    {"title": "MOF BUZZ 02", "src": "https://pub-44ff7600153049fd909226ce2b52913c.r2.dev/mof_buzz_2_du787s.mp4", "duration": "1:15"},
    {"title": "Control all", "src": "https://pub-44ff7600153049fd909226ce2b52913c.r2.dev/control_all_iis4o2.mp4", "duration": "4:44"},
    {"title": "Makeup shippuden", "src": "https://pub-44ff7600153049fd909226ce2b52913c.r2.dev/makeup_shippuden_gbhoqj.mp4", "duration": "1:30"},
    {"title": "SNK O.Meme", "src": "https://pub-44ff7600153049fd909226ce2b52913c.r2.dev/snk_meme_2018_dzcdpi.mp4", "duration": "3:32"},
    {"title": "Ozil Dance", "src": "https://pub-44ff7600153049fd909226ce2b52913c.r2.dev/%D8%A3%D9%88%D8%B2%D9%8A%D9%84_%D9%84%D9%85%D8%B1%D9%8A%D9%88%D9%84_zwiwj8.mp4", "duration": "2:08"},
    {"title": "Ozil Dreams", "src": "https://pub-44ff7600153049fd909226ce2b52913c.r2.dev/ezgif-2-8b1f63784f65_pdqipe.mp4", "duration": "1:59"},
    {"title": "Ozil Fghunssi", "src": "https://pub-44ff7600153049fd909226ce2b52913c.r2.dev/Ozil_Fghunssi_csqas9.mp4", "duration": "0:23"},
    {"title": "Attack on Ozil", "src": "https://pub-44ff7600153049fd909226ce2b52913c.r2.dev/Attack_on_Ozil_spp4db.mp4", "duration": "0:51"},
    {"title": "Benchlikha Possible", "src": "https://pub-44ff7600153049fd909226ce2b52913c.r2.dev/KIM_OZIL_b8djnw.mp4", "duration": "0:59"},
    {"title": "Missing Ozil", "src": "https://pub-44ff7600153049fd909226ce2b52913c.r2.dev/%D8%A3%D9%88%D8%B2%D9%8A%D9%84_%D9%85%D9%81%D9%82%D9%88%D8%AF_e5ttov.mp4", "duration": "0:54"},
    {"title": "Dub out of context", "src": "https://pub-44ff7600153049fd909226ce2b52913c.r2.dev/ezgif-5-5ee7bfc5b1_odu08q.mp4", "duration": "0:44"},
    {"title": "MOF DARK INTRO", "src": "https://pub-44ff7600153049fd909226ce2b52913c.r2.dev/DARK_esuyag.mp4", "duration": "1:23"},
    {"title": "V.Saga (Dub)", "src": "https://pub-44ff7600153049fd909226ce2b52913c.r2.dev/V.Saga_Dub_iobui1.mp4", "duration": "1:22"},
    {"title": "D.Note (DUB)", "src": "https://pub-44ff7600153049fd909226ce2b52913c.r2.dev/D.N_DUB_a9fh1d.mp4", "duration": "0:46"},
    {"title": "SNK Alt DUB", "src": "https://pub-44ff7600153049fd909226ce2b52913c.r2.dev/DUB_com_rm92aq.mp4", "duration": "3:32"},
    {"title": "Aymane Dub", "src": "https://pub-44ff7600153049fd909226ce2b52913c.r2.dev/aymandub_ybccio.mp4", "duration": "4:47"},
    {"title": "Twist away", "src": "https://pub-44ff7600153049fd909226ce2b52913c.r2.dev/Twist_away_kynm5o.mp4", "duration": "1:34"},
    {"title": "M.Humburger", "src": "https://pub-44ff7600153049fd909226ce2b52913c.r2.dev/Humburger_q3rna9.mp4", "duration": "0:52"},
    {"title": "MOF GREAT WARS", "src": "https://pub-44ff7600153049fd909226ce2b52913c.r2.dev/mof_wars_zham9b.mp4", "duration": "1:35"},
    {"title": "Ozil out of context", "src": "https://pub-44ff7600153049fd909226ce2b52913c.r2.dev/Ozil_out_of_context_aihokg.mp4", "duration": "0:32"},
    {"title": "OZIL KHAMASS", "src": "https://pub-44ff7600153049fd909226ce2b52913c.r2.dev/OZIL_KHAMASS_upxfiq.mp4", "duration": "0:17"},
    {"title": "Mof Anime Awards", "src": "https://pub-44ff7600153049fd909226ce2b52913c.r2.dev/Mof_Anime_Awards_vbfwgx.mp4", "duration": "19:02"},
    {"title": "Dragon ball M.Review", "src": "https://pub-44ff7600153049fd909226ce2b52913c.r2.dev/Dbz-review_dikplq.mp4", "duration": "5:09"},
    {"title": "Lionel Ozil", "src": "https://pub-44ff7600153049fd909226ce2b52913c.r2.dev/Lionel_Ozil_ntnmqd.mp4", "duration": "0:40"}
  ] },
  { id: "messenger-stuff", tone: "#60c6ff", wash: "#164b83", label: "MESSENGER STUFF", videos: [
    {"title": "3ASSIR DUB 1", "src": "https://pub-c825b1a48c9c47ff9a747899f2e607c4.r2.dev/3ASSIR%20DUB%201.mp4"},
    {"title": "3ASSIR DUB 2", "src": "https://pub-c825b1a48c9c47ff9a747899f2e607c4.r2.dev/3ASSIR%20DUB%202.mp4"},
    {"title": "3ASSIR DUB 3", "src": "https://pub-c825b1a48c9c47ff9a747899f2e607c4.r2.dev/3ASSIR%20DUB%203.mp4"},
    {"title": "3ASSIR DUB 4", "src": "https://pub-c825b1a48c9c47ff9a747899f2e607c4.r2.dev/3ASSIR%20DUB%204.mp4"},
    {"title": "3ASSIR DUB 5", "src": "https://pub-c825b1a48c9c47ff9a747899f2e607c4.r2.dev/3ASSIR%20DUB%205.mp4"},
    {"title": "3ASSIR DUB 6", "src": "https://pub-c825b1a48c9c47ff9a747899f2e607c4.r2.dev/3ASSIR%20DUB%206.mp4"},
    {"title": "3ASSIR DUB 7", "src": "https://pub-c825b1a48c9c47ff9a747899f2e607c4.r2.dev/3ASSIR%20DUB%207.mp4"},
    {"title": "3ASSIR DUB 8", "src": "https://pub-c825b1a48c9c47ff9a747899f2e607c4.r2.dev/3Assir%20Dub%208.mp4"},
    {"title": "AVATAR HANAE", "src": "https://pub-c825b1a48c9c47ff9a747899f2e607c4.r2.dev/AVATAR%20HANAE.mp4"},
    {"title": "AYMANE EL KATI", "src": "https://pub-c825b1a48c9c47ff9a747899f2e607c4.r2.dev/AYMANE%20EL%20KATI.mp4"},
    {"title": "CUISINE 1", "src": "https://pub-c825b1a48c9c47ff9a747899f2e607c4.r2.dev/CUISINE%201.mp4"},
    {"title": "CUISINE 2", "src": "https://pub-c825b1a48c9c47ff9a747899f2e607c4.r2.dev/CUISINE%202.mp4"},
    {"title": "CUISINE 3", "src": "https://pub-c825b1a48c9c47ff9a747899f2e607c4.r2.dev/CEUISINE%203.mp4"},
    {"title": "CUISINE 4", "src": "https://pub-c825b1a48c9c47ff9a747899f2e607c4.r2.dev/CUISINE%204.mp4"},
    {"title": "CUISINE 5", "src": "https://pub-c825b1a48c9c47ff9a747899f2e607c4.r2.dev/CUISINE%205.mp4"},
    {"title": "CUISINE 6", "src": "https://pub-c825b1a48c9c47ff9a747899f2e607c4.r2.dev/CUISINE%206.mp4"},
    {"title": "CUISINE 7", "src": "https://pub-c825b1a48c9c47ff9a747899f2e607c4.r2.dev/Cuisine%207.mp4"},
    {"title": "EZZOUBAIR VLOG", "src": "https://pub-c825b1a48c9c47ff9a747899f2e607c4.r2.dev/EZZOUBAIR%20VLOG.mp4"},
    {"title": "FOOTBALL TA3LI9 1", "src": "https://pub-c825b1a48c9c47ff9a747899f2e607c4.r2.dev/FOOTBALL%20TA3LI9%201.mp4"},
    {"title": "FOOTBALL TA3LI9 2", "src": "https://pub-c825b1a48c9c47ff9a747899f2e607c4.r2.dev/FOOTBALL%20TA3LI9%202.mp4"},
    {"title": "OZIL NEWS", "src": "https://pub-c825b1a48c9c47ff9a747899f2e607c4.r2.dev/OZIL%20NEWS.mp4"},
    {"title": "RAP ACHRAF", "src": "https://pub-c825b1a48c9c47ff9a747899f2e607c4.r2.dev/RAP%20ACHRAF.mp4"},
    {"title": "RAP BHIRI", "src": "https://pub-c825b1a48c9c47ff9a747899f2e607c4.r2.dev/RAP%20BHIRI.mp4"},
    {"title": "RAP ITZMAF", "src": "https://pub-c825b1a48c9c47ff9a747899f2e607c4.r2.dev/RAP%20ITZMAF.mp4"},
    {"title": "RAP MERI EMU", "src": "https://pub-c825b1a48c9c47ff9a747899f2e607c4.r2.dev/RAP%20MERI%20EMU.mp4"},
    {"title": "SHIT VIDEO", "src": "https://pub-c825b1a48c9c47ff9a747899f2e607c4.r2.dev/SHIT%20VIDEO.mp4"},
    {"title": "SUVIVORS NEWS", "src": "https://pub-c825b1a48c9c47ff9a747899f2e607c4.r2.dev/Suvivors%20News.mp4"},
    {"title": "YOUSRA RAP", "src": "https://pub-c825b1a48c9c47ff9a747899f2e607c4.r2.dev/YOUSRA%20RAP.mp4"},
    {"title": "Yousra Joke ( From Stream )", "src": "https://pub-c825b1a48c9c47ff9a747899f2e607c4.r2.dev/Yousra%20Joke%20(%20From%20Stream%20).mp4"},
    {"title": "Khadija Joke ( From Stream )", "src": "https://pub-c825b1a48c9c47ff9a747899f2e607c4.r2.dev/Khadija%20Joke%20(%20From%20Stream%20).mp4"}
  ] }
];

const byId = (id) => document.getElementById(id);
function replaceContents(element, ...children) {
  if (typeof element.replaceChildren === "function") element.replaceChildren(...children);
  else {
    while (element.firstChild) element.removeChild(element.firstChild);
    for (const child of children) element.appendChild(child);
  }
}
function observeMediaQuery(query, listener) {
  if (typeof query.addEventListener === "function") query.addEventListener("change", listener);
  else if (typeof query.addListener === "function") query.addListener(listener);
}
function animateIfSupported(element, frames, options) {
  if (typeof element.animate !== "function") return null;
  try { return element.animate(frames, options); } catch (_) { return null; }
}
function playMedia(media, onError = () => {}) {
  try {
    const result = media.play();
    if (result && typeof result.catch === "function") result.catch(onError);
  } catch (error) { onError(error); }
}
let fallbackWorkEntry = false;
function writeArchiveRoute(destination, state, replace = false) {
  try {
    history[replace ? "replaceState" : "pushState"](state, "", destination);
    return true;
  } catch (_) {
    // Some embedded browsers restrict the History API but still support hashes.
    if (location.hash === destination) return true;
    if (state && state.mofWork && !replace) fallbackWorkEntry = true;
    if (replace) location.replace(destination);
    else location.hash = destination;
    return false;
  }
}
const tickerTrack = document.querySelector(".ticker-track");
const tickerGroup = document.createElement("span");
tickerGroup.className = "ticker-group";
const tickerMessage = "أرشيف مجموعة موف من سنة 2017 إلى سنة 2024";
function addTickerMessage(isHint = false) {
  const message = document.createElement("span");
  message.className = "ticker-item";
  message.dir = "rtl";
  if (isHint) {
    message.classList.add("ticker-hint");
    const ordinary = document.createElement("span");
    ordinary.className = "ticker-default";
    ordinary.textContent = tickerMessage;
    const hint = document.createElement("span");
    hint.className = "ticker-secret";
    hint.textContent = "للدخول للصفحة السرية اكتب في خانة البحث الكود 201527";
    message.append(ordinary, hint);
  } else message.textContent = tickerMessage;
  const star = document.createElement("span");
  star.className = "ticker-icon";
  star.textContent = "✦";
  tickerGroup.append(message, star);
}
// With rightward scrolling, the last nine ordinary messages reach the screen first.
for (let repeat = 0; repeat < 8; repeat++) addTickerMessage();
addTickerMessage(true);
for (let repeat = 0; repeat < 9; repeat++) addTickerMessage();
replaceContents(tickerTrack, tickerGroup, tickerGroup.cloneNode(true));
const secretCollection = {id:"deep-web",label:"DEEP WEB",tone:"#60f4d8",wash:"#195361",videos:[
  {"title": "CLASSIFIED 01", "src": "https://pub-44ff7600153049fd909226ce2b52913c.r2.dev/VID-20210205-WA0095.mp4"},
  {"title": "CLASSIFIED 02", "src": "https://pub-44ff7600153049fd909226ce2b52913c.r2.dev/VID-20210615-WA0016.mp4"},
  {"title": "CLASSIFIED 03", "src": "https://pub-44ff7600153049fd909226ce2b52913c.r2.dev/VID-20211106-WA0157.mp4"},
  {"title": "CLASSIFIED 04", "src": "https://pub-44ff7600153049fd909226ce2b52913c.r2.dev/VID-20200613-WA0141.mp4"},
  {"title": "CLASSIFIED 05", "src": "https://pub-44ff7600153049fd909226ce2b52913c.r2.dev/VID-20201005-WA0135.mp4"},
  {"title": "CLASSIFIED 06", "src": "https://pub-44ff7600153049fd909226ce2b52913c.r2.dev/VID-20201117-WA0006.mp4"},
  {"title": "CLASSIFIED 07", "src": "https://pub-44ff7600153049fd909226ce2b52913c.r2.dev/VID-20220105-WA0042.mp4"},
  {"title": "CLASSIFIED 08", "src": "https://pub-44ff7600153049fd909226ce2b52913c.r2.dev/VID-20211119-WA0092.mp4"},
  {"title": "CLASSIFIED 09", "src": "https://pub-44ff7600153049fd909226ce2b52913c.r2.dev/VID-20211130-WA0075.mp4"},
  {"title": "CLASSIFIED 10", "src": "https://pub-44ff7600153049fd909226ce2b52913c.r2.dev/VID-20211120-WA0042.mp4"}
]};
const home = byId("home-view");
const collectionView = byId("collection-view");
const search = byId("search");
const links = byId("collection-links");
const playlist = byId("playlist");
const player = byId("player");
const playerError = byId("player-error");
const screenMessage = byId("screen-message");
const sectionTitle = byId("section-title");

const iconPaths = [
  'M3 5h18v13H3z M9 21h6 M10 9l5 3-5 3z',
  'M6 3h9l3 3v15H6z M9 11h6 M9 15h6',
  'M3 6h18v12H3z M7 10h10l2 4H5z M9 12h6',
  'M3 10h4l5-4v12l-5-4H3z M16 9q4 3 0 6 M19 6q6 6 0 12',
  'M4 4h16v16H4z M8 8h8 M8 12h3 M8 16h8',
  'M12 11a1 1 0 1 0 0 2 1 1 0 0 0 0-2 M8 8q-4 4 0 8 M16 8q4 4 0 8 M5 5q-7 7 0 14 M19 5q7 7 0 14',
  'M6 3l4 5-2 3q2 4 5 5l3-2 5 4-2 3C10 22 2 14 3 5z',
  'M4 3h16v18H4z M4 7h4 M4 17h4 M16 7h4 M16 17h4 M10 9l5 3-5 3z',
  'M7 3h10v18H7z M10 17h4',
  'M3 4h18v12H10l-5 4v-4H3z M7 8h10 M7 12h7',
  'M9 6a3 3 0 0 1 6 0v6a3 3 0 0 1-6 0z M6 11v1a6 6 0 0 0 12 0v-1 M12 18v3 M9 21h6',
  'M3 6h4l10 12h4 M17 14l4 4-4 4 M3 18h4l10-12h4 M17 2l4 4-4 4',
  'M12 2.2C6.35 2.2 2 6.24 2 11.45c0 2.79 1.31 5.23 3.5 6.95L5.5 22l3.55-2.04c.95.26 1.94.41 2.95.41 5.65 0 10-3.92 10-8.92S17.65 2.2 12 2.2Z M5.8 14.65l4.9-5.15 3.1 2.6 4.4-2.55-4.88 5.25-3.12-2.6Z'
];
const svgNS = "http://www.w3.org/2000/svg";

const tiles = collections.map((collection, index) => {
  const item = document.createElement("li");
  const link = document.createElement("a");
  link.href = "#" + collection.id;
  link.className = "tile";
  if (collection.id === "messenger-stuff") {
    item.className = "messenger-entry";
    link.classList.add("messenger-launch");
    link.setAttribute("aria-label", collection.label);
  }
  link.style.setProperty("--order", index);
  link.style.setProperty("--tone", collection.tone);
  const iconBox = document.createElement("span");
  iconBox.className = "category-icon";
  iconBox.setAttribute("aria-hidden", "true");
  const icon = document.createElementNS(svgNS, "svg");
  icon.setAttribute("viewBox", "0 0 24 24");
  icon.setAttribute("width", "21");
  icon.setAttribute("height", "21");
  const path = document.createElementNS(svgNS, "path");
  path.setAttribute("d", iconPaths[index]);
  path.setAttribute("fill", "none");
  path.setAttribute("stroke", "currentColor");
  path.setAttribute("stroke-width", "1.5");
  path.setAttribute("stroke-linejoin", "round");
  path.setAttribute("stroke-linecap", "round");
  if (collection.id === "messenger-stuff") {
    path.setAttribute("fill", "currentColor");
    path.setAttribute("fill-rule", "evenodd");
    path.setAttribute("stroke", "none");
  }
  icon.append(path);
  iconBox.append(icon);
  const label = document.createElement("strong");
  label.textContent = collection.label;
  const arrow = document.createElement("span");
  arrow.className = "arrow";
  arrow.setAttribute("aria-hidden", "true");
  arrow.textContent = "↗";
  link.append(iconBox, label, arrow);
  item.append(link);
  links.append(item);
  return item;
});

let searchTransition = 0;
async function filterCollections() {
  const generation = ++searchTransition;
  const query = search.value.trim().toLocaleLowerCase();
  const directory = byId("collection-links");
  const results = byId("video-hits");
  const empty = byId("no-results");
  const searching = Boolean(query);
  const reducedMotion = matchMedia("(prefers-reduced-motion:reduce)").matches;
  const outgoing = searching ? directory : results;
  const incoming = searching ? results : directory;
  if (!outgoing.hidden) {
    if (!reducedMotion) {
      const animation = animateIfSupported(outgoing, [{opacity:1},{opacity:0}],
        {duration:250,easing:"ease-in-out"});
      if (animation && animation.finished) await animation.finished.catch(() => {});
    }
    if (generation !== searchTransition) return;
    outgoing.hidden = true;
  }
  if (generation !== searchTransition) return;
  empty.hidden = true;
  if (searching) {
    replaceContents(results);
    results.scrollTop = 0;
    for (const collection of collections) {
      for (const [index, video] of collection.videos.entries()) {
        if (!video.title.toLocaleLowerCase().includes(query)) continue;
        const li = document.createElement("li");
        const link = document.createElement("a");
        link.href = "#" + collection.id + "/" + (index + 1);
        const name = document.createElement("span");
        const category = document.createElement("small");
        name.dir = "auto";
        name.textContent = video.title;
        category.textContent = collection.label;
        link.append(name, category);
        li.append(link);
        results.append(li);
      }
    }
    empty.hidden = results.childElementCount > 0;
  }
  const wasHidden = incoming.hidden;
  incoming.hidden = searching && !results.childElementCount;
  if (wasHidden && !incoming.hidden && !reducedMotion) {
    animateIfSupported(incoming, [{opacity:0},{opacity:1}], {duration:300,easing:"ease-in-out"});
  }
}

const playerTools = byId("player-tools");
const seek = byId("player-seek");
const playButton = byId("player-toggle");
const volume = byId("player-volume");
const muteButton = byId("player-mute");
const fullscreenButton = byId("player-fullscreen");
const playerScreen = byId("player-screen");
const playerClock = byId("player-clock");
const replayButton = byId("player-replay");
const introJumpButton = byId("player-intro-jump");
const introJumpLabel = byId("player-intro-jump-label");
const startNote = byId("player-start-note");
let pendingStartNote = "";
let startNoteTimer;
function clearStartNote() {
  clearTimeout(startNoteTimer);
  pendingStartNote = "";
  startNote.hidden = true;
}
player.addEventListener("playing", () => {
  if (!pendingStartNote || player.hidden) return;
  startNote.textContent = pendingStartNote;
  pendingStartNote = "";
  startNote.hidden = false;
  clearTimeout(startNoteTimer);
  startNoteTimer = setTimeout(() => { startNote.hidden = true; }, 10000);
});
let introEnd = 0;
let pendingIntroJump = 0;
let introJumpFadeTimer;
const mobileView = matchMedia("(max-width:899px), (hover:none) and (pointer:coarse)");
let selectedDuration = 0;
let scrubbing = false;

function playbackDuration() {
  return selectedDuration || (Number.isFinite(player.duration) ? player.duration : 0);
}


function formatTime(seconds) {
  const total = Number.isFinite(seconds) ? Math.floor(seconds) : 0;
  const hours = Math.floor(total / 3600);
  const minutes = Math.floor((total % 3600) / 60);
  const remainder = String(total % 60).padStart(2, "0");
  return hours ? hours + ":" + String(minutes).padStart(2, "0") + ":" + remainder : minutes + ":" + remainder;
}

function resetIntroJump() {
  clearTimeout(introJumpFadeTimer);
  introJumpButton.hidden = true;
  introJumpButton.classList.remove("is-fading");
  introJumpButton.disabled = false;
}
function syncIntroJump() {
  if (player.hidden || !introEnd || pendingIntroJump || player.ended) {
    resetIntroJump();
    return;
  }
  if (player.currentTime >= introEnd) {
    if (!introJumpButton.hidden && !introJumpButton.classList.contains("is-fading")) {
      introJumpButton.disabled = true;
      introJumpButton.classList.add("is-fading");
      introJumpFadeTimer = setTimeout(resetIntroJump, 350);
    }
    return;
  }
  clearTimeout(introJumpFadeTimer);
  introJumpButton.classList.remove("is-fading");
  introJumpButton.disabled = false;
  introJumpButton.hidden = false;
}
function applyIntroJump() {
  if (!pendingIntroJump || player.readyState < HTMLMediaElement.HAVE_METADATA) return;
  const target = pendingIntroJump;
  pendingIntroJump = 0;
  try {
    const duration = player.duration;
    player.currentTime = Number.isFinite(duration) ? Math.min(target, Math.max(0, duration - .1)) : target;
  } catch (_) {}
  syncPlayer();
}
introJumpButton.addEventListener("click", () => {
  if (!introEnd || player.hidden || player.currentTime >= introEnd || introJumpButton.disabled) return;
  pendingIntroJump = introEnd;
  syncIntroJump();
  applyIntroJump();
  // Continue playback after jumping, including when the visitor taps before metadata loads.
  playMedia(player, () => {});
  showTools();
});
player.addEventListener("loadedmetadata", applyIntroJump);

function syncPlayer() {
  syncIntroJump();
  replayButton.hidden = !player.ended || !player.hasAttribute("src");
  const duration = playbackDuration();
  const progress = duration ? Math.min(1, player.currentTime / duration) : 0;
  seek.disabled = !duration;
  if (!scrubbing) {
    seek.value = Math.round(progress * 1000);
    seek.style.setProperty("--progress", progress * 100 + "%");
    seek.setAttribute("aria-valuetext", formatTime(player.currentTime));
    const clock = formatTime(player.currentTime) + " / " + (duration ? formatTime(duration) : "—");
    if (playerClock.textContent !== clock) playerClock.textContent = clock;
  }
  const stopped = player.paused || player.ended;
  playButton.toggleAttribute("data-active", !stopped);
  playButton.title = stopped ? "Play" : "Pause";
  playButton.setAttribute("aria-label", playButton.title);
  const silent = player.muted || player.volume === 0;
  muteButton.toggleAttribute("data-active", silent);
  muteButton.title = silent ? "Unmute" : "Mute";
  muteButton.setAttribute("aria-label", muteButton.title);
  volume.value = player.muted ? 0 : player.volume;
  volume.style.setProperty("--progress", Number(volume.value) * 100 + "%");
}

function togglePlayback() {
  if (player.paused || player.ended) playMedia(player, () => {});
  else {
    player.pause();
    // On mobile, resume audio in the same user gesture as the pause tap.
    if (mobileView.matches) syncArchiveMusic();
  }
}

for (const event of ["timeupdate", "loadedmetadata", "durationchange", "play", "pause", "ended", "volumechange", "emptied"]) {
  player.addEventListener(event, syncPlayer);
}
playButton.addEventListener("click", togglePlayback);
replayButton.addEventListener("click", () => {
  player.currentTime = 0;
  replayButton.hidden = true;
  playMedia(player, () => {});
  showTools();
});
let wakeTouch = false;
player.addEventListener("pointerdown", event => {
  wakeTouch = event.pointerType !== "mouse" && playerTools.classList.contains("resting");
});
let desktopClickTimer;
player.addEventListener("click", (event) => {
  if (!mobileView.matches && !wakeTouch) {
    const bounds = player.getBoundingClientRect();
    const side = event.clientX > bounds.left + bounds.width / 2 ? "right" : "left";
    const now = performance.now();
    consecutiveEdgeTaps = side === lastTapSide && now - lastEdgeTap < 420 ? consecutiveEdgeTaps + 1 : 1;
    lastEdgeTap = now;
    lastTapSide = side;
    if (consecutiveEdgeTaps >= 2) {
      clearTimeout(desktopClickTimer);
      const step = side === "right" ? 5 : -5;
      skipAhead(step);
      showSkipHint(step, (consecutiveEdgeTaps - 1) * 5, side);
    } else {
      clearTimeout(desktopClickTimer);
      desktopClickTimer = setTimeout(togglePlayback, 425);
    }
  }
  wakeTouch = false;
  showTools();
});
let lastEdgeTap = 0;
let consecutiveEdgeTaps = 0;
let lastTapSide = "";
let pendingSkipSeconds = 0;
let skipHintTimer;
const skipHint = document.createElement("span");
skipHint.className = "skip-hint";
skipHint.setAttribute("aria-live", "polite");
playerScreen.querySelector(".player-surface").append(skipHint);
function showSkipHint(step, amount, side) {
  skipHint.style.right = side === "right" ? "18%" : "auto";
  skipHint.style.left = side === "left" ? "18%" : "auto";
  skipHint.textContent = (step > 0 ? "+" : "−") + amount + "s";
  skipHint.classList.add("visible");
  clearTimeout(skipHintTimer);
  skipHintTimer = setTimeout(() => skipHint.classList.remove("visible"), 750);
}
function skipAhead(seconds) {
  if (player.readyState < HTMLMediaElement.HAVE_METADATA) {
    pendingSkipSeconds += seconds;
    player.addEventListener("loadedmetadata", () => {
      const duration = Number.isFinite(player.duration) ? player.duration : playbackDuration();
      player.currentTime = Math.max(0, Math.min(Math.max(0, duration - .1), player.currentTime + pendingSkipSeconds));
      pendingSkipSeconds = 0;
    }, {once:true});
    return;
  }
  const duration = Number.isFinite(player.duration) ? player.duration : playbackDuration();
  player.currentTime = Math.max(0, Math.min(Math.max(0, duration - .1), player.currentTime + seconds));
  syncPlayer();
}
function mobileEdgeTap(clientX, clientY) {
  if (!mobileView.matches || player.hidden) return;
  const bounds = player.getBoundingClientRect();
  const now = performance.now();
  let isRight = clientX > bounds.left + bounds.width / 2;
  if (playerScreen.classList.contains("is-expanded")) {
    if (playerScreen.hasAttribute("data-landscape") && matchMedia("(orientation:portrait)").matches)
      isRight = clientY > bounds.top + bounds.height / 2;
    else if (playerScreen.hasAttribute("data-portrait") && matchMedia("(orientation:landscape)").matches)
      isRight = clientY < bounds.top + bounds.height / 2;
  }
  const side = isRight ? "right" : "left";
  consecutiveEdgeTaps = side === lastTapSide && now - lastEdgeTap < 420 ? consecutiveEdgeTaps + 1 : 1;
  lastEdgeTap = now;
  lastTapSide = side;
  if (consecutiveEdgeTaps >= 2) {
    const step = side === "right" ? 5 : -5;
    skipAhead(step);
    showSkipHint(step, (consecutiveEdgeTaps - 1) * 5, side);
  }
  showTools();
}
if (typeof window.PointerEvent === "function") {
  player.addEventListener("pointerup", event => {
    if (event.pointerType !== "mouse") mobileEdgeTap(event.clientX, event.clientY);
  });
} else {
  player.addEventListener("touchend", event => {
    if (event.changedTouches.length === 1 && event.touches.length === 0) {
      const touch = event.changedTouches[0];
      mobileEdgeTap(touch.clientX, touch.clientY);
    }
  }, { passive: true });
}
function focusPlaybackSurface() {
  if (mobileView.matches || player.hidden || !player.hasAttribute("src")) return;
  // A neutral, non-tab-stop target avoids leaving the keyboard ring on a heading,
  // playlist entry or slider. Normal Tab navigation remains available.
  try { playerScreen.focus({preventScroll:true}); }
  catch (_) { playerScreen.focus(); }
}
document.addEventListener("keydown", (event) => {
  if (mobileView.matches || player.hidden || !player.hasAttribute("src")) return;
  if (event.altKey || event.ctrlKey || event.metaKey || gameDialog.hasAttribute("open")) return;
  if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
  const editable = event.target instanceof Element
    ? event.target.closest("input, textarea, select, [contenteditable]") : null;
  // The seek slider must use the same five-second arrows as the video.
  // Volume and other input controls keep their normal keyboard behaviour.
  if (editable && editable !== seek) return;
  event.preventDefault();
  scrubbing = false;
  focusPlaybackSurface();
  const step = event.key === "ArrowRight" ? 5 : -5;
  skipAhead(step);
  showSkipHint(step, 5, step > 0 ? "right" : "left");
  showTools();
}, true);
seek.addEventListener("input", () => {
  scrubbing = true;
  const duration = playbackDuration();
  if (duration) playerClock.textContent = formatTime(duration * Number(seek.value) / 1000) + " / " + formatTime(duration);
  seek.style.setProperty("--progress", Number(seek.value) / 10 + "%");
  showTools();
});
let lastSeekValue = -1;
let lastSeekAt = 0;
function commitSeek(value = Number(seek.value)) {
  const duration = Number.isFinite(player.duration) && player.duration > 0 ? player.duration : playbackDuration();
  scrubbing = false;
  if (!duration) return;
  if (lastSeekValue === value && performance.now() - lastSeekAt < 250) return;
  lastSeekValue = value;
  lastSeekAt = performance.now();
  const target = Math.max(0, Math.min(duration * value / 1000, duration - .1));
  if (player.readyState >= HTMLMediaElement.HAVE_METADATA) player.currentTime = target;
  else player.addEventListener("loadedmetadata", () => { player.currentTime = target; }, {once:true});
  syncPlayer();
  showTools();
}
seek.addEventListener("change", () => commitSeek());
seek.addEventListener("pointerup", () => {
  const value = Number(seek.value);
  setTimeout(() => {
    commitSeek(value);
    focusPlaybackSurface();
  }, 0);
});
volume.addEventListener("input", () => {
  player.volume = Number(volume.value);
  player.muted = false;
  syncPlayer();
});
muteButton.addEventListener("click", () => {
  if (player.volume === 0) {
    player.volume = .7;
    player.muted = false;
  } else {
    player.muted = !player.muted;
  }
});
let requestedFullscreenOrientation = "";
function syncFullscreenOrientation() {
  const active = playerScreen.classList.contains("is-expanded") && mobileView.matches;
  const known = player.videoWidth > 0 && player.videoHeight > 0;
  const mode = active ? (player.dataset.forcePortrait === "true" ? "portrait" : known ? (player.videoHeight > player.videoWidth ? "portrait" : "landscape") : "") : "";
  playerScreen.toggleAttribute("data-landscape", mode === "landscape");
  playerScreen.toggleAttribute("data-portrait", mode === "portrait");
  if (!active) {
    if (requestedFullscreenOrientation) {
      try { screen.orientation?.unlock?.(); } catch {}
    }
    requestedFullscreenOrientation = "";
    return;
  }
  if (!mode || document.fullscreenElement !== playerScreen || mode === requestedFullscreenOrientation) return;
  requestedFullscreenOrientation = mode;
  // Native orientation locking is optional; CSS supplies the matching layout otherwise.
  try { Promise.resolve(screen.orientation?.lock?.(mode)).catch(() => {}); } catch {}
}
player.addEventListener("loadedmetadata", syncFullscreenOrientation);
player.addEventListener("resize", syncFullscreenOrientation);
function updateFullscreen(fallback = false) {
  const wasExpanded = playerScreen.classList.contains("is-expanded");
  const active = fallback || document.fullscreenElement === playerScreen;
  playerScreen.classList.toggle("is-expanded", active);
  playerScreen.toggleAttribute("data-fullscreen-fallback", fallback);
  syncFullscreenOrientation();
  document.body.classList.toggle("player-expanded", active);
  fullscreenButton.toggleAttribute("data-active", active);
  const label = active ? "Exit fullscreen" : "Fullscreen";
  fullscreenButton.title = label;
  fullscreenButton.setAttribute("aria-label", label);
  if (active) {
    showTools();
    focusPlaybackSurface();
  } else if (wasExpanded) {
    // Browsers may restore the previously focused slider after fullscreen exits.
    focusPlaybackSurface();
    requestAnimationFrame(() => {
      if (!playerScreen.classList.contains("is-expanded")) focusPlaybackSurface();
    });
  }
}

let fullscreenHistoryGuard = false;
let fullscreenReturnHash = "";
let fullscreenMarkerHash = "";
let ignoreFullscreenHash = "";
function guardFullscreenBack() {
  if (fullscreenHistoryGuard || !mobileView.matches) return;
  fullscreenReturnHash = location.hash;
  // A distinct history URL survives mobile in-app browsers that coalesce equal URLs.
  fullscreenMarkerHash = fullscreenReturnHash + "/fullscreen";
  fullscreenHistoryGuard = true;
  try {
    history.pushState({ ...(history.state || {}), mofFullscreen: true }, "", fullscreenMarkerHash);
  } catch (_) {
    try { location.hash = fullscreenMarkerHash; }
    catch (_) { fullscreenHistoryGuard = false; }
  }
}
function consumeFullscreenBack() {
  if (!fullscreenHistoryGuard) return;
  fullscreenHistoryGuard = false;
  ignoreFullscreenHash = fullscreenReturnHash;
  history.back();
}
function handleFullscreenHistory() {
  if (!fullscreenHistoryGuard || location.hash === fullscreenMarkerHash) return false;
  fullscreenHistoryGuard = false;
  ignoreFullscreenHash = fullscreenReturnHash;
  if (document.fullscreenElement === playerScreen) document.exitFullscreen().catch(() => updateFullscreen());
  else updateFullscreen();
  return location.hash === fullscreenReturnHash;
}
window.addEventListener("popstate", handleFullscreenHistory);

async function exitPlayerFullscreen() {
  consumeFullscreenBack();
  if (document.fullscreenElement === playerScreen) {
    await document.exitFullscreen();
  } else {
    updateFullscreen();
  }
}

fullscreenButton.addEventListener("click", async () => {
  if (playerScreen.classList.contains("is-expanded")) {
    await exitPlayerFullscreen().catch(() => {});
    return;
  }
  try {
    if (!document.fullscreenEnabled || !playerScreen.requestFullscreen) {
      updateFullscreen(true);
      guardFullscreenBack();
      return;
    }
    await playerScreen.requestFullscreen();
  } catch {
    updateFullscreen(true);
    guardFullscreenBack();
    return;
  }
  guardFullscreenBack();
  syncFullscreenOrientation();
});
document.addEventListener("fullscreenchange", () => {
  updateFullscreen(playerScreen.hasAttribute("data-fullscreen-fallback"));
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && playerScreen.hasAttribute("data-fullscreen-fallback")) exitPlayerFullscreen().catch(() => {});
});

playerScreen.addEventListener("contextmenu", event => event.preventDefault());
// Original dialogue and media recovered from the supplied executable.
// Branch connections are reconstructed because the original Dart source is unavailable.
const story = {
  "menu": {
    "text": "",
    "bg": "MainMenuBackground",
    "actor": "GameTitle",
    "choices": [
      [
        "ابدأ اللعبة",
        "opening"
      ],
      [
        "طريقة اللعب",
        "instructions"
      ]
    ]
  },
  "instructions": {
    "text": "هذه لعبة قائمة على الاختيار, كل قرار تتخذه يقرر مصير شخصيتك وربما موتها\n .اختر بحكمة\n\nسوف تمر بسيناريوهات مختلفة ، كل منها يقدم قرارين ، كل قرار تتخذه سيؤثر على التالي ، حتى تصل إلى نهاية القصة\n\nهناك 3 نهايات، جرب قرارات مختلفة في كل جولة ولاحظ كيف تؤثر على النهاية.\n\nنصيحة: اختر القرارات الصحيحة",
    "bg": "HowToPlayBackground",
    "choices": [
      [
        "تابع",
        "menu"
      ]
    ]
  },
  "gender": {
    "text": "للتوقف عن الخلط بين الجنسين... قل لي:",
    "bg": "House",
    "choices": [
      [
        "ذكر",
        "chooseMale"
      ],
      [
        "أنثى",
        "chooseFemale"
      ]
    ]
  },
  "chooseMale": {
    "text": "من هو بطلنا ..... أو بطلتنا؟",
    "bg": "MainMenuBackground",
    "choices": [
      [
        "الشخصية الأولى",
        "player1"
      ],
      [
        "الشخصية الثانية",
        "player3"
      ],
      [
        "الشخصية الثالثة",
        "player5"
      ]
    ]
  },
  "chooseFemale": {
    "text": "من هو بطلنا ..... أو بطلتنا؟",
    "bg": "MainMenuBackground",
    "choices": [
      [
        "الشخصية الأولى",
        "player2"
      ],
      [
        "الشخصية الثانية",
        "player4"
      ]
    ]
  },
  "player1": {
    "text": "",
    "bg": "MainMenuBackground",
    "player": 1,
    "actor": "Player1",
    "voice": "Player1Quote",
    "choices": [
      [
        "اختيار هذه الشخصية",
        "bored"
      ],
      [
        "رجوع",
        "gender"
      ]
    ]
  },
  "player2": {
    "text": "",
    "bg": "MainMenuBackground",
    "player": 2,
    "actor": "Player2",
    "voice": "Player2Quote",
    "choices": [
      [
        "اختيار هذه الشخصية",
        "bored"
      ],
      [
        "رجوع",
        "gender"
      ]
    ]
  },
  "player3": {
    "text": "",
    "bg": "MainMenuBackground",
    "player": 3,
    "actor": "Player3",
    "voice": "Player3Quote",
    "choices": [
      [
        "اختيار هذه الشخصية",
        "bored"
      ],
      [
        "رجوع",
        "gender"
      ]
    ]
  },
  "player4": {
    "text": "",
    "bg": "MainMenuBackground",
    "player": 4,
    "actor": "Player4",
    "voice": "Player4Quote",
    "choices": [
      [
        "اختيار هذه الشخصية",
        "bored"
      ],
      [
        "رجوع",
        "gender"
      ]
    ]
  },
  "player5": {
    "text": "",
    "bg": "MainMenuBackground",
    "player": 5,
    "actor": "Player5",
    "voice": "Player5Quote",
    "choices": [
      [
        "اختيار هذه الشخصية",
        "bored"
      ],
      [
        "رجوع",
        "gender"
      ]
    ]
  },
  "opening": {
    "text": "كان اليوم يقترب من نهايته.\nكان الجميع إما ينامون أو يخرجون إلى الحانة لتناول بعض المشروبات.\nبطلنا... أو بطلتنا لم تكن من عشاق النوم، لذلك قرر... أو قررت الذهاب إلى الحانة.",
    "bg": "House",
    "reset": true,
    "music": "OpeningMusic",
    "voice": "NarratorOpening",
    "choices": [["تابع", "gender"]]
  },
  "bored": {
    "text": "أنت: يا إلهي ، أشعر بالملل ولا أستطيع النوم ، اظن انني سأذهب إلى الحانه المجاورة",
    "bg": "House",
    "actor": "$player",
    "voice": "$Bored",
    "choices": [
      [
        "تابع",
        "streetIntro"
      ]
    ]
  },
  "streetIntro": {
    "text": "في طريقك إلى الحانة ، تقابل رجلًا جائعًا بلا مأوى",
    "bg": "NightOutSide1",
    "actor": "HomelessMan",
    "voice": "NarratorHomeless",
    "choices": [
      [
        "تابع",
        "street"
      ]
    ]
  },
  "street": {
    "text": "الرجل المتشرد: مرحبًا ، ارجوك ساعدني ، ليس لدي ما آكله ، هل يمكنك أن تعطيني بعض المال ، من فضلك؟",
    "bg": "NightOutSide1",
    "actor": "HomelessMan",
    "voice": "HomelessManHello",
    "choices": [
      [
        "طبعا، تفضل",
        "give"
      ],
      [
        "اعتدر ولكن ليس معي نقوذ",
        "refuse"
      ]
    ]
  },
  "give": {
    "text": "أنت: طبعا، تفضل",
    "bg": "NightOutSide1",
    "helped": true,
    "actor": "$player",
    "voice": "$GiveMoney",
    "choices": [
      [
        "تابع",
        "thanks"
      ]
    ]
  },
  "thanks": {
    "text": "الرجل المتشرد: شكرا جزيلا ، سأرد لك الجميل يوما ما! ",
    "bg": "NightOutSide1",
    "actor": "HomelessMan",
    "voice": "HomelessManThanks",
    "choices": [
      [
        "تابع",
        "door"
      ]
    ]
  },
  "refuse": {
    "text": "أنت: اعتدر ولكن ليس معي نقوذ",
    "bg": "NightOutSide1",
    "helped": false,
    "actor": "$player",
    "voice": "$NoMoney",
    "choices": [
      [
        "تابع",
        "angry"
      ]
    ]
  },
  "angry": {
    "text": "!الرجل المتشرد: كاذب! كاذب! أتمنى أن يقتلك سفاء أو شيء ما",
    "bg": "NightOutSide1",
    "actor": "HomelessMan",
    "voice": "HomelessManAngry",
    "choices": [
      [
        "تابع",
        "door"
      ]
    ]
  },
  "door": {
    "text": "وصلت أخيرًا إلى الحانة ، عند الباب تقف سيدة مثيرة للغاية",
    "bg": "BarDoor",
    "actor": "MommyNeutral",
    "voice": "NarratorBarDoor",
    "choices": [
      [
        "تابع",
        "drink"
      ]
    ]
  },
  "drink": {
    "text": "السيدة المثيرة: مرحبًا ، اتود احتساء مشروب ما معي؟",
    "bg": "BarDoor",
    "actor": "MommyNeutral",
    "voice": "MommyHaveADrink",
    "choices": [
      [
        "اجل! بالتأكيد لما لا. * إنها ليلة حظي *",
        "accept"
      ],
      [
        "لا ، شكرًا لك ، لست في مزاج للحذيت مع احد",
        "reject"
      ]
    ]
  },
  "accept": {
    "text": "*أنت: اجل! بالتأكيد لما لا. *إنها ليلة حظي",
    "bg": "BarDoor",
    "actor": "$player",
    "voice": "$LuckyNight",
    "choices": [
      [
        "تابع",
        "seat"
      ]
    ]
  },
  "seat": {
    "text": "السيدة المثيرة: رائع ، دعنا نذهب ، أنا جالسة في تلك على الطاولة",
    "bg": "BarInside",
    "actor": "MommyHappy",
    "voice": "MommyLetsHaveASeat",
    "choices": [
      [
        "تابع",
        "table"
      ]
    ]
  },
  "table": {
    "text": "جلستما على الطاولة معًا وتحدثتما قليلاً",
    "bg": "BarInside",
    "choices": [
      [
        "تابع",
        "flirt"
      ]
    ]
  },
  "flirt": {
    "text": "السيدة المثيرة: أنا معجبة بك فعلا ، لديك كلا الجمال والكاريزما",
    "bg": "BarInside",
    "actor": "MommyHappy",
    "voice": "MommyILikeYou",
    "choices": [
      [
        "شكرا لك ، أنت سيدة لطيفة جدا, أنا أيضا معجب بك",
        "flirtback"
      ],
      [
        "حسنًا اسمعي ، أنا هنا فقط لأحتسي مشروبًا ، لست مهتمًا بصنع قصة حب أو أي شيء.",
        "onlydrink"
      ]
    ]
  },
  "flirtback": {
    "text": "أنت: شكرا لك ، أنت سيدة لطيفة جدا, أنا أيضا معجب بك",
    "bg": "BarInside",
    "actor": "$player",
    "voice": "$FlirtBack",
    "choices": [
      [
        "تابع",
        "sweet"
      ]
    ]
  },
  "sweet": {
    "text": "السيدة المثيرة: آه ، ما أحلاك!",
    "bg": "BarInside",
    "actor": "MommyPleased",
    "voice": "MommyHowSweet",
    "choices": [
      [
        "تابع",
        "toilet"
      ]
    ]
  },
  "onlydrink": {
    "text": "أنت: حسنًا اسمعي ، أنا هنا فقط لأحتسي مشروبًا ، لست مهتمًا بصنع قصة حب أو أي شيء.",
    "bg": "BarInside",
    "actor": "$player",
    "voice": "$OnlyDrink",
    "choices": [
      [
        "تابع",
        "notinterested"
      ]
    ]
  },
  "notinterested": {
    "text": "السيدة المثيرة: أغخ! لم أكن معجبتا بك أيها الأحمق الغبي! * ثم تغادر *",
    "bg": "BarInside",
    "actor": "MommyAngry",
    "voice": "MommyIDidntLikeYou",
    "choices": [
      [
        "تابع",
        "gohome"
      ]
    ]
  },
  "reject": {
    "text": "أنت: لا ، شكرًا لك ، لست في مزاج للحذيت مع احد",
    "bg": "BarDoor",
    "actor": "$player",
    "voice": "$NotInTheMood",
    "choices": [
      [
        "تابع",
        "ugly"
      ]
    ]
  },
  "ugly": {
    "text": "السيدة المثيرة: أنا لست مهتمًتا بوجهك القبيح أيضًا!",
    "bg": "BarDoor",
    "actor": "MommyAngry",
    "voice": "MommyYouUgly",
    "choices": [
      [
        "تابع",
        "freeDrink"
      ]
    ]
  },
  "freeDrink": {
    "text": "!أنت: حسنًا ... أنا لست جيدًا مع النساء ولكن على الاقل حصلت على مشروب مجاني",
    "bg": "BarDoor",
    "actor": "$player",
    "voice": "$NotGoodWithLadies",
    "choices": [
      [
        "تابع",
        "home"
      ]
    ]
  },
  "toilet": {
    "text": "السيدة المثيرة: إذا كنت لا تمانع ، سأذهب إلى المرحاض سريعًا وأعود",
    "bg": "BarInside",
    "actor": "MommyNeutral",
    "voice": "MommyToilet",
    "choices": [
      [
        "تابع",
        "stranger"
      ]
    ]
  },
  "stranger": {
    "text": "الرجل الغريب: مرحبًا ، أعلم أن هذا عشوائي ولكن عليك توخي الحذر ، فهذه المرأة خطيرة",
    "bg": "BarInside",
    "actor": "RandomGuy",
    "voice": "RandomGuyWatchout",
    "choices": [
      [
        "من الأفضل أن أخرج من المتاعب",
        "heed"
      ],
      [
        " ماذا؟ أتغار مني؟ سأظل معها",
        "jealous"
      ]
    ]
  },
  "heed": {
    "text": "أنت: أوه ... قد تكون على حق ، من الأفضل أن أخرج من المتاعب",
    "bg": "BarInside",
    "actor": "$player",
    "voice": "$NoTrouble",
    "choices": [
      [
        "تابع",
        "leaveNow"
      ]
    ]
  },
  "leaveNow": {
    "text": "الرجل الغريب: جيد ، اخرج من هنا الآن قبل أن تعود.",
    "bg": "BarInside",
    "actor": "RandomGuy",
    "voice": "RandomGuyGoOutNow",
    "choices": [
      [
        "تابع",
        "run"
      ]
    ]
  },
  "run": {
    "text": "* هذا الرجل يبدو جادًا من الأفضل أن أهرب قبل أن أوقع نفسي في المشاكل *",
    "bg": "BarInside",
    "actor": "$player",
    "choices": [
      [
        "تابع",
        "gohome"
      ]
    ]
  },
  "jealous": {
    "text": "أنت: ماذا؟ أتغار مني؟ سأظل معها",
    "bg": "BarInside",
    "actor": "$player",
    "voice": "$Jealous",
    "choices": [
      [
        "تابع",
        "warned"
      ]
    ]
  },
  "warned": {
    "text": "الرجل الغريب: مهما يكن ، لا تقل أنني لم أحذرك ... إذا استطعت",
    "bg": "BarInside",
    "actor": "RandomGuy",
    "voice": "RandomGuyWarnedYou",
    "choices": [
      [
        "تابع",
        "returned"
      ]
    ]
  },
  "returned": {
    "text": "!السيدة المثيرة: لقد عدت يا عزيزي",
    "bg": "BarInside",
    "actor": "MommyHappy",
    "voice": "MommyHoneyImBack",
    "choices": [
      [
        "تابع",
        "invite"
      ]
    ]
  },
  "invite": {
    "text": "السيدة المثيرة: أنا معجبه بك فعلا ، هل تريد أن تأتي إلى منزلي؟ الجو مظلم في الليل ولا أريد العودة إلى المنزل بنفسي ، لن تدع سيدة مثلي تذهب بمفردها ، أليس كذلك؟",
    "bg": "BarInside",
    "actor": "MommyHappy",
    "voice": "MommyLetsGoBackHome",
    "choices": [
      [
        "أوه هاها ، نعم من الذي سيسمح لسيدة جميلة مثلك بالذهاب بمفردها",
        "escort"
      ],
      [
        "اعتدر أنت لطيفة ، لكن أمي أخبرتني ألا أذهب إلى منازل الغرباء",
        "strangers"
      ]
    ]
  },
  "escort": {
    "text": " أنت: أوه هاها ، نعم من الذي سيسمح لسيدة جميلة مثلك بالذهاب بمفردها",
    "bg": "BarInside",
    "actor": "$player",
    "voice": "$FlirtBack",
    "choices": [
      [
        "تابع",
        "thankyou"
      ]
    ]
  },
  "thankyou": {
    "text": "السيدة المثيرة: أوه ، شكرا جزيلا لك!",
    "bg": "BarInside",
    "actor": "MommyPleased",
    "voice": "MommyThankYou",
    "choices": [
      [
        "تابع",
        "car"
      ]
    ]
  },
  "strangers": {
    "text": " أنت: اعتدر أنت لطيفة ، لكن أمي أخبرتني ألا أذهب إلى منازل الغرباء",
    "bg": "BarInside",
    "actor": "$player",
    "voice": "$NoStrangerHome",
    "choices": [
      [
        "تابع",
        "nofun"
      ]
    ]
  },
  "nofun": {
    "text": "السيدة المثيرة: أوه... أين هو المرح",
    "bg": "BarInside",
    "actor": "MommySad",
    "voice": "MommyWhereIsTheFun",
    "choices": [
      [
        "تابع",
        "needhelp"
      ]
    ]
  },
  "needhelp": {
    "text": "السيدة المثيرة: لكن مهلا ، أحتاج حقًا إلى مساعدتك، نفدت بطارية سيارتي وأحتاج إلى القليل من المساعدة، أرجوووووك",
    "bg": "BarInside",
    "actor": "MommySad",
    "voice": "MommyNeedHelp",
    "choices": [
      [
        "* كم هي مثيرة للشفقة.* نعم بالتأكيد ، لم لا",
        "pathetic"
      ],
      [
        "اابذو لكي كميكانيكي؟",
        "mechanic"
      ]
    ]
  },
  "pathetic": {
    "text": "أنت: * كم هي مثيرة للشفقة.* نعم بالتأكيد ، لم لا",
    "bg": "BarInside",
    "actor": "$player",
    "voice": "$HowPathetic",
    "choices": [
      [
        "تابع",
        "laugh"
      ]
    ]
  },
  "laugh": {
    "text": "السيدة المثيرة: *ضحك* شكرًا عزيزي.",
    "bg": "BarInside",
    "actor": "MommyHappy",
    "voice": "Mommylaughs",
    "choices": [
      [
        "تابع",
        "car"
      ]
    ]
  },
  "mechanic": {
    "text": "أنت: اابذو لكي كميكانيكي؟",
    "bg": "BarInside",
    "actor": "$player",
    "voice": "$Mechanic",
    "choices": [
      [
        "تابع",
        "stupid"
      ]
    ]
  },
  "stupid": {
    "text": "السيدة المثيرة: آخ ، يال الغباء!",
    "bg": "BarInside",
    "actor": "MommyAngry",
    "voice": "MommyWhatAStupid",
    "choices": [
      [
        "تابع",
        "loser"
      ]
    ]
  },
  "loser": {
    "text": "...السيدة المثيرة: يا لك من فاشل",
    "bg": "BarInside",
    "actor": "MommyAngry",
    "voice": "MommyYouLoser",
    "choices": [
      [
        "تابع",
        "gohome"
      ]
    ]
  },
  "car": {
    "text": "السيدة المثيرة: حسنا هل ترى السيارة هناك؟ خذ المفاتيح وحاول تشغيلها من فضلك سأذهب لأخذ شيئًا من صندوق السيارة بسرعة.",
    "bg": "InsideCar",
    "voice": "MommySomethingFromTheTrunk",
    "choices": [
      [
        "تابع",
        "knife"
      ]
    ]
  },
  "knife": {
    "text": "*السيدة المثيرة: *سحبت سكينًا حادًا جدًا واقتربت منك",
    "bg": "InsideCar",
    "actor": "MommyAngry",
    "voice": "NarratorKnife",
    "choices": [
      [
        "تابع",
        "whatknife"
      ]
    ]
  },
  "whatknife": {
    "text": "أنت: واه, ماذا تفعلين بهذا السكين ؟؟",
    "bg": "InsideCar",
    "actor": "$player",
    "voice": "$WhatKnife",
    "choices": [
      [
        "تابع",
        "$outcome"
      ]
    ]
  },
  "rescued": {
    "text": "الرجل المتشرد: قلت لك انني سأرد لك الجميل يوما ما",
    "bg": "InsideCar",
    "actor": "HomelessMan",
    "voice": "HomelessManEnding1",
    "choices": [
      [
        "تابع",
        "youagain"
      ]
    ]
  },
  "youagain": {
    "text": "أنت: أوه ، أنت مرة أخرى ، شكرًا لإنقاذ حياتي",
    "bg": "InsideCar",
    "actor": "$player",
    "voice": "$YouAgain",
    "choices": [
      [
        "تابع",
        "homelesslaugh"
      ]
    ]
  },
  "homelesslaugh": {
    "text": "الرجل المتشرد: *يضحك بجنون*",
    "bg": "InsideCar",
    "actor": "HomelessMan",
    "voice": "HomelessManEnding2",
    "choices": [
      [
        "تابع",
        "life"
      ]
    ]
  },
  "gohome": {
    "text": "",
    "bg": "NightOutSide1",
    "actor": "$player",
    "voice": "$GoHome",
    "choices": [
      [
        "تابع",
        "home"
      ]
    ]
  },
  "home": {
    "text": "",
    "bg": "BackHomeEnding",
    "ending": "نهاية العودة إلى المنزل",
    "music": "BitchlessEndingMusic",
    "actor": "BitchlessEndingTitle",
    "voice": "NarratorBitchlessEnding"
  },
  "life": {
    "text": "",
    "bg": "EndingLife",
    "ending": "نهاية النجاة",
    "music": "LifeEndingMusic",
    "actor": "LifeEndingTitle",
    "voice": "NarratorLifeEnding"
  },
  "death": {
    "text": "",
    "bg": "InsideCar",
    "ending": "نهاية الموت",
    "music": "DeathEndingMusic",
    "actor": "DeathEndingTitle",
    "voice": "NarratorDeathEnding"
  }
};
let selectedPlayer = 1;
let helpedHomeless = false;
const availableVoices = new Set(["Player3YouAgain", "HomelessManEnding1", "Player1Quote", "Player5WhatKnife", "Player5LuckyNight", "Player5GoHome", "MainMenuMusic", "Player3Bored", "Player5NotGoodWithLadies", "Player1HowPathetic", "Player5YouAgain", "Player5FlirtBack", "Player3GiveMoney", "Player5GiveMoney", "CarStartUp", "MommyHowSweet", "MommyToilet", "NarratorLifeEnding", "Player3Quote", "Player1OnlyDrink", "Player2Mechanic", "Player5NoMoney", "Player3NoTrouble", "HomelessManEnding2", "Player3HowPathetic", "MommyHoneyImBack", "Player5OnlyDrink", "Player2HowPathetic", "Player3Jealous", "Player2NotGoodWithLadies", "MommyHaveADrink", "Player1GoHome", "NarratorBarDoor", "NarratorFlirt", "AmongusKill", "Player4Quote", "Player1LuckyNight", "Player1NoStrangerHome", "Player3NoStrangerHome", "Player5Jealous", "MommyILikeYou", "RandomGuyWarnedYou", "Player3OnlyDrink", "Player1WhatKnife", "MommyIDidntLikeYou", "Player5Bored", "Player2NoMoney", "Player5Quote", "HomelessManAngry", "KnifeSlice", "Player2NoTrouble", "Player3NotGoodWithLadies", "Player5NoStrangerHome", "NarratorOpening", "Player2GiveMoney", "NarratorDeathEnding", "NarratorHomeless", "RandomGuyGoOutNow", "Player1NoTrouble", "OptionClicked", "MommyWhatAStupid", "HitSound", "MommySomethingFromTheTrunk", "Mommylaughs", "Player2Bored", "Player2LuckyNight", "HomelessManThanks", "Player2NoStrangerHome", "NarratorKnife", "Player1NotInTheMood", "BitchlessEndingMusic", "DeathEndingMusic", "Player2NotInTheMood", "Player1Bored", "Player2OnlyDrink", "Player1NoMoney", "MommyThankYou", "MommyYouUgly", "Player2GoHome", "HomelessManHello", "Player2Quote", "NarratorBitchlessEnding", "ImposterSound", "MommyLetsGoBackHome", "Player1YouAgain", "Player3Mechanic", "Player5HowPathetic", "Player1Jealous", "MommyYouLoser", "EchoesSkullgirls", "Player5Mechanic", "OpeningMusic", "BackButton", "MommyNeedHelp", "OptionSelected", "Player3FlirtBack", "Player3LuckyNight", "MommyLetsHaveASeat", "Player3GoHome", "Player5NotInTheMood", "MommyStrangers", "Player2WhatKnife", "Player5NoTrouble", "MommyWhereIsTheFun", "Player2Jealous", "Player2YouAgain", "Player3NotInTheMood", "Player3WhatKnife", "Player3NoMoney", "Player1FlirtBack", "Player1NotGoodWithLadies", "Player1Mechanic", "Player2FlirtBack", "Player1GiveMoney", "LifeEndingMusic", "RandomGuyWatchout"]);
const gameDialog = byId("game-dialog");
const gameChoices = byId("game-choices");
const gameAudio = new Map();
let gameVoice;
let gameMusic;
let stopWaitingForVoice = () => {};
let gameSound = true;

function getGameAudio(name) {
  if (!gameAudio.has(name)) {
    const audio = new Audio();
    audio.preload = "auto";
    audio.src = "./game/" + name + ".mp3";
    gameAudio.set(name, audio);
  }
  return gameAudio.get(name);
}

function startGameMusic(name) {
  gameMusic?.pause();
  gameMusic = getGameAudio(name);
  gameMusic.currentTime = 0;
  gameMusic.loop = true;
  gameMusic.volume = 1;
  gameMusic.muted = !gameSound;
  playMedia(gameMusic, () => {});
}

function sceneVoice(scene) {
  const voice = scene?.voice;
  return voice?.startsWith("$") ? "Player" + selectedPlayer + voice.slice(1) : voice;
}

function gameScene(id) {
  stopWaitingForVoice();
  gameVoice?.pause();
  gameVoice = undefined;
  if (id === "$outcome") id = helpedHomeless ? "rescued" : "death";
  const scene = story[id];
  if (scene.reset) helpedHomeless = false;
  if (scene.player) selectedPlayer = scene.player;
  if (typeof scene.helped === "boolean") helpedHomeless = scene.helped;
  if (id === "menu") startGameMusic("MainMenuMusic");
  if (scene.music) startGameMusic(scene.music);

  byId("game-stage").style.backgroundImage = 'url("./game/' + scene.bg + '.webp")';
  const art = byId("game-character");
  const actor = scene.actor === "$player" ? "Player" + selectedPlayer : scene.actor;
  art.hidden = !actor;
  if (actor) art.src = "./game/" + actor + ".webp";
  art.classList.toggle("game-title", id === "menu" || Boolean(scene.ending));
  byId("game-ending").textContent = scene.ending || "";
  byId("game-text").textContent = scene.text || "";
  replaceContents(gameChoices);

  const choices = scene.choices || [["عاود اللعب", "menu"]];
  function showChoices() {
    for (const [label, next] of choices) {
      const button = document.createElement("button");
      button.type = "button";
      button.textContent = label;
      button.addEventListener("click", () => gameScene(next));
      gameChoices.append(button);
    }
    gameChoices.firstElementChild.focus({preventScroll: true});
  }

  const voice = sceneVoice(scene);
  if (availableVoices.has(voice)) {
    const voiceAudio = getGameAudio(voice);
    gameVoice = voiceAudio;
    voiceAudio.currentTime = 0;
    voiceAudio.muted = !gameSound;
    let waiting = true;
    let stalledTimer;
    function stopWaiting() {
      waiting = false;
      clearTimeout(stalledTimer);
      voiceAudio.removeEventListener("ended", finishVoice);
      voiceAudio.removeEventListener("error", finishVoice);
      voiceAudio.removeEventListener("waiting", waitForPlayback);
      voiceAudio.removeEventListener("playing", clearStall);
    }
    function finishVoice() {
      if (!waiting || !gameDialog.hasAttribute("open")) return;
      stopWaiting();
      voiceAudio.pause();
      showChoices();
    }
    function clearStall() {
      clearTimeout(stalledTimer);
    }
    function waitForPlayback() {
      clearStall();
      stalledTimer = setTimeout(finishVoice, 8000);
    }
    stopWaitingForVoice = stopWaiting;
    voiceAudio.addEventListener("ended", finishVoice);
    voiceAudio.addEventListener("error", finishVoice);
    voiceAudio.addEventListener("waiting", waitForPlayback);
    voiceAudio.addEventListener("playing", clearStall);
    waitForPlayback();
    playMedia(voiceAudio, finishVoice);
  } else {
    showChoices();
  }

  for (const [, next] of choices) {
    const nextScene = story[next === "$outcome" ? (helpedHomeless ? "rescued" : "death") : next];
    const nextVoice = sceneVoice(nextScene);
    if (availableVoices.has(nextVoice)) getGameAudio(nextVoice);
    if (nextScene?.music) getGameAudio(nextScene.music);
  }
}

byId("game-sound").addEventListener("click", () => {
  gameSound = !gameSound;
  if (gameVoice) gameVoice.muted = !gameSound;
  if (gameMusic) gameMusic.muted = !gameSound;
  const button = byId("game-sound");
  const label = gameSound ? "كتم الصوت" : "تشغيل الصوت";
  button.toggleAttribute("data-muted", !gameSound);
  button.setAttribute("aria-label", label);
  button.title = label;
});
function finishGame() {
  document.body.classList.remove("game-open");
  stopWaitingForVoice();
  gameVoice?.pause();
  gameMusic?.pause();
  byId("game-open").focus({preventScroll: true});
  syncArchiveMusic();
}

function closeGame() {
  if (!gameDialog.hasAttribute("open")) return;
  if (!gameDialog.hasAttribute("data-fallback")) {
    gameDialog.close();
    return;
  }
  gameDialog.removeAttribute("open");
  gameDialog.removeAttribute("data-fallback");
  finishGame();
}

gameDialog.addEventListener("close", finishGame);
byId("game-close").addEventListener("click", closeGame);

function pauseVideoForAction() {
  // Cancel a delayed desktop single-tap so it cannot restart the video after leaving.
  clearTimeout(desktopClickTimer);
  player.pause();
}
byId("game-open").addEventListener("click", () => {
  if (gameDialog.hasAttribute("open")) return;
  pauseVideoForAction();
  if (player.webkitDisplayingFullscreen) player.webkitExitFullscreen?.();
  try {
    gameDialog.showModal();
  } catch {
    gameDialog.setAttribute("open", "");
    gameDialog.setAttribute("data-fallback", "");
  }
  document.body.classList.add("game-open");
  syncArchiveMusic();
  gameScene("menu");
  getGameAudio("OpeningMusic");
  getGameAudio("NarratorOpening");
});

const archiveSongs = [
  {title: "كل الأحزان تنجلي – حاتم", file: "al-ahzan"},
  {title: "قناص المدينة – أيمن وكوثر وهناء", file: "city-hunter"},
  {title: "فارسات الليل – كوثر وهناء", file: "night-riders"},
  {title: "إيروكا – لن أعود للوراء", file: "eureka"},
  {title: "هكذا هي الحياة – نهيلة", file: "life"},
  {title: "أبطال الديجيتال - يحيى، أيمن، وئام و نهيلة", file: "digimon-mof"},
  {title: "يحيى بنشليخة الأسطورة", file: "yahya-song"},
  {title: "بليزين تينز - سبيستون", file: "blazing-teens"}
];
const archiveAudio = byId("archive-audio");
function setArchiveMediaMetadata(title) {
  if (!("mediaSession" in navigator) || typeof window.MediaMetadata !== "function") return;
  try {
    navigator.mediaSession.metadata = new MediaMetadata({
      title: title || "MOF Archive",
      artist: "MOF Archive",
      artwork: [{src: new URL("./music/notification-art.jpg", document.baseURI).href, sizes:"512x512", type:"image/jpeg"}]
    });
  } catch (_) {}
}
for (const eventName of ["play", "playing"]) {
  archiveAudio.addEventListener(eventName, () => {
    if (currentSong && !videoIsPlaying() && !archiveAudio.paused) setArchiveMediaMetadata(currentSong.title);
  });
  player.addEventListener(eventName, () => {
    if (!player.paused && !player.hidden) setArchiveMediaMetadata(player.getAttribute("aria-label"));
  });
}
const musicToggle = byId("music-toggle");
const musicTitle = byId("music-title");
const musicTitleInner = musicTitle.querySelector(".music-title-inner");
document.addEventListener("gesturestart", event => event.preventDefault(), {passive:false});
document.addEventListener("touchmove", event => {
  if (event.touches.length > 1) event.preventDefault();
}, {passive:false});
const musicPanel = document.querySelector(".archive-music");
const musicDock = document.createElement("div");
musicDock.className = "music-dock";
document.querySelector(".main").append(musicDock);
function measureMusicTitle() {
  musicTitleInner.style.fontSize = "";
  const available = Math.max(1, musicTitle.clientWidth - 4);
  const natural = musicTitleInner.scrollWidth;
  if (natural > available) {
    const base = parseFloat(getComputedStyle(musicTitleInner).fontSize);
    musicTitleInner.style.fontSize = Math.max(8, base * available / natural) + "px";
  }
}
function placeMusicPanel() {
  if (mobileView.matches) musicDock.append(musicPanel);
  else document.querySelector(".foot .bar").insertBefore(musicPanel, byId("facebook-page"));
  requestAnimationFrame(measureMusicTitle);
}
observeMediaQuery(mobileView, placeMusicPanel);
window.addEventListener("resize", measureMusicTitle);
placeMusicPanel();
const spectrumBars = document.querySelectorAll(".music-spectrum span");
const spectrumMotion = matchMedia("(prefers-reduced-motion: reduce)");
let spectrumFrame;
const archiveMusicVolume = .3;
const archiveMusicFadeMs = 1600;
archiveAudio.volume = archiveMusicVolume;
let resumeWithFade = false;
let fadeOnPlaying = false;
let fadeFrame;
let songQueue = [];
let currentSong;
let archiveMusicEnabled = false;
let archiveMusicUnlocked = false;
let archiveMusicNeedsGesture = false;
let mobilePageActive = true;
let externalMediaAway = false;
let mobileFocusObserved = document.hasFocus();

function selectNextSong() {
  if (!songQueue.length) {
    songQueue = [...archiveSongs];
    for (let i = songQueue.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [songQueue[i], songQueue[j]] = [songQueue[j], songQueue[i]];
    }
    if (songQueue[0] === currentSong) songQueue.push(songQueue.shift());
  }
  currentSong = songQueue.shift();
  archiveAudio.src = "./music/" + currentSong.file + ".mp3";
  musicTitle.querySelectorAll(".music-title-old").forEach(node => node.remove());
  const previousTitle = musicTitleInner.textContent;
  const animateTitle = !!previousTitle && previousTitle !== "مشغّل الموسيقى";
  if (animateTitle) {
    const old = document.createElement("span");
    old.className = "music-title-old";
    old.textContent = previousTitle;
    old.style.fontSize = getComputedStyle(musicTitleInner).fontSize;
    musicTitle.append(old);
    const animation = animateIfSupported(old, [{transform:"translateY(0)",opacity:1},{transform:"translateY(120%)",opacity:0}], {duration:520,easing:"ease-in-out"});
    if (animation) animation.onfinish = () => old.remove();
    else old.remove();
  }
  musicTitleInner.textContent = currentSong.title;
  musicTitle.title = currentSong.title;
  requestAnimationFrame(measureMusicTitle);
  if (animateTitle) animateIfSupported(musicTitleInner, [{transform:"translateY(-120%)",opacity:0},{transform:"translateY(0)",opacity:1}], {duration:600,easing:"cubic-bezier(.22,1,.36,1)"});
}

function videoIsPlaying() {
  return !player.paused && !player.ended;
}

function syncArchiveMusic() {
  const interrupted = externalMediaAway || gameDialog.hasAttribute("open") || videoIsPlaying();
  if (interrupted && archiveMusicUnlocked && archiveMusicEnabled) resumeWithFade = true;
  if (!archiveMusicUnlocked || !archiveMusicEnabled || interrupted || (mobileView.matches && (!mobilePageActive || document.hidden))) {
    cancelAnimationFrame(fadeFrame);
    fadeOnPlaying = false;
    archiveAudio.pause();
    return;
  }
  if (!archiveAudio.paused) return;
  fadeOnPlaying = resumeWithFade;
  archiveAudio.volume = fadeOnPlaying ? 0 : archiveMusicVolume;
  playMedia(archiveAudio, (error) => {
    if (error?.name === "NotAllowedError" && archiveMusicEnabled && !videoIsPlaying() && !gameDialog.hasAttribute("open") && mobilePageActive && !document.hidden) {
      archiveMusicNeedsGesture = true;
      updateMusicButton();
    }
  });
}

archiveAudio.addEventListener("playing", () => {
  if (externalMediaAway) {
    archiveAudio.pause();
    return;
  }
  if (mobileView.matches && (!mobilePageActive || document.hidden || (mobileFocusObserved && !document.hasFocus()))) {
    archiveAudio.muted = true;
    archiveAudio.pause();
    return;
  }
  archiveMusicNeedsGesture = false;
  updateMusicButton();
  if (!fadeOnPlaying) return;
  fadeOnPlaying = false;
  resumeWithFade = false;
  const startedAt = performance.now();
  function fadeIn(now) {
    if (archiveAudio.paused) return;
    const progress = Math.max(0, Math.min(1, (now - startedAt) / archiveMusicFadeMs));
    archiveAudio.volume = archiveMusicVolume * progress;
    if (progress < 1) fadeFrame = requestAnimationFrame(fadeIn);
  }
  fadeFrame = requestAnimationFrame(fadeIn);
});

function updateMusicButton() {
  const playing = !archiveAudio.paused && !archiveAudio.ended;
  const label = playing ? "إيقاف الموسيقى مؤقتاً" : archiveMusicNeedsGesture ? "اضغط لتشغيل الموسيقى" : "تشغيل الموسيقى";
  musicToggle.setAttribute("aria-label", label);
  musicToggle.title = label;

  byId("music-toggle-icon").setAttribute("d", playing ? "M6 4h4v16H6zm8 0h4v16h-4z" : "M7 4v16l13-8z");
}
for (const event of ["play", "pause", "ended"]) {
  archiveAudio.addEventListener(event, updateMusicButton);
}
// Use the actual frequency levels of each bundled song, indexed by its playback time.
function drawSpectrum() {
  const spectrum = window.archiveSpectrum?.[currentSong?.file];
  if (!spectrum || archiveAudio.paused || spectrumMotion.matches) return;
  const sample = archiveAudio.currentTime * 16;
  const last = spectrum.length / spectrumBars.length - 1;
  const index = Math.min(last, Math.floor(sample));
  const next = Math.min(last, index + 1);
  const fraction = sample % 1;
  spectrumBars.forEach((bar, band) => {
    const a = spectrum.charCodeAt(index * spectrumBars.length + band) - 65;
    const b = spectrum.charCodeAt(next * spectrumBars.length + band) - 65;
    bar.style.setProperty("--level", .15 + .85 * (a + (b - a) * fraction) / 25);
  });
  spectrumFrame = requestAnimationFrame(drawSpectrum);
}

function stopSpectrum() {
  cancelAnimationFrame(spectrumFrame);
  spectrumBars.forEach(bar => bar.style.removeProperty("--level"));
}

archiveAudio.addEventListener("playing", () => {
  stopSpectrum();
  drawSpectrum();
});
for (const event of ["pause", "waiting", "ended", "emptied"]) {
  archiveAudio.addEventListener(event, stopSpectrum);
}

musicToggle.addEventListener("click", () => {
  if (gameDialog.hasAttribute("open") || videoIsPlaying()) return;
  if (mobileView.matches && (!mobilePageActive || archiveAudio.muted)) {
    mobilePageActive = true;
    mobileFocusObserved = document.hasFocus();
    archiveAudio.muted = false;
    archiveMusicEnabled = true;
    syncArchiveMusic();
    return;
  }
  archiveMusicEnabled = archiveAudio.paused;
  if (!archiveMusicEnabled) resumeWithFade = false;
  syncArchiveMusic();
});
// Some mobile browsers reject the first play request even after entering.
// Retry only after another explicit tap; respect the user's pause choice.
document.addEventListener("click", (event) => {
  if (event.target.closest("#music-toggle") || !archiveMusicNeedsGesture) return;
  if (archiveMusicEnabled && !videoIsPlaying() && !gameDialog.hasAttribute("open")) syncArchiveMusic();
});
function advanceArchiveMusic() {
  cancelAnimationFrame(fadeFrame);
  selectNextSong();
  syncArchiveMusic();
}
archiveAudio.addEventListener("ended", advanceArchiveMusic);
if (mobileView.matches) {
  function suspendMobileMusic() {
    mobilePageActive = false;
    archiveAudio.muted = true;
    archiveAudio.pause();
    gameMusic?.pause();
    gameVoice?.pause();
  }
  function restoreMobileMusic() {
    mobilePageActive = true;
    mobileFocusObserved = document.hasFocus();
    if (!document.hidden) {
      archiveAudio.muted = false;
      syncArchiveMusic();
    }
  }
  function resumeAfterMobileTap(event) {
    if (document.hidden) return;
    if (event.target.closest("#music-toggle")) return;
    if (!mobilePageActive || archiveAudio.muted) restoreMobileMusic();
    else if (archiveMusicEnabled && archiveAudio.paused && !videoIsPlaying() && !gameDialog.hasAttribute("open") && !event.target.closest("#music-toggle, #player-tools, #player, .episode")) syncArchiveMusic();
  }
  document.addEventListener("pointerdown", resumeAfterMobileTap, {capture:true});
  document.addEventListener("touchstart", resumeAfterMobileTap, {capture:true,passive:true});
  document.addEventListener("click", resumeAfterMobileTap);
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) suspendMobileMusic();
    else restoreMobileMusic();
  });
  window.addEventListener("pagehide", suspendMobileMusic);
  window.addEventListener("pageshow", restoreMobileMusic);
  window.addEventListener("blur", suspendMobileMusic);
  window.addEventListener("focus", restoreMobileMusic);
  window.addEventListener("beforeunload", suspendMobileMusic);
  window.addEventListener("unload", suspendMobileMusic);
  document.addEventListener("freeze", suspendMobileMusic);
  setInterval(() => {
    if (document.hasFocus()) mobileFocusObserved = true;
    if (document.hidden || (mobileFocusObserved && !document.hasFocus())) {
      if (mobilePageActive || !archiveAudio.paused) suspendMobileMusic();
    }
  }, 800);
}
function leaveForExternalMedia() {
  externalMediaAway = true;
  pauseVideoForAction();
  syncArchiveMusic();
}
for (const id of ["spotify-link", "youtube-link"]) {
  const link = byId(id);
  link.addEventListener("click", leaveForExternalMedia);
  link.addEventListener("auxclick", event => {
    if (event.button === 1) leaveForExternalMedia();
  });
}
function resumeArchiveAfterExternalMedia() {
  if (!externalMediaAway || document.hidden || !document.hasFocus()) return;
  externalMediaAway = false;
  // Restore music preferences on return, but never restart a video automatically.
  syncArchiveMusic();
}
window.addEventListener("focus", resumeArchiveAfterExternalMedia);
window.addEventListener("pageshow", resumeArchiveAfterExternalMedia);
document.addEventListener("visibilitychange", resumeArchiveAfterExternalMedia);
document.addEventListener("pointerdown", resumeArchiveAfterExternalMedia);
document.addEventListener("touchstart", resumeArchiveAfterExternalMedia, {passive:true});
document.addEventListener("keydown", resumeArchiveAfterExternalMedia);
for (const event of ["play", "pause", "ended", "emptied"]) {
  player.addEventListener(event, syncArchiveMusic);
}

function clearPlayer() {
  clearTimeout(desktopClickTimer);
  clearStartNote();
  introEnd = 0;
  pendingIntroJump = 0;
  resetIntroJump();
  replayButton.hidden = true;
  selectedDuration = 0;
  if (playerScreen.classList.contains("is-expanded")) exitPlayerFullscreen().catch(() => {});
  byId("game-open").hidden = true;
  byId("spotify-link").hidden = true;
  byId("youtube-link").hidden = true;
  playerScreen.closest(".screen-shell").classList.remove("spotify-active", "game-active", "youtube-active");
  closeGame();
  delete player.dataset.forcePortrait;
  player.hidden = true;
  playerTools.hidden = true;
  player.preload = "none";
  if (player.hasAttribute("src")) {
    player.pause();
    player.removeAttribute("src");
    player.load();
  }
  syncArchiveMusic();
  playerError.hidden = true;
  screenMessage.hidden = false;
}

function mobileVideoSource(source) {
  // Preserve the original MP4's seek index and image quality on mobile.
  return source;
}

function renderPlaylist(videos, collectionId) {
  replaceContents(playlist);
  playlist.scrollTop = 0;
  byId("video-count").textContent = videos.length + (videos.length === 1 ? " video" : " videos");
  byId("playlist-empty").hidden = videos.length > 0;
  byId("screen-label").textContent = videos.length ? "Select a video" : "No videos yet";

  function addEpisode(video, index, destination) {
    const item = document.createElement("li");
    const button = document.createElement("button");
    button.type = "button";
    button.className = "episode";
    button.dataset.src = video.src;
    button.setAttribute("aria-pressed", "false");
    const label = document.createElement("span");
    label.textContent = video.title || "Video " + (index + 1);
    label.title = label.textContent;
    label.dir = "auto";
    if (/[\u0600-\u06ff]/.test(label.textContent)) label.lang = "ar";
    button.append(label);
    if (video.duration) {
      const duration = document.createElement("span");
      duration.className = "duration";
      duration.textContent = video.duration;
      button.append(duration);
    }
    button.addEventListener("click", () => {
      playlist.querySelector('[aria-pressed="true"]')?.setAttribute("aria-pressed", "false");
      button.setAttribute("aria-pressed", "true");
      playerError.hidden = true;
      replayButton.hidden = true;
      screenMessage.hidden = true;
      player.hidden = false;
      playerTools.hidden = false;
      emptyPanorama();showTools();
      const gameButton = byId("game-open");
      gameButton.hidden = video.title !== "DUB 2022 - TEAM 2";
      playerScreen.closest(".screen-shell").classList.toggle("game-active", !gameButton.hidden);
      const spotifyLink = byId("spotify-link");
      spotifyLink.hidden = video.title !== "كفاح روح";
      playerScreen.closest(".screen-shell").classList.toggle("spotify-active", !spotifyLink.hidden);
      spotifyLink.target = mobileView.matches ? "_self" : "_blank";
      const youtubeLink = byId("youtube-link");
      youtubeLink.hidden = video.title !== "أفضل 5 أفلام موسيقية";
      playerScreen.closest(".screen-shell").classList.toggle("youtube-active", !youtubeLink.hidden);
      youtubeLink.target = mobileView.matches ? "_self" : "_blank";
      player.setAttribute("aria-label", label.textContent);
      selectedDuration = video.duration
        ? video.duration.split(":").reduce((seconds, unit) => seconds * 60 + Number(unit), 0)
        : 0;
      lastEdgeTap = 0;
      consecutiveEdgeTaps = 0;
      lastTapSide = "";
      pendingSkipSeconds = 0;
      skipHint.classList.remove("visible");
      lastSeekValue = -1;
      resetIntroJump();
      introEnd = Number(video.introEnd) || 0;
      introJumpLabel.textContent = collectionId === "news" ? "بداية الأخبار" : "إنطلاق اللايف";
      pendingIntroJump = 0;
      clearStartNote();
      pendingStartNote = video.startNote || "";
      // Metadata is requested only for the selected video (never the playlist).
      player.preload = "metadata";
      player.dataset.forcePortrait = video.title === "CUISINE 5" ? "true" : "false";
      player.dataset.originalSrc = video.src;
      player.src = mobileVideoSource(video.src);
      focusPlaybackSurface();
      syncPlayer();
      playMedia(player, () => {
        // If autoplay is restricted, the play button stays available.
      });
    });
    item.append(button);
    destination.append(item);
  }

  if (collectionId !== "dub") {
    videos.forEach((video, index) => addEpisode(video, index, playlist));
    return;
  }

  // Keep chronological groups and the existing 2022 PRIMES/FINALS structure.
  for (const yearNumber of [2019, 2020, 2021, 2022]) {
    const prefix = "DUB " + yearNumber + " - ";
    const yearVideos = videos.filter(video => video.title.startsWith(prefix));
    if (!yearVideos.length) continue;
    const item = document.createElement("li");
    item.className = "dub-group";
    const year = document.createElement("details");
    const title = document.createElement("summary");
    title.textContent = "MOF DUB " + yearNumber;
    year.append(title);
    if (yearNumber === 2022) {
      for (const [group, subPrefix] of [["PRIMES", "PRIME "], ["FINALS", "TEAM "]]) {
        const details = document.createElement("details");
        const summary = document.createElement("summary");
        const list = document.createElement("ol");
        summary.textContent = group;
        details.append(summary, list);
        yearVideos.filter(video => video.title.startsWith(prefix + subPrefix))
          .forEach(video => addEpisode(video, videos.indexOf(video), list));
        year.append(details);
      }
    } else {
      const list = document.createElement("ol");
      yearVideos.forEach(video => addEpisode(video, videos.indexOf(video), list));
      year.append(list);
    }
    item.append(year);
    playlist.append(item);
  }

}

function renderRoute(moveFocus) {
  if(document.body.classList.contains("intro")) return;
  emptyPanorama();
  const [rawRoute, requested] = location.hash.slice(1).split("/");
  const route = rawRoute === "messenger-suff" ? "messenger-stuff" : rawRoute;
  const index = collections.findIndex((collection) => collection.id === route);
  const collection = route === "deep-web" ? secretCollection : collections[index];
  if (!collection) fallbackWorkEntry = false;
  clearPlayer();
  document.body.classList.toggle("has-work", Boolean(collection));
  document.body.classList.toggle("deep-web", collection === secretCollection);
  document.body.classList.toggle("messenger-page", collection?.id === "messenger-stuff");
  byId("messenger-credit").hidden = collection?.id !== "messenger-stuff";
  document.body.style.setProperty("--studio-tone", collection?.tone || "#ff9d60");
  document.body.style.setProperty("--studio-wash", collection?.wash || "#78442d");
  home.hidden = Boolean(collection);
  syncPreviews();
  collectionView.hidden = !collection;
  document.title = collection ? collection.label + " | MOF Archive" : "MOF Archive";

  if (collection) {
    const titleText = document.createElement("span");
    titleText.className = "title-text";
    titleText.textContent = collection.title || collection.label;
    sectionTitle.lang = /[\u0600-\u06ff]/.test(titleText.textContent) ? "ar" : "en";
    sectionTitle.dir = sectionTitle.lang === "ar" ? "rtl" : "ltr";
    const titleIcon = collection === secretCollection ? document.createElementNS(svgNS,"svg") : tiles[index].querySelector("svg").cloneNode(true);
    if (collection === secretCollection) {
      titleIcon.setAttribute("viewBox","0 0 24 24");
      titleIcon.innerHTML = '<path d="M7.5 10V7a4.5 4.5 0 0 1 9 0v3" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><rect x="4.5" y="10" width="15" height="11.7" rx="3.3" fill="currentColor" fill-opacity=".13" stroke="currentColor" stroke-width="1.7"/><circle cx="12" cy="14.9" r="1.45" fill="currentColor"/><path d="M12 16v2.1" stroke="currentColor" stroke-width="1.45" stroke-linecap="round"/>';
    }
    titleIcon.setAttribute("aria-hidden", "true");
    replaceContents(sectionTitle, titleIcon, titleText);
    renderPlaylist(collection.videos.filter((video) => typeof video.src === "string" && video.src.trim()), collection.id);
    const chosen=collection.videos[Number(requested)-1];
    if(chosen){
      const button=Array.from(playlist.querySelectorAll(".episode")).find(item=>item.dataset.src===chosen.src);
      for(let parent=button?.parentElement;parent && parent!==playlist;parent=parent.parentElement){
        if(parent.tagName==="DETAILS")parent.open=true;
      }
      button?.click();
    } else if (collection !== secretCollection && collection.id !== "messenger-stuff") drawPanorama(collection);
    if (typeof collectionView.getAnimations === "function") collectionView.getAnimations().forEach((animation) => animation.cancel());
    if (!mobileView.matches && collection !== secretCollection && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
      animateIfSupported(collectionView, [{ opacity: 0, transform: "translateY(10px)" }, { opacity: 1, transform: "translateY(0)" }], { duration: 360, easing: "ease-out" });
    }
    window.scrollTo(0, 0);
    if (moveFocus && !player.hidden) focusPlaybackSurface();
    else if (moveFocus) sectionTitle.focus({ preventScroll: true });
    return;
  }

  if (route === "collections") {
    byId("collections").scrollIntoView({ behavior: moveFocus && !matchMedia("(prefers-reduced-motion: reduce)").matches ? "smooth" : "auto" });
    if (moveFocus) byId("directory-title").focus({ preventScroll: true });
  } else {
    window.scrollTo(0, 0);
    if (moveFocus) document.querySelector(".archive-banner").focus({ preventScroll: true });
  }
}

player.addEventListener("error", () => {
  if (!player.hasAttribute("src")) return;
  const original = player.dataset.originalSrc;
  if (original && player.getAttribute("src") !== original) {
    const position = player.currentTime;
    player.src = original;
    if (position > 0) player.currentTime = position;
    playMedia(player, () => {});
    return;
  }
  playerError.textContent = "This video could not be loaded. Check its link or choose another video.";
  playerError.hidden = false;
});
document.querySelector(".explore").addEventListener("click", (event) => {
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  if (location.hash !== "#collections") {
    if (mobileView.matches) writeArchiveRoute("#collections", {mofHome:true}, true);
    else writeArchiveRoute("#collections", null);
  }
  byId("directory-title").focus({preventScroll: true});
  byId("collections").scrollIntoView({
    behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth"
  });
});
function normalizedSearchCode(value) {
  const text = typeof value.normalize === "function" ? value.normalize("NFKC") : value;
  return text.replace(/[\u0660-\u0669\u06f0-\u06f9\uff10-\uff19]/g, digit => {
    const point = digit.charCodeAt(0);
    return String(point - (point <= 0x0669 ? 0x0660 : point <= 0x06f9 ? 0x06f0 : 0xff10));
  }).replace(/[\s\u061c\u200b-\u200f\u202a-\u202e\u2060-\u206f\ufeff]/g, "");
}
let openingSecret = false;
let lastSearchValue = search.value;
let searchWatcher = null;
function openSecretIfMatched() {
  if (openingSecret || home.hidden || document.body.classList.contains("intro")) return false;
  if (normalizedSearchCode(search.value) === "201527") {
    openingSecret = true;
    try {
      ++searchTransition;
      search.value = "";
      lastSearchValue = "";
      search.blur();
      links.hidden = false;
      byId("video-hits").hidden = true;
      replaceContents(byId("video-hits"));
      byId("no-results").hidden = true;
      const written = writeArchiveRoute("#deep-web", mobileView.matches ? {mofWork:true} : null,
        mobileView.matches && (fallbackWorkEntry || Boolean(history.state && history.state.mofWork)));
      if (written) renderRoute(true);
      return true;
    } finally { openingSecret = false; }
  }
  return false;
}
function checkSearchValue() {
  if (openingSecret || home.hidden) return;
  if (openSecretIfMatched()) return;
  if (search.value !== lastSearchValue) {
    lastSearchValue = search.value;
    filterCollections();
  }
}
for (const eventName of ["input", "keyup", "change", "search", "compositionend"]) {
  search.addEventListener(eventName, checkSearchValue);
}
for (const eventName of ["beforeinput", "paste", "drop"]) {
  search.addEventListener(eventName, () => setTimeout(checkSearchValue, 0));
}
search.addEventListener("keydown", event => {
  if (event.key === "Enter" && openSecretIfMatched()) event.preventDefault();
});
// A focused field can change without an input event in some mobile WebViews.
search.addEventListener("focus", () => {
  clearInterval(searchWatcher);
  searchWatcher = setInterval(checkSearchValue, 120);
});
search.addEventListener("blur", () => {
  clearInterval(searchWatcher);
  searchWatcher = null;
  checkSearchValue();
});
document.querySelector(".back").addEventListener("click", () => {
  // Resume while the tap is still active; the hashchange arrives later.
  player.pause();
  syncArchiveMusic();
});
document.addEventListener("click", (event) => {
  if (!mobileView.matches || document.body.classList.contains("intro") || event.defaultPrevented) return;
  const link = event.target.closest?.('a[href^="#"]');
  if (!link) return;
  const destination = link.getAttribute("href");
  if (!destination || destination === location.hash) return;
  const collectionId = destination.slice(1).split("/")[0];
  const isWork = collectionId === "deep-web" || collectionId === "messenger-suff" || collections.some(collection => collection.id === collectionId);
  if (!isWork && destination !== "#collections" && destination !== "#home") return;
  event.preventDefault();
  const workEntry = fallbackWorkEntry || Boolean(history.state && history.state.mofWork);
  if (isWork) {
    if (writeArchiveRoute(destination, {mofWork:true}, workEntry)) renderRoute(true);
  } else if (workEntry) {
    history.back();
  } else {
    if (writeArchiveRoute(destination, {mofHome:true}, true)) renderRoute(true);
  }
});
window.addEventListener("hashchange", () => {
  if (fullscreenHistoryGuard && location.hash === fullscreenMarkerHash) return;
  if (fullscreenHistoryGuard && handleFullscreenHistory()) {
    ignoreFullscreenHash = "";
    return;
  }
  if (ignoreFullscreenHash && location.hash === ignoreFullscreenHash) {
    ignoreFullscreenHash = "";
    return;
  }
  renderRoute(true);
});
const reelMode = matchMedia("(min-width:900px) and (hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)");
const reelTrack = document.querySelector(".reel-track");
const reelReducedMotion = matchMedia("(prefers-reduced-motion:reduce)");
function shuffledReelIds() {
  const ids = ["tv-1", "dub-1", "tv-2", "dub-3", "tv-4", "dub-9", "tv-6"];
  // Shuffle once at load; both copies of the seamless reel use this same order.
  for (let i = ids.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const previous = ids[i]; ids[i] = ids[j]; ids[j] = previous;
  }
  return ids;
}
const reelClips = shuffledReelIds().map(id => ({
  src: "./clips/"+id+".mp4", poster: "./clips/"+id+".jpg"
}));
const visibleReelPreviews = new Set();
let blockedReelPreviews = new WeakSet();
const pendingReelPreviews = new WeakSet();
let reelGeometryTimer = null;
function stopReelGeometryTimer() {
  clearInterval(reelGeometryTimer);
  reelGeometryTimer = null;
}
function startReelGeometryTimer() {
  stopReelGeometryTimer();
  if ((mobileView.matches && document.body.classList.contains("intro")) || !reelObserver)
    reelGeometryTimer = setInterval(syncPreviews, 650);
}
const reelObserver = typeof IntersectionObserver === "function" ? new IntersectionObserver((entries) => {
  for (const entry of entries) {
    const preview = entry.target.querySelector("video");
    if (entry.isIntersecting) visibleReelPreviews.add(preview);
    else visibleReelPreviews.delete(preview);
  }
  syncPreviews();
}, {root: byId("home-view").querySelector(".hero-reel"), rootMargin: "0px 10%"}) : null;

function syncPreviews() {
  const shouldPlay = !document.hidden && !home.hidden && !reelReducedMotion.matches;
  const useGeometry = !reelObserver || (mobileView.matches && document.body.classList.contains("intro"));
  const rootBounds = shouldPlay && useGeometry ? reelTrack.closest(".hero-reel").getBoundingClientRect() : null;
  for (const preview of reelTrack.querySelectorAll("video")) {
    let visible = visibleReelPreviews.has(preview);
    if (rootBounds) {
      const bounds = preview.parentElement.getBoundingClientRect();
      visible = bounds.width > 0 && bounds.height > 0 &&
        bounds.bottom > rootBounds.top && bounds.top < rootBounds.bottom &&
        bounds.right > rootBounds.left && bounds.left < rootBounds.right;
    }
    if (shouldPlay && visible) {
      preview.muted = true;
      if (!preview.paused || pendingReelPreviews.has(preview) || blockedReelPreviews.has(preview)) continue;
      try {
        pendingReelPreviews.add(preview);
        const attempt = preview.play();
        if (attempt && typeof attempt.then === "function") attempt.then(
          () => pendingReelPreviews.delete(preview),
          error => { pendingReelPreviews.delete(preview); if (error?.name !== "AbortError") blockedReelPreviews.add(preview); }
        );
        else pendingReelPreviews.delete(preview);
      } catch (_) {
        pendingReelPreviews.delete(preview);
        blockedReelPreviews.add(preview);
      }
    } else {
      if (!preview.paused || pendingReelPreviews.has(preview)) preview.pause();
    }
  }
}
function retryReelAfterGesture() {
  if (!document.body.classList.contains("intro")) return;
  blockedReelPreviews = new WeakSet();
  syncPreviews();
}
document.addEventListener("pointerdown", retryReelAfterGesture, {passive:true});
document.addEventListener("touchstart", retryReelAfterGesture, {passive:true});

function setupReel() {
  if (!reelMode.matches && !document.body.classList.contains("intro")) {
    for (const preview of reelTrack.querySelectorAll("video")) preview.pause();
    if (reelObserver) reelObserver.disconnect();
    visibleReelPreviews.clear();
    stopReelGeometryTimer();
    replaceContents(reelTrack);
    return;
  }
  if (reelTrack.firstChild) { startReelGeometryTimer(); syncPreviews(); return; }

  const group = document.createElement("div");
  group.className = "reel-group";
  for (const clip of reelClips) {
    const frame = document.createElement("div");
    frame.className = "reel-frame";
    const preview = document.createElement("video");
    preview.muted = true;
    preview.defaultMuted = true;
    preview.setAttribute("muted", "");
    preview.loop = true;
    preview.playsInline = true;
    preview.setAttribute("playsinline", "");
    preview.setAttribute("webkit-playsinline", "");
    preview.preload = "none";
    preview.poster = clip.poster;

    preview.src = clip.src;
    frame.append(preview);
    group.append(frame);
  }
  reelTrack.append(group, group.cloneNode(true));
  for (const frame of reelTrack.querySelectorAll(".reel-frame")) {
    frame.querySelector("video").muted = true;
    if (reelObserver) reelObserver.observe(frame);
  }
  startReelGeometryTimer();
  syncPreviews();
}
observeMediaQuery(reelMode, setupReel);
observeMediaQuery(reelReducedMotion, syncPreviews);
document.addEventListener("visibilitychange", () => {
  if (document.hidden) stopReelGeometryTimer();
  else { blockedReelPreviews = new WeakSet(); if(reelTrack.firstChild) startReelGeometryTimer(); }
  syncPreviews();
});
let idleTimer;
function showTools() {
  clearTimeout(idleTimer);
  playerTools.classList.remove("resting");
  if (!player.hidden) idleTimer = setTimeout(() => playerTools.classList.add("resting"), 3000);
}
for (const event of ["pointermove","pointerdown","focusin","keydown"]) playerScreen.addEventListener(event,showTools);
player.addEventListener("play",showTools);
const panorama = document.querySelector(".panorama");
let slideTimer;
let slideGeneration = 0;
function emptyPanorama() {
  clearTimeout(slideTimer);
  slideGeneration++;
  replaceContents(panorama);
}
function drawPanorama(collection) {
  const generation = slideGeneration;
  let next = 0;
  let failures = 0;
  function advance() {
    if (generation !== slideGeneration) return;
    const image = new Image();
    image.alt = "";
    image.onload = () => {
      if (generation !== slideGeneration) return;
      failures = 0;
      const old = panorama.lastElementChild;
      panorama.append(image);
      const reducedMotion = mobileView.matches || matchMedia("(prefers-reduced-motion:reduce)").matches;
      if (!reducedMotion) {
        // Keep both frames moving until the incoming frame has fully covered the old one.
        animateIfSupported(image, [{ transform: "scale(1)" }, { transform: "scale(1.08)" }],
          { duration: 8000, easing: "linear", iterations: Infinity, direction: "alternate" });
      }
      if (old && !reducedMotion) {
        const fade = animateIfSupported(image, [{opacity:0},{opacity:1}], {duration:950,easing:"ease-in-out"});
        if (fade) fade.onfinish = () => old.remove();
        else old.remove();
      } else old?.remove();
      if (!mobileView.matches && collection.videos.length > 1) slideTimer = setTimeout(advance, 3000);
    };
    image.onerror = () => {
      if (generation === slideGeneration && ++failures < collection.videos.length) slideTimer = setTimeout(advance, 150);
    };
    const stillIndex = collection.id === "randoms" && next >= 6 ? next - 2 : next + 1;
    image.src = "./stills/" + (collection.videos[next].still || (collection.id + "-" + stillIndex + ".jpg"));
    next = (next + 1) % collection.videos.length;
  }
  if (collection.videos.length) advance();
}
playlist.addEventListener("toggle",event=>{
  const details=event.target;
  if(details.tagName!=="DETAILS" || !details.open)return;
  requestAnimationFrame(()=>{
    const bounds=playlist.getBoundingClientRect(), panel=details.getBoundingClientRect();
    const delta=Math.min(panel.top-bounds.top,panel.bottom-bounds.bottom);
    if(delta>0)playlist.scrollBy({top:delta,behavior:"smooth"});
  });
},true);
byId("enter").addEventListener("click",()=>{
  const logo=document.querySelector(".hero-brand");
  const start=logo.getBoundingClientRect();
  const reel=document.querySelector(".hero-reel"), reelStart=reel.getBoundingClientRect();
  writeArchiveRoute("#home", {mofHome:true}, true);
  search.value = "";
  lastSearchValue = "";
  filterCollections();
  document.body.classList.remove("intro");document.body.classList.add("arriving");
  setTimeout(() => document.body.classList.add("ticker-ready"), 65000);
  archiveMusicUnlocked = true;
  archiveMusicEnabled = true;
  advanceArchiveMusic();
  renderRoute(false);
  setupReel();
  const end=logo.getBoundingClientRect();
  if(end.width && !matchMedia("(prefers-reduced-motion: reduce)").matches){
    const reelEnd=reel.getBoundingClientRect();
    if(!mobileView.matches && reelEnd.height) animateIfSupported(reel,[{translate:"0 "+(reelStart.top-reelEnd.top)+"px",scale:"1 "+reelStart.height/reelEnd.height,transformOrigin:"top center"},{translate:"0 0",scale:"1 1",transformOrigin:"top center"}],{duration:680,easing:"ease-out"});
    animateIfSupported(logo,[{transformOrigin:"top left",transform:"translate("+(start.left-end.left)+"px,"+(start.top-end.top)+"px) scale("+start.width/end.width+")"},{transformOrigin:"top left",transform:"none"}],{duration:680,easing:"cubic-bezier(.22,.8,.25,1)"});
  }
  setTimeout(()=>document.body.classList.remove("arriving"),900);
  (home.hidden ? sectionTitle : byId("directory-title")).focus({preventScroll:true});
});

setupReel();

filterCollections();
renderRoute(false);
