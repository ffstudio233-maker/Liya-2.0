/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import {
  Check,
  Copy,
  Download,
  FolderOpen,
  Music,
  PhoneCall,
  Search,
  Settings,
  Volume2,
} from 'lucide-react';

type FilterTab = 'all' | 'nexfile' | 'voice' | 'device';

interface CapabilityItem {
  id: string;
  category: Exclude<FilterTab, 'all'>;
  number: string;
  title: string;
  summary: string;
  exampleVoice: string;
  details: string[];
}

const CAPABILITIES: CapabilityItem[] = [
  {
    id: 'nexfile-inventory',
    category: 'nexfile',
    number: '01',
    title: 'NexFile রিয়েল ইনভেন্টরি ও মিডিয়া যাচাই',
    summary:
      'অডিও-ভিডিও মোট সংখ্যা, প্রতিটি ফাইলের নাম, দৈর্ঘ্য (মিনিট), সাইজ (MB) এবং এখন কোন স্ক্রিন ওপেন আছে তা সরাসরি চেক করে সঠিক উত্তর দেয়।',
    exampleVoice: 'লিয়া, NexFile-এ কী ওপেন আছে? কয়টি গান আছে?',
    details: [
      'অডিও ও ভিডিওর তালিকা, সাইজ ও ডিউরেশন রিড করে',
      'গান না পেলে বিকল্প গানের তালিকা শুনিয়ে জিজ্ঞেস করে',
      'শুধু "একটা গান চালাও" বললে আগে অডিও/ভিডিও ও নাম নিশ্চিত হয়',
    ],
  },
  {
    id: 'nexfile-play-quiet',
    category: 'nexfile',
    number: '02',
    title: 'বলার পর প্লে + নীরব মিউজিক মোড',
    summary:
      'বাংলা বা ইংলিশ যেকোনো ১–২টি শব্দেই গান বা ভিডিও খুঁজে নেয়। আগে "আমি [নাম] চালু করছি" বলে প্লে শুরু করে, এবং গান চলার সময় আর অযথা কথা বলে না।',
    exampleVoice: 'লিয়া, মুন্নি বদনাম হুয়ে ডার্লিং ভিডিও গান বাজাও',
    details: [
      'বাংলা-বাংলিশ ফাজি ম্যাচিং ("মুন্নি" → Munni Badnam)',
      'প্লে করার সময় ৫.৫ সেকেন্ড মাইক গার্ড ও মিউজিক গেট',
      '"চেঞ্জ করো" বললে চলমান অডিও বা ভিডিওর পরেরটি চালু করে',
    ],
  },
  {
    id: 'voice-persona',
    category: 'voice',
    number: '03',
    title: 'স্বাভাবিক ও মিষ্টি চ্যাটজিপিটি-স্টাইল ভয়েস',
    summary:
      'আগের পুনরাবৃত্তিমূলক "হুম শুনছি / একটু দাঁড়াও / একটু দেখি" স্প্যাম সরিয়ে প্রাসঙ্গিক, সাবলীল ও প্রাণবন্ত কথা বলার ধরন ও স্বাভাবিক হাসি যুক্ত করা হয়েছে।',
    exampleVoice: 'Leda (Default) · Aoede · Kore · Zephyr · Puck · Orus',
    details: [
      'ডিফল্ট ভয়েস Leda ও পছন্দ করা ভয়েস সেভ থাকে',
      'প্রসঙ্গ বুঝে মিষ্টি হাসি ও স্বাভাবিক প্রতিক্রিয়া',
      'অযথা কোনো রোবটিক ফিলার শব্দ পুনরাবৃত্তি করে না',
    ],
  },
  {
    id: 'direct-call',
    category: 'device',
    number: '04',
    title: 'স্ক্রিন ট্যাপ ছাড়াই ভয়েস কল ও লাউড স্পিকার',
    summary:
      'ফোনবুক থেকে কন্ট্যাক্ট খুঁজে ভয়েসে জিজ্ঞেস করে—আপনি "হ্যাঁ" বললেই কোনো স্ক্রিন অ্যালার্ট বা ট্যাপ ছাড়াই সরাসরি কল ও স্পিকারফোন চালু করে দেয়।',
    exampleVoice: 'লিয়া, আব্বুকে লাউড সাউন্ড দিয়ে কল দেও',
    details: [
      'বাংলা/ইংলিশ কন্ট্যাক্ট খোঁজা ও নতুন নম্বর সেভ করা',
      'কে কখন কল করেছে (Missed/Incoming/Outgoing) সময়সহ বলা',
      'লাউড স্পিকার রিকোয়েস্টে স্বয়ংক্রিয়ভাবে Speakerphone অন করা',
    ],
  },
  {
    id: 'youtube-web',
    category: 'device',
    number: '05',
    title: 'YouTube, YouTube Music ও ওয়েব সার্চ',
    summary:
      'YouTube বা YouTube Music-এ নির্দিষ্ট গানের নাম বললে টপ ভিডিও/ট্র্যাক খুঁজে সরাসরি প্লে করে, আর তাজা খবর ও তথ্যের জন্য লাইভ Google Search ব্যবহার করে।',
    exampleVoice: 'লিয়া, ইউটিউব মিউজিকে প্রজাপতি গানটি বাজাও',
    details: [
      'YouTube ও YouTube Music অ্যাপে ডাইরেক্ট গান চালু',
      'ডিফল্টভাবে Web Search সক্রিয় (খবর, গান, তথ্য সার্চ)',
      'ফোন থেকে সরাসরি WhatsApp চ্যাট ওপেন ও নম্বর অ্যাড',
    ],
  },
  {
    id: 'device-notif',
    category: 'device',
    number: '06',
    title: 'ফোন স্ট্যাটাস, টগল ও নোটিফিকেশন রিডার',
    summary:
      'Wi-Fi, Bluetooth, Flashlight, Silent, Volume, Location, DND ও Battery-র বর্তমান অবস্থা দেখে বলে, টগল করে এবং ফোনে আসা নোটিফিকেশন পড়ে শোনায়।',
    exampleVoice: 'লিয়া, ফোনে কী কী অন আছে? আর নতুন কী নোটিফিকেশন আসছে?',
    details: [
      'নতুন LiyaNotificationListenerService ম্যানিফেস্টে যুক্ত',
      'রিয়েল-টাইম স্ট্যাটাস চেক ও ভলিউম/রিঙ্গার/টর্চ কন্ট্রোল',
      'Android 10+ প্যানেল (Wi-Fi/Internet) দ্রুত ওপেন করা',
    ],
  },
];

const MODIFIED_FILES = [
  {name: 'MainActivity.java', lines: '5,355 lines', note: 'Smart tools, quiet music mic guard, natural persona, direct call & speaker'},
  {name: 'NexFileCommandBus.java', lines: '2,042 lines', note: 'Live inventory JSON, Bangla-Latin fuzzy match, delayed quiet playback'},
  {name: 'NexFileCommandParser.java', lines: '588 lines', note: 'Natural Bangla queries for open status, counts, and next switching'},
  {name: 'LiyaPhoneToolsHelper.java', lines: '916 lines', note: 'Contacts, CallLog, WhatsApp, Device Toggles, YouTube/YT Music finder'},
  {name: 'LiyaNotificationListenerService.java', lines: '244 lines', note: 'Active & recent notification reader service'},
  {name: 'VideoPlayerActivity.java', lines: '2,275 lines', note: 'Public playback state & duration helpers for live status'},
  {name: 'app_components.txt', lines: 'Manifest', note: 'Registered NotificationListenerService & NexFileAccessibilityService'},
];

export default function App() {
  const [filter, setFilter] = useState<FilterTab>('all');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const visibleCapabilities =
    filter === 'all' ? CAPABILITIES : CAPABILITIES.filter((c) => c.category === filter);

  const handleCopyPrompt = (id: string, text: string) => {
    navigator.clipboard.writeText(text).then(() => {
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 1800);
    });
  };

  return (
    <div className="min-h-screen bg-[#FAFAFA] text-slate-900">
      {/* Three-zone Top Navigation Bar */}
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-6 py-4">
          <a
            href="#top"
            className="text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0"
          >
            Lia-Baby
          </a>

          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600">
            <a href="#capabilities" className="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0">
              Capabilities
            </a>
            <a href="#files" className="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0">
              Updated Files
            </a>
            <a href="#setup" className="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0">
              Setup Guide
            </a>
          </nav>

          <div className="flex items-center shrink-0">
            <a
              href="/MyAiLyabay_v2.0_NexFile_Merged.swb"
              download="MyAiLyabay_v2.0_NexFile_Merged.swb"
              className="inline-flex items-center gap-2 rounded-lg bg-[#1E40AF] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1E3A8A] transition-colors whitespace-nowrap shrink-0"
            >
              <Download className="h-3.5 w-3.5" />
              Download .SWB
            </a>
          </div>
        </div>
      </header>

      <main id="top" className="mx-auto max-w-6xl px-6 py-12 space-y-16">
        {/* Hero Section */}
        <section className="grid gap-10 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-center space-y-5">
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500">
              <span>Sketchware Pro Project</span>
              <span aria-hidden="true">·</span>
              <span>com.ai.app.my</span>
              <span aria-hidden="true">·</span>
              <span>Target SDK 34</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-slate-900 text-balance leading-[1.15]">
              আপডেটেড Lia-Baby v2.0 ও স্মার্ট NexFile কন্ট্রোল প্রস্তুত
            </h1>

            <p className="text-base text-slate-600 leading-relaxed max-w-2xl">
              রিয়েল-টাইম NexFile মিডিয়া ইনভেন্টরি, বাংলা-ইংলিশ গান ম্যাচিং, বলার পর প্লে ও নীরব মোড,
              অ্যালার্ট ছাড়া ভয়েস-কনফার্ম কল ও লাউড স্পিকার, YouTube / YouTube Music, কল লগ, WhatsApp
              এবং নোটিফিকেশন রিডার সহ নতুন <span className="font-mono text-slate-900">MyAiLyabay_v2.0_NexFile_Merged.swb</span> প্যাকেজ করা হয়েছে।
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="/MyAiLyabay_v2.0_NexFile_Merged.swb"
                download="MyAiLyabay_v2.0_NexFile_Merged.swb"
                className="inline-flex items-center gap-2.5 rounded-lg bg-[#1E40AF] px-6 py-3 text-sm font-semibold text-white hover:bg-[#1E3A8A] transition-colors whitespace-nowrap shrink-0"
              >
                <Download className="h-4 w-4" />
                MyAiLyabay_v2.0_NexFile_Merged.swb ডাউনলোড করুন
              </a>
              <span className="text-xs font-mono text-slate-500 tabular-nums">
                10.73 MiB · 46 Java files · 35 Layouts
              </span>
            </div>
          </div>

          <div className="lg:col-span-5 rounded-xl border border-slate-200 bg-white p-6 flex flex-col justify-between space-y-6">
            <div className="space-y-1">
              <p className="text-xs font-medium text-slate-500">Release Summary</p>
              <h2 className="text-lg font-semibold text-slate-900">প্রজেক্টের মূল পরিবর্তনসমূহ</h2>
            </div>

            <div className="divide-y divide-slate-100 text-sm">
              <div className="flex items-center justify-between py-2.5">
                <span className="text-slate-600 flex items-center gap-2">
                  <FolderOpen className="h-4 w-4 text-slate-400" />
                  NexFile ইনভেন্টরি ও কুইরি
                </span>
                <span className="font-mono text-xs text-slate-900">Live JSON</span>
              </div>
              <div className="flex items-center justify-between py-2.5">
                <span className="text-slate-600 flex items-center gap-2">
                  <Volume2 className="h-4 w-4 text-slate-400" />
                  ডিফল্ট Live Voice
                </span>
                <span className="font-mono text-xs text-slate-900">Leda (Saved)</span>
              </div>
              <div className="flex items-center justify-between py-2.5">
                <span className="text-slate-600 flex items-center gap-2">
                  <PhoneCall className="h-4 w-4 text-slate-400" />
                  হ্যান্ডস-ফ্রি কল + স্পিকার
                </span>
                <span className="font-mono text-xs text-slate-900">No Popup</span>
              </div>
              <div className="flex items-center justify-between py-2.5">
                <span className="text-slate-600 flex items-center gap-2">
                  <Music className="h-4 w-4 text-slate-400" />
                  YouTube & YT Music
                </span>
                <span className="font-mono text-xs text-slate-900">Auto-Play</span>
              </div>
              <div className="flex items-center justify-between py-2.5">
                <span className="text-slate-600 flex items-center gap-2">
                  <Search className="h-4 w-4 text-slate-400" />
                  Web & News Search
                </span>
                <span className="font-mono text-xs text-slate-900">Default ON</span>
              </div>
              <div className="flex items-center justify-between py-2.5">
                <span className="text-slate-600 flex items-center gap-2">
                  <Settings className="h-4 w-4 text-slate-400" />
                  Notification Listener
                </span>
                <span className="font-mono text-xs text-slate-900">Manifest Ready</span>
              </div>
            </div>
          </div>
        </section>

        {/* Capabilities Section */}
        <section id="capabilities" className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-200 pb-4">
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-slate-900">
                নতুন ও আপগ্রেডেড ফিচারসমূহ
              </h2>
              <p className="text-sm text-slate-600 mt-1">
                প্রতিটি ভয়েস কমান্ড ও ইন-অ্যাপ টুল বাস্তব ডেটা চেক করে কাজ করে
              </p>
            </div>

            <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg self-start">
              {(
                [
                  ['all', 'সবগুলো'],
                  ['nexfile', 'NexFile'],
                  ['voice', 'ভয়েস'],
                  ['device', 'কল ও ফোন'],
                ] as const
              ).map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setFilter(key)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    filter === key
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {visibleCapabilities.map((item) => (
              <article
                key={item.id}
                className="rounded-xl border border-slate-200 bg-white p-6 flex flex-col justify-between space-y-4"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs text-slate-500">
                    <span className="font-mono tabular-nums">{item.number}</span>
                    <span>{item.category === 'nexfile' ? 'Media & Files' : item.category === 'voice' ? 'Persona & Voice' : 'Device Automation'}</span>
                  </div>

                  <h3 className="text-lg font-semibold text-slate-900">{item.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{item.summary}</p>

                  <ul className="space-y-1.5 pt-1 text-sm text-slate-700">
                    {item.details.map((d) => (
                      <li key={d} className="flex items-start gap-2">
                        <span className="text-slate-400 select-none">–</span>
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex items-center justify-between gap-3 rounded-lg border border-slate-200 bg-[#FAFAFA] px-3.5 py-2.5">
                  <span className="text-xs text-slate-700 truncate">{item.exampleVoice}</span>
                  <button
                    type="button"
                    onClick={() => handleCopyPrompt(item.id, item.exampleVoice)}
                    className="inline-flex items-center gap-1 text-xs font-medium text-[#1E40AF] hover:text-[#1E3A8A] whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {copiedId === item.id ? (
                      <>
                        <Check className="h-3.5 w-3.5" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        Copy
                      </>
                    )}
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Modified Files Table */}
        <section id="files" className="space-y-5">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-slate-900">
              আপডেট ও নতুন যুক্ত ফাইল তালিকা
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              সব Java ফাইল com.ai.app.my প্যাকেজে সিনট্যাক্স-ভেরিফাইড ও রেজিস্টার্ড
            </p>
          </div>

          <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
                <tr>
                  <th className="px-5 py-3">File Name</th>
                  <th className="px-5 py-3">Size / Scope</th>
                  <th className="px-5 py-3">Changes Applied</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {MODIFIED_FILES.map((file) => (
                  <tr key={file.name} className="hover:bg-slate-50/70">
                    <td className="px-5 py-3.5 font-mono text-xs font-medium text-slate-900 whitespace-nowrap">
                      {file.name}
                    </td>
                    <td className="px-5 py-3.5 font-mono text-xs text-slate-500 tabular-nums whitespace-nowrap">
                      {file.lines}
                    </td>
                    <td className="px-5 py-3.5 text-slate-600">{file.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Setup Guide */}
        <section id="setup" className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8 space-y-4">
          <h2 className="text-xl font-bold text-slate-900">
            Sketchware Pro-তে ইমপোর্ট ও সেটআপ নির্দেশিকা
          </h2>
          <ol className="grid gap-4 sm:grid-cols-3 text-sm text-slate-600 pt-2">
            <li className="space-y-1.5">
              <span className="font-mono text-xs font-semibold text-[#1E40AF]">01. Import SWB</span>
              <p>
                উপরের ডাউনলোড বাটন থেকে <span className="font-mono text-slate-900">MyAiLyabay_v2.0_NexFile_Merged.swb</span> ডাউনলোড করে Sketchware Pro-তে Restore/Import করুন।
              </p>
            </li>
            <li className="space-y-1.5">
              <span className="font-mono text-xs font-semibold text-[#1E40AF]">02. Permissions</span>
              <p>
                APK রান করার পর Contacts, Call Log, Phone, Microphone এবং নোটিফিকেশন পড়ার জন্য Settings থেকে Notification Access অনুমোদন দিন।
              </p>
            </li>
            <li className="space-y-1.5">
              <span className="font-mono text-xs font-semibold text-[#1E40AF]">03. Local Libs Note</span>
              <p>
                যদি আপনার ফোনের <span className="font-mono text-slate-900">.sketchware/libs/local_libs</span> ফোল্ডারে আগে থেকেই <span className="font-mono text-slate-900">okio-v3.6.0</span> থাকে তবে সরাসরি বিল্ড হবে।
              </p>
            </li>
          </ol>
        </section>
      </main>

      <footer className="border-t border-slate-200 bg-white mt-16">
        <div className="mx-auto flex max-w-6xl flex-col sm:flex-row items-center justify-between gap-4 px-6 py-6 text-xs text-slate-500">
          <span>Lia-Baby v2.0 + NexFile Merged Release</span>
          <span>Package: com.ai.app.my · Ready for Sketchware Pro</span>
        </div>
      </footer>
    </div>
  );
}
