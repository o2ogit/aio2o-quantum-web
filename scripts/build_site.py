#!/usr/bin/env python3
"""
AIO2O Corporate Flagship — Enterprise Multi-Page Static Site Generator (v6)
Reads verified AIO2O official datasets from ref-aio2o-repo/src/data/ and
generates 22 rich agency-grade static HTML pages + sitemap.xml + llms.txt + llms-full.txt.
"""

import html
import json
import os
import re
from pathlib import Path

BASE_URL = "https://aio2o-quantum-web.vercel.app"
OUT_DIR = Path("/Users/ysh/.gemini/antigravity/scratch/aio2o-quantum-web")
REF_DATA = Path("/Users/ysh/.gemini/antigravity/scratch/ref-aio2o-repo/src/data")

# ---------------------------------------------------------------------------
# Load & sanitize official AIO2O datasets (zero hallucination, zero Web4AI leak)
# ---------------------------------------------------------------------------
def load_json(name):
    with open(REF_DATA / name, "r", encoding="utf-8") as f:
        return json.load(f)

def clean_brand(text: str) -> str:
    if not text:
        return ""
    s = str(text)
    s = re.sub(r"Web4AI|WebforAI|web4ai|webforai", "AI 공식정보 구조화(AEO)", s)
    return s

def esc(text) -> str:
    return html.escape(clean_brand(text or ""), quote=True)

RAW_SOLUTIONS = load_json("solutions.json")
RAW_CASES = load_json("cases.json")
RAW_NOTES = load_json("notes.json")
RAW_NEWS = load_json("news.json")
RAW_HISTORY = load_json("history.json")
RAW_PARTNERS = load_json("partners.json")
RAW_FAQ = load_json("faq.json")
RAW_MEDIA = load_json("media.json")
RAW_NEWS_IMG = load_json("news-images.json")

MEDIA_MAP = {}
for m in RAW_MEDIA:
    f = m.get("file", "")
    # Map photos/... -> /assets/photos/... and product/... -> /assets/product/...
    if f.startswith("photos/"):
        url = "/assets/" + f
    elif f.startswith("product/"):
        url = "/assets/" + f
    else:
        url = "/assets/photos/mwc-2026-kt-booth.webp"
    MEDIA_MAP[m["id"]] = {
        "url": url,
        "caption": clean_brand(m.get("caption", "")),
        "source": m.get("source", ""),
        "sourceLabel": m.get("sourceLabel", ""),
        "kind": m.get("kind", "")
    }

# Verified partner list with local color logos
PARTNERS = [
    {"id": "kt-commerce", "name": "KT커머스", "logo": "/assets/partners/color/kt-commerce.png", "role": "AI 가격 협상 상용 운영 (연 2.8만건+)"},
    {"id": "korea-univ-hiai", "name": "고려대 HI-AI 연구원", "logo": "/assets/partners/color/korea-univ-hiai.png", "role": "AI 협상 알고리즘 공동 연구 MOU"},
    {"id": "kaist", "name": "KAIST", "logo": "/assets/partners/color/kaist.png", "role": "산학 AI 기술 협력"},
    {"id": "kt-skylife", "name": "KT스카이라이프", "logo": "/assets/partners/color/kt-skylife.png", "role": "AI 음성 리모컨 & VOD 메타 추천"},
    {"id": "view-plastic-surgery", "name": "뷰성형외과", "logo": "/assets/partners/color/view-plastic-surgery.png", "role": "INFINITH 도입 & 다국어 AI 상담"},
    {"id": "marusys", "name": "MARUSYS", "logo": "/assets/partners/color/marusys.png", "role": "베트남 Pay-TV 멀티모달 개발 계약"},
    {"id": "db-insurance", "name": "DB손해보험", "logo": "/assets/partners/color/db-insurance.png", "role": "AI 마케팅 자동화 프로젝트 수행"},
    {"id": "bto", "name": "부산관광공사", "logo": "/assets/partners/color/bto.png", "role": "비짓부산 AI 맞춤 여행 코스"},
    {"id": "kepco", "name": "한국전력공사", "logo": "/assets/partners/color/kepco.png", "role": "공공·에너지 협력 파트너"},
    {"id": "im-bank", "name": "iM뱅크", "logo": "/assets/partners/color/im-bank.png", "role": "지역 금융권 파트너"},
    {"id": "linknet", "name": "LinkNet", "logo": "/assets/partners/color/linknet.png", "role": "글로벌 방송·통신 파트너"},
    {"id": "toya", "name": "TOYA", "logo": "/assets/partners/color/toya.png", "role": "글로벌 셋톱박스·미디어 파트너"},
    {"id": "willie", "name": "Willie", "logo": "/assets/partners/color/willie.png", "role": "온디바이스·플랫폼 파트너"},
]

# Full 10 verified customer cases (5 with full deep-dive pages + 5 verified spotlight cards from official press/o2osolution.ai)
ALL_CASES = [
    {
        "slug": "kt-commerce",
        "has_page": True,
        "client": "KT커머스",
        "industry": "유통·구매",
        "cat": "negotiation",
        "cat_label": "AI 협상",
        "headline": "통합구매 반복 가격 협상 연 28,000+건 상용 자동화",
        "metric": "연 28,000+건 · 영업이익률 +6.15%",
        "summary": "수만 건의 실거래 데이터로 AI 가격 협상 에이전트(NEGO WIZ)를 공동 개발해 통합구매 현장에 상용 적용, 24시간 공급사 대화형 협상을 수행합니다.",
        "img": "/assets/photos/itu-winner-certificate-2025.webp",
        "sourceLabel": "한국경제 2025.09.02",
        "source": "https://www.hankyung.com/article/2025090266741"
    },
    {
        "slug": "geumnam-market",
        "has_page": True,
        "client": "성동구 금남시장운영회",
        "industry": "전통시장·소상공인",
        "cat": "marketing",
        "cat_label": "AI 마케팅",
        "headline": "약 135개 점포 대상 ADO2 AI 홍보 영상·채널 자동화",
        "metric": "약 135개 점포 상생 MOU",
        "summary": "촬영·편집 인력이 부족한 전통시장 135개 점포에 URL 입력 기반 AI 홍보 영상 제작과 멀티채널 운영을 자동 공급하는 상생 협약을 체결했습니다.",
        "img": "/assets/product/ado2-geumnam-stores.webp",
        "sourceLabel": "뉴스와이어 2026.07.15",
        "source": "https://www.newswire.co.kr/newsRead.php?no=1038625"
    },
    {
        "slug": "kt",
        "has_page": True,
        "client": "KT (상생협력 R&D)",
        "industry": "통신·플랫폼",
        "cat": "marketing",
        "cat_label": "AI 마케팅",
        "headline": "소상공인 하이퍼로컬 AI 마케팅 플랫폼 ADO2 공동 개발 · MWC 2026",
        "metric": "MWC 2026 KT 상생협력관 공개",
        "summary": "중소기업기술혁신개발사업 상생협력형 R&D로 KT와 ADO2를 공동 개발하고 바르셀로나 MWC 2026 KT 상생협력관에서 글로벌 최초 공개했습니다.",
        "img": "/assets/photos/mwc-2026-kt-booth.webp",
        "sourceLabel": "머니투데이 2026.03.05",
        "source": "https://www.mt.co.kr/industry/2026/03/05/2026030513562291977"
    },
    {
        "slug": "podium",
        "has_page": True,
        "client": "포디움앤컴퍼니 · 강남미인",
        "industry": "K-뷰티·글로벌 커머스",
        "cat": "marketing",
        "cat_label": "AI 마케팅 · 협상",
        "headline": "K-뷰티 브랜드 '강남미인' 글로벌 AI 마케팅·협상 확산",
        "metric": "AI 마케팅·협상 동시 적용 MOU",
        "summary": "포디움앤컴퍼니와 AI 마케팅·협상 플랫폼 사업확산 MOU를 체결하고 코스메틱 브랜드 강남미인의 글로벌 해외 마케팅 자동화를 가속화했습니다.",
        "img": "/assets/photos/mou-podium-2026-05.webp",
        "sourceLabel": "뉴스와이어 2026.05.12",
        "source": "https://www.newswire.co.kr/newsRead.php?no=1034228"
    },
    {
        "slug": "marusys",
        "has_page": True,
        "client": "마르시스 베트남",
        "industry": "글로벌 방송·미디어",
        "cat": "on-device",
        "cat_label": "글로벌 미디어 · AI",
        "headline": "베트남 Pay-TV 시장용 AI 멀티모달 콘텐츠 자동 생성 플랫폼",
        "metric": "해외 SW 개발 계약 & MOU",
        "summary": "하노이 마르시스 베트남과 AI 기반 멀티모달 콘텐츠 자동 생성 소프트웨어 개발 계약 및 방송·미디어 추천 솔루션 협약을 체결했습니다.",
        "img": "/assets/photos/marusys-signing-2025-07.webp",
        "sourceLabel": "뉴스와이어 2025.07.03",
        "source": "https://www.newswire.co.kr/newsRead.php?no=1014293"
    },
    {
        "slug": "view-clinic",
        "has_page": False,
        "href": "/solutions/infinith/",
        "client": "뷰성형외과",
        "industry": "메디컬·클리닉",
        "cat": "infinith",
        "cat_label": "INFINITH",
        "headline": "의료 클리닉 전용 AI 마케팅 전략 플래너 '인피니스' 도입",
        "metric": "다국어 AI 상담 + INFINITH 도입",
        "summary": "다국어 의료상담 챗봇 협력에 이어 의료 클리닉 전용 AI 전략 플래너 INFINITH를 도입해 콘텐츠 기획·검색 노출 전략을 고도화했습니다.",
        "img": "/assets/product/infinith-landing.webp",
        "sourceLabel": "뉴스와이어 2026.06.23",
        "source": "https://www.newswire.co.kr/newsRead.php?no=1037165"
    },
    {
        "slug": "photonics-manufacturing",
        "has_page": False,
        "href": "/solutions/negotiation/",
        "client": "광융합·제조 B2B 현장",
        "industry": "제조·부품 SCM",
        "cat": "negotiation",
        "cat_label": "AI 협상",
        "headline": "포토닉스코리아 2025 제조업 원자재 B2B AI 협상 시연",
        "metric": "업체당 협상 0.5~1일 → 5분",
        "summary": "제조업 원자재·부품 구매 현장의 다품종 소량 반복 견적 협상을 AI 협상 에이전트로 자동화하는 제조 특화 모델을 시연·확산했습니다.",
        "img": "/assets/photos/photonics-korea-2025-11.webp",
        "sourceLabel": "뉴스와이어 2025.11.04",
        "source": "https://www.newswire.co.kr/newsRead.php?no=1022092"
    },
    {
        "slug": "modoo-startup",
        "has_page": False,
        "href": "/solutions/marketing/",
        "client": "창업진흥원 「모두의 창업」",
        "industry": "공공·스타트업",
        "cat": "marketing",
        "cat_label": "새로세로",
        "headline": "멀티모달 콘텐츠 자동화 '새로세로' 1기 AI 공급기업 선정",
        "metric": "창업진흥원 공식 공급기업",
        "summary": "문서·포스터를 숏폼·다채널 홍보물로 즉시 전환하는 새로세로 솔루션으로 창업진흥원 「모두의 창업 프로젝트」 공급기업에 선정되었습니다.",
        "img": "/assets/product/serosero-landing.webp",
        "sourceLabel": "뉴스와이어 2026.06.15",
        "source": "https://www.newswire.co.kr/newsRead.php?no=1036566"
    },
    {
        "slug": "haenam-festival",
        "has_page": False,
        "href": "/solutions/marketing/",
        "client": "해남 공룡대축제 · 지역축제",
        "industry": "지자체·문화축제",
        "cat": "marketing",
        "cat_label": "무빙포스터",
        "headline": "정적 행사 포스터를 AI 숏폼·음악으로 전환한 무빙포스터",
        "metric": "제작 시간 -90% · 비용 -70%",
        "summary": "지역 축제와 공공 행사 포스터 한 장을 움직이는 AI 영상과 테마 음원으로 전환해 SNS 확산 효율을 극대화했습니다.",
        "img": "/assets/photos/dinosound-festival-2025-05.webp",
        "sourceLabel": "뉴스와이어 2025.05",
        "source": "https://www.newswire.co.kr/newsRead.php?no=1010684"
    },
    {
        "slug": "kt-skylife",
        "has_page": False,
        "href": "/solutions/on-device/",
        "client": "KT스카이라이프 · APAC 미디어",
        "industry": "방송·통신 셋톱박스",
        "cat": "on-device",
        "cat_label": "온디바이스 AI",
        "headline": "AI 음성인식 리모컨 · VOD 메타 추천 및 글로벌 Pay-TV 진출",
        "metric": "20+년 셋톱박스·SoC 납품 역량",
        "summary": "AI 음성 리모컨 R&D와 VOD 메타 추천 상용화, APAC TV Summit 2025 참가를 통해 온디바이스 음성·미디어 AI 시장을 확대하고 있습니다.",
        "img": "/assets/photos/apac-tv-summit-2025.webp",
        "sourceLabel": "뉴스와이어 2025.11.20",
        "source": "https://www.newswire.co.kr/newsRead.php?no=1023526"
    },
]

# ---------------------------------------------------------------------------
# Shared Enterprise Layout Shell (Header + 2-Column Mega-Menu + Footer + AI Drawer)
# ---------------------------------------------------------------------------
def render_header(active_nav: str) -> str:
    def cls(key):
        return "nav-link is-active" if active_nav == key else "nav-link"

    chev = '<svg class="nav-chevron" viewBox="0 0 12 12" fill="none" aria-hidden="true"><path d="M2.5 4.25L6 7.75L9.5 4.25" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>'

    return f"""
<div class="scroll-progress" aria-hidden="true"></div>
<header class="site-header" role="banner">
  <div class="container header-inner">
    <a class="brand-link" href="/" aria-label="AIO2O 홈으로 이동">
      <img class="brand-logo" src="/assets/aio2o-wordmark.svg" alt="AIO2O 로고" width="134" height="22">
    </a>

    <nav class="primary-nav" aria-label="주요 메뉴">
      <div class="nav-item">
        <button class="{cls('solutions')}" type="button" data-mega-trigger="solutions" aria-expanded="false">
          솔루션 {chev}
        </button>
      </div>
      <div class="nav-item">
        <button class="{cls('cases')}" type="button" data-mega-trigger="cases" aria-expanded="false">
          고객 사례 {chev}
        </button>
      </div>
      <div class="nav-item">
        <a class="{cls('notes')}" href="/notes/">현장 노트</a>
      </div>
      <div class="nav-item">
        <a class="{cls('news')}" href="/news/">뉴스룸</a>
      </div>
      <div class="nav-item">
        <button class="{cls('company')}" type="button" data-mega-trigger="company" aria-expanded="false">
          회사 소개 {chev}
        </button>
      </div>
      <div class="nav-item">
        <a class="{cls('faq')}" href="/faq/">FAQ</a>
      </div>
    </nav>

    <div class="header-actions">
      <a class="header-phone" href="tel:070-4260-8310" aria-label="도입 문의 전화">
        <span>도입 문의</span>
        <strong>070-4260-8310</strong>
      </a>
      <button class="theme-btn" type="button" data-theme-toggle aria-label="다크·라이트 모드 전환" title="테마 전환">
        <svg class="icon-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" aria-hidden="true"><circle cx="12" cy="12" r="4.5"/><path d="M12 2.5v2.5M12 19v2.5M4.93 4.93l1.77 1.77M17.3 17.3l1.77 1.77M2.5 12H5M19 12h2.5M4.93 19.07l1.77-1.77M17.3 6.7l1.77-1.77" stroke-linecap="round"/></svg>
        <svg class="icon-moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" stroke-linecap="round" stroke-linejoin="round"/></svg>
      </button>
      <a class="btn btn-primary btn-sm header-cta-desktop" href="/contact/">도입 상담 신청</a>
      <button class="mobile-toggle" id="mobile-toggle" type="button" aria-label="메뉴 열기" aria-expanded="false">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 7h16M4 12h16M4 17h16" stroke-linecap="round"/></svg>
      </button>
    </div>
  </div>
</header>

<div class="mega-backdrop" id="mega-backdrop" aria-hidden="true"></div>

<!-- Salesforce-Style 2-Column Mega-Menu: Solutions -->
<div class="mega-panel" data-mega-panel="solutions" role="region" aria-label="솔루션 메뉴">
  <div class="container mega-grid">
    <div class="mega-left">
      <div class="mega-eyebrow">AIO2O Agentic AI Suite</div>
      <ul class="mega-list">
        <li>
          <a class="mega-item-link is-active" href="/solutions/negotiation/" data-mega-preview
             data-badge="AI 협상 · NEGOTIUM"
             data-title="24시간 B2B 구매 가격 협상 에이전트"
             data-desc="경쟁 상황·구매 규모·물가 지수를 분석해 목표가와 전략을 세우고 공급사와 직접 대화형 협상을 수행합니다."
             data-stat-val="연 28,000+건"
             data-stat-label="KT커머스 통합구매 상용 운영 · 이익률 +6.15%"
             data-img="/assets/photos/photonics-korea-2025-11.webp">
            <span class="mega-icon">NG</span>
            <span class="mega-item-text"><strong>AI 협상 (NEGOTIUM)</strong><span>B2B 구매 가격 협상 24시간 자동화</span></span>
          </a>
        </li>
        <li>
          <a class="mega-item-link" href="/solutions/marketing/" data-mega-preview
             data-badge="AI 마케팅 자동화 · ADO2"
             data-title="URL 하나로 홍보 콘텐츠 제작·배포·성과 관리"
             data-desc="ADO2, 무빙포스터, 새로세로가 매장·행사 정보를 분석해 이미지·숏폼 영상·노래를 만들고 멀티채널에 자동 배포합니다."
             data-stat-val="시간 -90%"
             data-stat-label="MWC 2026 KT 공동 공개 · 금남시장 135개 점포"
             data-img="/assets/product/ado2-geumnam-stores.webp">
            <span class="mega-icon">AD</span>
            <span class="mega-item-text"><strong>AI 마케팅 자동화 (ADO2)</strong><span>ADO2 · 무빙포스터 · 새로세로 전주기</span></span>
          </a>
        </li>
        <li>
          <a class="mega-item-link" href="/solutions/infinith/" data-mega-preview
             data-badge="메디컬·기업 AX · INFINITH"
             data-title="AI 검색·마케팅 전략 플래너 인피니스"
             data-desc="병·의원 및 전문 기업이 AI 답변 엔진에서 정확히 인용되도록 공식 정보를 구조화하고 캠페인 전략을 자동화합니다."
             data-stat-val="9+ / 10"
             data-stat-label="뷰성형외과 도입 · AI 추천 노출 실측 개선"
             data-img="/assets/product/infinith-landing.webp">
            <span class="mega-icon">IN</span>
            <span class="mega-item-text"><strong>INFINITH (메디컬·AX)</strong><span>클리닉 AI 전략 플래너 · AI 검색 가시성</span></span>
          </a>
        </li>
        <li>
          <a class="mega-item-link" href="/solutions/on-device/" data-mega-preview
             data-badge="온디바이스 AI · Edge Voice"
             data-title="클라우드 없이 기기 안에서 동작하는 음성 AI"
             data-desc="AI 칩과 초경량 소프트웨어로 방송·통신 셋톱박스 및 가전의 TV 에코·생활 소음을 실시간 제거합니다."
             data-stat-val="20+ 년"
             data-stat-label="SoC · 셋톱박스 · 방송·통신사 납품 역량"
             data-img="/assets/photos/apac-tv-summit-2025.webp">
            <span class="mega-icon">OD</span>
            <span class="mega-item-text"><strong>온디바이스 AI</strong><span>셋톱박스·가전 초경량 음성인식·잡음제거</span></span>
          </a>
        </li>
        <li>
          <a class="mega-item-link" href="/solutions/" data-mega-preview
             data-badge="전체 플랫폼"
             data-title="AIO2O 전체 솔루션 아키텍처 한눈에 보기"
             data-desc="기업 구매부터 소상공인 마케팅, 메디컬 AX, 기기 내 음성 AI까지 4대 핵심 에이전틱 AI 제품군을 비교합니다."
             data-stat-val="4대 플랫폼"
             data-stat-label="실거래·상용 현장에서 숫자로 검증"
             data-img="/assets/photos/mwc-2026-kt-booth.webp">
            <span class="mega-icon">ALL</span>
            <span class="mega-item-text"><strong>전체 솔루션 허브</strong><span>4대 에이전틱 AI 플랫폼 비교 및 도입 흐름</span></span>
          </a>
        </li>
      </ul>
    </div>
    <div class="mega-right">
      <div class="mega-preview-copy">
        <span class="mega-badge" data-mp-badge>AI 협상 · NEGOTIUM</span>
        <h3 data-mp-title>24시간 B2B 구매 가격 협상 에이전트</h3>
        <p data-mp-desc>경쟁 상황·구매 규모·물가 지수를 분석해 목표가와 전략을 세우고 공급사와 직접 대화형 협상을 수행합니다.</p>
        <div class="mega-preview-stat">
          <strong data-mp-stat-val>연 28,000+건</strong>
          <span data-mp-stat-label>KT커머스 통합구매 상용 운영 · 이익률 +6.15%</span>
        </div>
        <div><a class="btn btn-primary btn-sm" data-mp-cta href="/solutions/negotiation/">솔루션 자세히 보기 →</a></div>
      </div>
      <div class="mega-preview-media">
        <img data-mp-img src="/assets/photos/photonics-korea-2025-11.webp" alt="솔루션 미리보기">
      </div>
    </div>
  </div>
</div>

<!-- Mega-Menu: Cases -->
<div class="mega-panel" data-mega-panel="cases" role="region" aria-label="고객 사례 메뉴">
  <div class="container mega-grid">
    <div class="mega-left">
      <div class="mega-eyebrow">Verified Customer Impact</div>
      <ul class="mega-list">
        <li><a class="mega-item-link is-active" href="/cases/kt-commerce/" data-mega-preview data-badge="유통·구매" data-title="KT커머스 통합구매 AI 가격 협상" data-desc="수만 건의 실거래 데이터 기반으로 연 28,000건 이상의 B2B 구매 가격 협상을 상용 자동화했습니다." data-stat-val="28,000+건/년" data-stat-label="ITU AI for Good 2025 수상" data-img="/assets/photos/itu-winner-certificate-2025.webp"><span class="mega-icon">KT</span><span class="mega-item-text"><strong>KT커머스</strong><span>통합구매 AI 협상 상용 운영</span></span></a></li>
        <li><a class="mega-item-link" href="/cases/geumnam-market/" data-mega-preview data-badge="전통시장" data-title="성동구 금남시장운영회 135개 점포" data-desc="ADO2를 통해 약 135개 전통시장 점포의 홍보 영상 제작과 멀티채널 운영을 자동화했습니다." data-stat-val="135개 점포" data-stat-label="전통시장 상생 AI 자동화 MOU" data-img="/assets/product/ado2-geumnam-stores.webp"><span class="mega-icon">GM</span><span class="mega-item-text"><strong>성동구 금남시장</strong><span>약 135개 점포 ADO2 자동화</span></span></a></li>
        <li><a class="mega-item-link" href="/cases/kt/" data-mega-preview data-badge="통신·글로벌 전시" data-title="KT 상생협력 R&D · MWC 2026" data-desc="KT와 소상공인 하이퍼로컬 AI 마케팅 플랫폼 ADO2를 공동 개발해 MWC 2026에 공개했습니다." data-stat-val="MWC 2026" data-stat-label="KT 상생협력관 글로벌 공개" data-img="/assets/photos/mwc-2026-kt-booth.webp"><span class="mega-icon">MW</span><span class="mega-item-text"><strong>KT · MWC 2026</strong><span>ADO2 공동 개발 및 글로벌 공개</span></span></a></li>
        <li><a class="mega-item-link" href="/cases/podium/" data-mega-preview data-badge="K-뷰티" data-title="포디움앤컴퍼니 · 강남미인" data-desc="AI 마케팅과 협상 플랫폼을 결합해 K-뷰티 브랜드 강남미인의 해외 시장 진출을 가속화했습니다." data-stat-val="글로벌 AX" data-stat-label="마케팅·협상 동시 확산 MOU" data-img="/assets/photos/mou-podium-2026-05.webp"><span class="mega-icon">PD</span><span class="mega-item-text"><strong>포디움 · 강남미인</strong><span>K-뷰티 글로벌 AI 마케팅·협상</span></span></a></li>
        <li><a class="mega-item-link" href="/cases/" data-mega-preview data-badge="전체 고객 사례" data-title="10개 산업 현장 검증 사례 전체 보기" data-desc="유통·제조·전통시장·메디컬·방송·공공까지 현장에서 숫자로 증명된 AIO2O의 전체 구축 사례를 확인하세요." data-stat-val="10+ 현장" data-stat-label="1차 언론·공식 보도 근거 검증" data-img="/assets/photos/marusys-signing-2025-07.webp"><span class="mega-icon">10+</span><span class="mega-item-text"><strong>전체 고객 사례 보기</strong><span>KT커머스·금남시장·뷰성형외과·마르시스 등</span></span></a></li>
      </ul>
    </div>
    <div class="mega-right">
      <div class="mega-preview-copy">
        <span class="mega-badge" data-mp-badge>유통·구매</span>
        <h3 data-mp-title>KT커머스 통합구매 AI 가격 협상</h3>
        <p data-mp-desc>수만 건의 실거래 데이터 기반으로 연 28,000건 이상의 B2B 구매 가격 협상을 상용 자동화했습니다.</p>
        <div class="mega-preview-stat">
          <strong data-mp-stat-val>28,000+건/년</strong>
          <span data-mp-stat-label>ITU AI for Good 2025 수상</span>
        </div>
        <div><a class="btn btn-primary btn-sm" data-mp-cta href="/cases/kt-commerce/">사례 상세 보기 →</a></div>
      </div>
      <div class="mega-preview-media">
        <img data-mp-img src="/assets/photos/itu-winner-certificate-2025.webp" alt="사례 미리보기">
      </div>
    </div>
  </div>
</div>

<!-- Mega-Menu: Company -->
<div class="mega-panel" data-mega-panel="company" role="region" aria-label="회사 소개 메뉴">
  <div class="container mega-grid">
    <div class="mega-left">
      <div class="mega-eyebrow">About (주)에이아이오투오</div>
      <ul class="mega-list">
        <li><a class="mega-item-link is-active" href="/company/" data-mega-preview data-badge="기업 개요" data-title="산업 현장의 AX를 실행하는 에이전틱 AI 기업" data-desc="2017년 설립, 최근 4년 연속 매출 100억 원 이상 영업이익 흑자. 신한투자증권과 IPO를 준비하는 검증된 AI 기업입니다." data-stat-val="4년 연속 100억+" data-stat-label="영업이익 흑자 · 신한투자증권 상장 주관" data-img="/assets/photos/daegu-growth-2025-08.webp"><span class="mega-icon">CO</span><span class="mega-item-text"><strong>기업 개요 & 리더십</strong><span>안성민 대표(기가지니 개발) · 미션·비전</span></span></a></li>
        <li><a class="mega-item-link" href="/company/#awards" data-mega-preview data-badge="수상 & 인증" data-title="UN ITU · 대한민국 AI 혁신대상 · 국가품질혁신" data-desc="국내외 권위 있는 AI·품질 시상과 과기정통부 우수 기업부설연구소 지정으로 기술력을 입증했습니다." data-stat-val="320팀 중 수상" data-stat-label="UN ITU AI for Good 2025 Finance" data-img="/assets/photos/korea-ai-award-2025-11.webp"><span class="mega-icon">AW</span><span class="mega-item-text"><strong>수상 & 인증</strong><span>ITU 2025 · 우수 기업부설연구소 · ISO 9001</span></span></a></li>
        <li><a class="mega-item-link" href="/company/#history" data-mega-preview data-badge="주요 연혁" data-title="2017년 설립부터 2026년 글로벌 AX까지" data-desc="22개의 공식 이정표로 확인하는 AIO2O의 상용화·R&D·글로벌 확장 궤적." data-stat-val="22개 이정표" data-stat-label="2017.08 설립 ~ 2026년 현재" data-img="/assets/photos/quality-contest-2025-08.webp"><span class="mega-icon">HI</span><span class="mega-item-text"><strong>연혁 (2017–2026)</strong><span>주요 사업·수상·선정·IR 타임라인</span></span></a></li>
        <li><a class="mega-item-link" href="/company/#locations" data-mega-preview data-badge="글로벌 3대 거점" data-title="대구 본사 · 판교 연구소 · 베트남 하노이 지사" data-desc="국내 본사와 판교 KT빌딩 R&D 연구소, 하노이 글로벌 지사를 연결해 신속한 개발과 사업화를 수행합니다." data-stat-val="3개 거점" data-stat-label="대구 · 판교 · 하노이" data-img="/assets/photos/ms-ignite-2025.webp"><span class="mega-icon">GL</span><span class="mega-item-text"><strong>파트너 & 글로벌 거점</strong><span>13+ 파트너 생태계 · 오시는 길</span></span></a></li>
      </ul>
    </div>
    <div class="mega-right">
      <div class="mega-preview-copy">
        <span class="mega-badge" data-mp-badge>기업 개요</span>
        <h3 data-mp-title>산업 현장의 AX를 실행하는 에이전틱 AI 기업</h3>
        <p data-mp-desc>2017년 설립, 최근 4년 연속 매출 100억 원 이상 영업이익 흑자. 신한투자증권과 IPO를 준비하는 검증된 AI 기업입니다.</p>
        <div class="mega-preview-stat">
          <strong data-mp-stat-val>4년 연속 100억+</strong>
          <span data-mp-stat-label>영업이익 흑자 · 신한투자증권 상장 주관</span>
        </div>
        <div><a class="btn btn-primary btn-sm" data-mp-cta href="/company/">회사 소개 보기 →</a></div>
      </div>
      <div class="mega-preview-media">
        <img data-mp-img src="/assets/photos/daegu-growth-2025-08.webp" alt="회사 소개 미리보기">
      </div>
    </div>
  </div>
</div>

<!-- Mobile Drawer -->
<div class="mobile-drawer" id="mobile-drawer" aria-label="모바일 내비게이션">
  <div class="mobile-nav-group">
    <a class="mobile-nav-title" href="/solutions/">솔루션</a>
    <div class="mobile-nav-sub">
      <a href="/solutions/negotiation/">AI 협상 (NEGOTIUM · NEGO WIZ)</a>
      <a href="/solutions/marketing/">AI 마케팅 자동화 (ADO2 · 무빙포스터 · 새로세로)</a>
      <a href="/solutions/infinith/">INFINITH (메디컬·기업 AX 전략)</a>
      <a href="/solutions/on-device/">온디바이스 AI (셋톱박스 음성 AI)</a>
    </div>
  </div>
  <div class="mobile-nav-group">
    <a class="mobile-nav-title" href="/cases/">고객 사례</a>
    <div class="mobile-nav-sub">
      <a href="/cases/kt-commerce/">KT커머스 통합구매 AI 협상</a>
      <a href="/cases/geumnam-market/">성동구 금남시장 135개 점포</a>
      <a href="/cases/kt/">KT 상생협력 R&D · MWC 2026</a>
      <a href="/cases/podium/">포디움앤컴퍼니 · 강남미인</a>
      <a href="/cases/marusys/">마르시스 베트남 Pay-TV</a>
    </div>
  </div>
  <div class="mobile-nav-group">
    <a class="mobile-nav-title" href="/notes/">현장 노트</a>
    <div class="mobile-nav-sub">
      <a href="/notes/">전체 현장·기술 노트 5편 보기</a>
      <a href="/news/">뉴스룸 (보도자료 36건)</a>
      <a href="/faq/">자주 묻는 질문 (FAQ 24선)</a>
    </div>
  </div>
  <div class="mobile-nav-group">
    <a class="mobile-nav-title" href="/company/">회사 소개</a>
    <div class="mobile-nav-sub">
      <a href="/company/">기업 개요 & 리더십</a>
      <a href="/company/#awards">수상 & 인증</a>
      <a href="/company/#history">연혁 (2017–2026)</a>
      <a href="/company/#locations">대구 본사 · 판교 연구소 · 하노이 지사</a>
    </div>
  </div>
  <div style="margin-top:24px;display:flex;flex-direction:column;gap:10px;">
    <a class="btn btn-primary" href="/contact/">도입 상담 신청 →</a>
    <a class="btn btn-secondary" href="tel:070-4260-8310">전화 문의 070-4260-8310</a>
  </div>
</div>
"""

def render_footer() -> str:
    return """
<footer class="site-footer" role="contentinfo">
  <div class="container">
    <div class="footer-grid">
      <div class="footer-brand">
        <a href="/" aria-label="AIO2O 홈"><img src="/assets/aio2o-wordmark.svg" alt="AIO2O 로고" width="144" height="24"></a>
        <p><strong>주식회사 에이아이오투오 (AIO2O)</strong><br>대표이사 안성민 · 설립일 2017년 8월 16일<br>AI 협상, AI 마케팅 자동화, 메디컬 AX, 온디바이스 음성 AI를 산업 현장에 상용 공급하는 에이전틱 AI 전문기업입니다.</p>
        <p style="font-size:0.8rem;color:#64748b;">
          대구 본사: 대구광역시 북구 옥산로 111 유니콘랩 대구 A05호<br>
          판교 연구소: 경기도 성남시 수정구 금토로 32 KT판교빌딩 East 504호<br>
          해외 지사: 베트남 하노이 지사<br>
          전화: 070-4260-8310 / 010-2755-6463 · 이메일: contact@o2o.kr / sales@o2o.kr
        </p>
      </div>
      <div class="footer-col">
        <h4>솔루션</h4>
        <ul>
          <li><a href="/solutions/">솔루션 전체 보기</a></li>
          <li><a href="/solutions/negotiation/">AI 협상 (NEGOTIUM)</a></li>
          <li><a href="/solutions/marketing/">AI 마케팅 자동화 (ADO2)</a></li>
          <li><a href="/solutions/infinith/">INFINITH (메디컬·AX)</a></li>
          <li><a href="/solutions/on-device/">온디바이스 AI</a></li>
        </ul>
      </div>
      <div class="footer-col">
        <h4>고객 사례</h4>
        <ul>
          <li><a href="/cases/">전체 사례 (10+)</a></li>
          <li><a href="/cases/kt-commerce/">KT커머스 AI 협상</a></li>
          <li><a href="/cases/geumnam-market/">금남시장 135개 점포</a></li>
          <li><a href="/cases/kt/">KT · MWC 2026</a></li>
          <li><a href="/cases/podium/">포디움 · 강남미인</a></li>
          <li><a href="/cases/marusys/">마르시스 베트남</a></li>
        </ul>
      </div>
      <div class="footer-col">
        <h4>리소스 & 뉴스</h4>
        <ul>
          <li><a href="/notes/">현장 기술 노트</a></li>
          <li><a href="/news/">뉴스룸 (36건)</a></li>
          <li><a href="/faq/">자주 묻는 질문 (FAQ)</a></li>
          <li><a href="/llms.txt">AI 에이전트 색인 (llms.txt)</a></li>
          <li><a href="/llms-full.txt">전체 기업 팩트 (llms-full.txt)</a></li>
        </ul>
      </div>
      <div class="footer-col">
        <h4>회사 정보</h4>
        <ul>
          <li><a href="/company/">기업 개요 & 리더십</a></li>
          <li><a href="/company/#awards">수상 & 인증</a></li>
          <li><a href="/company/#history">연혁 (2017–2026)</a></li>
          <li><a href="/company/#partners">파트너 생태계</a></li>
          <li><a href="/company/#locations">글로벌 3대 거점</a></li>
          <li><a href="/contact/">도입 상담 문의</a></li>
        </ul>
      </div>
    </div>
    <div class="footer-bottom">
      <span>© 2017–2026 AIO2O Inc. (주식회사 에이아이오투오). All rights reserved.</span>
      <div class="footer-meta-links">
        <a href="/sitemap.xml">Sitemap</a>
        <a href="/llms.txt">llms.txt</a>
        <a href="/data/knowledge-graph.json">Knowledge Graph JSON</a>
        <a href="/contact/">문의하기</a>
      </div>
    </div>
  </div>
</footer>

<!-- Floating Contextual AI Concierge (Fold-Safe on Home) -->
<button class="ai-fab" id="ai-fab" type="button" aria-label="AIO2O AI 컨시어지 열기">
  <span style="width:9px;height:9px;border-radius:50%;background:#38bdf8;box-shadow:0 0 10px #38bdf8;"></span>
  <span>AIO2O AI 상담</span>
</button>
<aside class="ai-drawer" id="ai-drawer" hidden aria-label="AIO2O AI 컨시어지">
  <div class="ai-drawer-head">
    <div>
      <strong>AIO2O AI 어시스턴트</strong>
      <span>공식 검증 팩트 기반 실시간 안내</span>
    </div>
    <button class="ai-drawer-close" id="ai-close" type="button" aria-label="닫기">✕</button>
  </div>
  <div class="ai-drawer-log" id="ai-log">
    <div class="ai-msg ai-msg--bot">안녕하세요! (주)에이아이오투오(AIO2O) 공식 AI 어시스턴트입니다. AI 협상(NEGOTIUM), AI 마케팅 자동화(ADO2), INFINITH, 온디바이스 AI 및 도입 사례에 대해 물어보세요.</div>
  </div>
  <div class="ai-prompts">
    <button class="ai-prompt-chip" type="button" data-ai-prompt="AI 협상 도입 성과는?">AI 협상 성과</button>
    <button class="ai-prompt-chip" type="button" data-ai-prompt="ADO2 마케팅 자동화란?">ADO2 소개</button>
    <button class="ai-prompt-chip" type="button" data-ai-prompt="수상 실적과 회사 거점은?">수상·거점</button>
    <button class="ai-prompt-chip" type="button" data-ai-prompt="도입 상담 연락처는?">도입 문의</button>
  </div>
  <form class="ai-drawer-form" id="ai-form">
    <input id="ai-input" type="text" placeholder="궁금한 솔루션이나 사례를 입력하세요..." autocomplete="off">
    <button class="btn btn-primary btn-sm" type="submit">전송</button>
  </form>
</aside>
"""

def org_jsonld():
    return {
        "@type": "Organization",
        "@id": f"{BASE_URL}/#organization",
        "name": "주식회사 에이아이오투오 (AIO2O)",
        "alternateName": ["AIO2O", "AI오투오", "(주)에이아이오투오"],
        "url": BASE_URL,
        "logo": f"{BASE_URL}/assets/aio2o-wordmark.svg",
        "foundingDate": "2017-08-16",
        "founder": {"@type": "Person", "name": "안성민", "jobTitle": "대표이사"},
        "telephone": "+82-70-4260-8310",
        "email": "contact@o2o.kr",
        "description": "AI 협상(NEGOTIUM), AI 마케팅 자동화(ADO2·무빙포스터·새로세로), 메디컬 AX(INFINITH), 온디바이스 음성 AI를 산업 현장에 상용 공급하는 에이전틱 AI 전문기업"
    }

def render_page(*, path: str, title: str, description: str, active_nav: str, body_html: str, page_key: str = "sub", extra_ld=None, breadcrumbs=None) -> str:
    canonical = f"{BASE_URL}{path}"
    graph = [
        org_jsonld(),
        {
            "@type": "WebPage",
            "@id": f"{canonical}#webpage",
            "url": canonical,
            "name": title,
            "description": description,
            "inLanguage": "ko-KR",
            "isPartOf": {"@id": f"{BASE_URL}/#organization"}
        }
    ]
    if breadcrumbs:
        graph.append({
            "@type": "BreadcrumbList",
            "itemListElement": [
                {"@type": "ListItem", "position": idx + 1, "name": name, "item": f"{BASE_URL}{href}"}
                for idx, (name, href) in enumerate(breadcrumbs)
            ]
        })
    if extra_ld:
        if isinstance(extra_ld, list):
            graph.extend(extra_ld)
        else:
            graph.append(extra_ld)

    ld_json = json.dumps({"@context": "https://schema.org", "@graph": graph}, ensure_ascii=False)

    return f"""<!DOCTYPE html>
<html lang="ko">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>{esc(title)}</title>
  <meta name="description" content="{esc(description)}">
  <link rel="canonical" href="{canonical}">
  <meta name="robots" content="index, follow, max-image-preview:large">
  <meta name="theme-color" content="#040812">

  <!-- Open Graph & KakaoTalk Rich Card -->
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="AIO2O · (주)에이아이오투오">
  <meta property="og:locale" content="ko_KR">
  <meta property="og:url" content="{canonical}">
  <meta property="og:title" content="{esc(title)}">
  <meta property="og:description" content="{esc(description)}">
  <meta property="og:image" content="{BASE_URL}/assets/og-image.png">
  <meta property="og:image:secure_url" content="{BASE_URL}/assets/og-image.png">
  <meta property="og:image:type" content="image/png">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="{esc(title)}">
  <meta name="twitter:description" content="{esc(description)}">
  <meta name="twitter:image" content="{BASE_URL}/assets/og-image.png">

  <link rel="icon" type="image/svg+xml" href="/assets/aio2o-favicon.svg">
  <link rel="manifest" href="/manifest.webmanifest">
  <link rel="preconnect" href="https://cdn.jsdelivr.net" crossorigin>
  <link rel="preconnect" href="https://fonts.googleapis.com" crossorigin>
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css">
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@500;700&family=Plus+Jakarta+Sans:wght@600;700;800&display=swap">
  <link rel="stylesheet" href="/assets/styles.css">

  <script>
    (function(){{try{{if(localStorage.getItem('aio2o_theme')==='light')document.documentElement.setAttribute('data-theme','light');}}catch(e){{}}}})();
  </script>
  <script type="application/ld+json">{ld_json}</script>
</head>
<body data-page="{page_key}">
{render_header(active_nav)}
<main id="main-content">
{body_html}
</main>
{render_footer()}
<script src="/assets/app.js" defer></script>
</body>
</html>
"""

def cta_band(title="현장의 숫자를 바꾸는 에이전틱 AI, 지금 검토해 보세요", sub="구매 협상, 마케팅 자동화, 메디컬 AX, 온디바이스 음성 AI까지 귀사 환경에 맞는 도입 범위와 기대 효과를 구체적으로 안내해 드립니다.") -> str:
    return f"""
<section class="section">
  <div class="container">
    <div class="cta-band" data-reveal>
      <div class="eyebrow" style="color:#bae6fd;justify-content:center;">ENTERPRISE AX CONSULTATION</div>
      <h2>{esc(title)}</h2>
      <p>{esc(sub)}</p>
      <div class="cta-band-actions">
        <a class="btn btn-white btn-lg" href="/contact/">도입 상담 신청하기 →</a>
        <a class="btn btn-ghost-white btn-lg" href="/cases/">검증된 고객 사례 보기</a>
      </div>
    </div>
  </div>
</section>
"""

def write_page(rel_path: str, html_str: str):
    target = OUT_DIR / rel_path
    target.parent.mkdir(parents=True, exist_ok=True)
    target.write_text(html_str, encoding="utf-8")

# ---------------------------------------------------------------------------
# PAGE 1: CORPORATE FLAGSHIP HOMEPAGE (/)
# ---------------------------------------------------------------------------
def build_home():
    # Partner marquee items (duplicated once for seamless 50% infinite scroll)
    partner_pills = "".join(
        f'<div class="partner-pill"><img src="{p["logo"]}" alt="{esc(p["name"])}" loading="lazy"></div>'
        for p in PARTNERS
    )
    partner_pills += '<div class="partner-pill"><span>KT 상생협력 R&amp;D</span></div>'
    marquee_html = partner_pills + partner_pills

    # Stories carousel cards (first 8 diverse real customer cases)
    stories_html = ""
    for c in ALL_CASES[:8]:
        href = f"/cases/{c['slug']}/" if c.get("has_page") else c.get("href", "/cases/")
        stories_html += f"""
        <article class="story-card">
          <img class="story-card-bg" src="{c['img']}" alt="{esc(c['client'])}" loading="lazy">
          <div class="story-card-scrim"></div>
          <div class="story-card-content">
            <span class="story-pill">{esc(c['cat_label'])}</span>
            <span class="story-client">{esc(c['client'])} · {esc(c['industry'])}</span>
            <h3>{esc(c['headline'])}</h3>
            <p class="story-metric">{esc(c['metric'])}</p>
            <div style="margin-top:8px;">
              <a class="btn btn-white btn-sm" href="{href}">사례 살펴보기 →</a>
            </div>
          </div>
        </article>
        """

    # Knowledge Hub 3-tab content (Notes, Latest News, Adoption Guides)
    notes_cards = ""
    for n in RAW_NOTES[:3]:
        img = MEDIA_MAP.get(n.get("cover", ""), {}).get("url", "/assets/photos/itu-winner-certificate-2025.webp")
        notes_cards += f"""
        <article class="hub-card">
          <img class="hub-card-img" src="{img}" alt="{esc(n['title'])}" loading="lazy">
          <div class="hub-card-body">
            <span class="hub-card-meta">FIELD NOTE · {esc(n.get('date',''))}</span>
            <h3>{esc(n['title'])}</h3>
            <p>{esc(n.get('summary',''))}</p>
            <a class="hub-card-link" href="/notes/{n['id']}/">기록 전문 읽기 →</a>
          </div>
        </article>
        """

    news_cards = ""
    for item in [x for x in RAW_NEWS if x.get("publish", True)][:3]:
        img_id = RAW_NEWS_IMG.get(item.get("id", ""), "")
        img = MEDIA_MAP.get(img_id, {}).get("url", "/assets/photos/mwc-2026-kt-booth.webp")
        news_cards += f"""
        <article class="hub-card">
          <img class="hub-card-img" src="{img}" alt="{esc(item['title'])}" loading="lazy">
          <div class="hub-card-body">
            <span class="hub-card-meta">{esc(item.get('outlet','보도'))} · {esc(item.get('date',''))}</span>
            <h3>{esc(item['title'])}</h3>
            <p>{esc(item.get('summary','')[:120])}...</p>
            <a class="hub-card-link" href="/news/">뉴스룸에서 보기 →</a>
          </div>
        </article>
        """

    guide_cards = """
      <article class="hub-card">
        <img class="hub-card-img" src="/assets/photos/photonics-korea-2025-11.webp" alt="AI 협상 도입 검토" loading="lazy">
        <div class="hub-card-body">
          <span class="hub-card-meta">ADOPTION GUIDE · AI 협상</span>
          <h3>AI 구매 협상 도입 전 데이터·승인 기준 체크리스트</h3>
          <p>반복 구매 품목, 과거 거래 단가, 예외 승인 조건 등 NEGOTIUM 도입 전 준비사항을 정리했습니다.</p>
          <a class="hub-card-link" href="/notes/ai-negotiation-adoption-review/">도입 가이드 읽기 →</a>
        </div>
      </article>
      <article class="hub-card">
        <img class="hub-card-img" src="/assets/product/ado2-app-entry-2026-09.webp" alt="AI 마케팅 콘텐츠 운영" loading="lazy">
        <div class="hub-card-body">
          <span class="hub-card-meta">ADOPTION GUIDE · AI 마케팅</span>
          <h3>AI 마케팅 콘텐츠 검수 및 멀티채널 운영 기준</h3>
          <p>ADO2로 생성한 이미지·숏폼 영상의 브랜드 톤 검수와 채널별 자동 배포 운영 흐름을 안내합니다.</p>
          <a class="hub-card-link" href="/notes/marketing-content-operation-review/">운영 가이드 읽기 →</a>
        </div>
      </article>
      <article class="hub-card">
        <img class="hub-card-img" src="/assets/photos/apac-tv-summit-2025.webp" alt="온디바이스 도입 상담" loading="lazy">
        <div class="hub-card-body">
          <span class="hub-card-meta">ADOPTION GUIDE · 도입 문의</span>
          <h3>솔루션별 맞춤 데모 및 PoC 상담 준비 안내</h3>
          <p>귀사의 산업군과 목표 KPI에 맞춰 가장 빠른 PoC 일정과 기대 효과를 설계해 드립니다.</p>
          <a class="hub-card-link" href="/contact/">도입 상담 바로가기 →</a>
        </div>
      </article>
    """

    # Top 6 FAQs preview
    faq_preview = ""
    pub_faqs = [f for f in RAW_FAQ if f.get("publish", True) and f.get("answer")]
    for f in pub_faqs[:6]:
        faq_preview += f"""
        <details class="faq-item">
          <summary><span><span class="faq-cat-pill">{esc(f.get('category','일반'))}</span>{esc(f['question'])}</span></summary>
          <div class="faq-body">{esc(f['answer'])}</div>
        </details>
        """

    body = f"""
<!-- 1. FULL-BLEED 100vw x 100dvh IMMERSIVE 3D HOLOGRAPHIC QUANTUM HERO -->
<section class="hero-immersive" aria-label="AIO2O 풀스크린 3D 지식 양자화 히어로">
  <!-- Edge-to-Edge 60fps 3D Universe Canvas -->
  <canvas id="quantum-canvas" class="hero-canvas-full" aria-label="AIO2O 18개 검증 실적 풀스크린 3D 인터랙티브 구체"></canvas>
  <div class="hero-vignette" aria-hidden="true"></div>

  <!-- Floating HUD Layer -->
  <div class="hero-hud container">
    <!-- Top Row: Executive Title Overlay (Left) + 3-State Morph Controls (Right) -->
    <div class="hero-hud-top">
      <div class="hero-editorial">
        <div class="hero-eyebrow"><span class="pulse-dot"></span>AGENTIC AI FOR ENTERPRISES · EST. 2017</div>
        <h1 class="hero-display">산업 현장에서 숫자로 증명하는<br><span class="text-gradient">에이전틱 AI 기업, AIO2O</span></h1>
        <p class="hero-lead-compact">AI 협상(NEGOTIUM) · AI 마케팅(ADO2·무빙포스터·새로세로) · INFINITH · 온디바이스 음성 AI</p>
        <div class="hero-cta-row">
          <a class="btn btn-primary" href="/contact/">도입 상담 신청 →</a>
          <a class="btn btn-ghost-white" href="#film">▶ 1분 7초 영상</a>
        </div>
      </div>

      <div class="hero-controls-cluster">
        <div class="stage-modes-glass" role="group" aria-label="3D 시각화 상태 전환">
          <button class="mode-btn" type="button" data-sphere-mode="0">00 일반 웹</button>
          <button class="mode-btn is-active" type="button" data-sphere-mode="1">01 지식 양자화</button>
          <button class="mode-btn" type="button" data-sphere-mode="2">02 AI 시선</button>
        </div>
        <div class="hero-telemetry-hint">
          <span class="stage-badge" id="stage-badge">STATE 01 · 18 VERIFIED QUANTA · DRAG 3D</span>
        </div>

        <!-- Floating Glass Node Dossier (opens on node click or axis filter) -->
        <div class="hero-dossier" id="stage-inspector" hidden>
          <div class="hero-dossier-head">
            <span class="stage-inspector-cat" id="ins-cat">AI 협상</span>
            <button type="button" class="hero-dossier-close" id="ins-close" aria-label="닫기">✕</button>
          </div>
          <div class="stage-inspector-title" id="ins-title">KT커머스 통합구매 상용 운영</div>
          <div class="stage-inspector-desc" id="ins-desc">연간 28,000건 이상 가격 협상 자동화</div>
          <a class="stage-inspector-cta" id="ins-cta" href="/cases/kt-commerce/">상세 사례 보기 →</a>
        </div>
      </div>
    </div>

    <!-- Bottom Command Dock: Verified KPIs + 6-Axis Interactive Constellation Filter + Scroll Cue -->
    <div class="hero-dock">
      <div class="hero-dock-kpis">
        <div class="dock-kpi"><strong>+6.15%</strong><span>AI 협상 이익률</span></div>
        <div class="dock-kpi"><strong>28,000+</strong><span>연 상용 협상</span></div>
        <div class="dock-kpi"><strong>-90%</strong><span>제작 시간 단축</span></div>
        <div class="dock-kpi"><strong>20+년</strong><span>온디바이스 AI</span></div>
      </div>

      <div class="hero-dock-axes" role="group" aria-label="3D 지식 축 필터">
        <button class="axis-pill is-active" type="button" data-axis-filter="all">전체 18</button>
        <button class="axis-pill" type="button" data-axis-filter="negotiation">AI 협상</button>
        <button class="axis-pill" type="button" data-axis-filter="marketing">AI 마케팅</button>
        <button class="axis-pill" type="button" data-axis-filter="on-device">온디바이스</button>
        <button class="axis-pill" type="button" data-axis-filter="awards">수상·검증</button>
        <button class="axis-pill" type="button" data-axis-filter="partners">파트너</button>
        <button class="axis-pill" type="button" data-axis-filter="company">기업·거점</button>
      </div>

      <a class="hero-scroll-cue" href="#workbench" aria-label="아래로 스크롤">
        <span>EXPLORE</span>
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true"><path d="M7 2v10M3 8l4 4 4-4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>
      </a>
    </div>
  </div>
</section>

<!-- 2. SALESFORCE-STYLE INTERACTIVE TABBED LIVE PRODUCT WORKBENCH -->
<section class="section" id="workbench">
  <div class="container">
    <div class="section-head is-center" data-reveal>
      <div class="eyebrow">INTERACTIVE LIVE WORKBENCH</div>
      <h2 class="section-title">비즈니스의 모든 현장이 AI 에이전트로 맞물려 작동합니다</h2>
      <p class="section-lead">단순 데모가 아닌 상용 현장에서 매일 실행되는 AIO2O 4대 에이전틱 AI의 실시간 작동 메커니즘을 확인하세요.</p>
    </div>

    <div class="workbench-tabs" id="wb-tabs" role="tablist">
      <button class="wb-tab is-active" type="button" role="tab" data-wb-tab="0" aria-selected="true">NEGOTIUM · AI 협상</button>
      <button class="wb-tab" type="button" role="tab" data-wb-tab="1" aria-selected="false">ADO2 · AI 마케팅 자동화</button>
      <button class="wb-tab" type="button" role="tab" data-wb-tab="2" aria-selected="false">INFINITH · 메디컬 AX</button>
      <button class="wb-tab" type="button" role="tab" data-wb-tab="3" aria-selected="false">On-Device · 음성 AI</button>
      <div class="wb-controls">
        <button class="icon-circle-btn" id="wb-prev" type="button" aria-label="이전 탭">‹</button>
        <button class="icon-circle-btn" id="wb-pause" type="button" aria-label="자동 전환 일시정지">❚❚</button>
        <button class="icon-circle-btn" id="wb-next" type="button" aria-label="다음 탭">›</button>
      </div>
    </div>

    <div class="workbench-frame" data-reveal>
      <div class="wb-progress-track"><div class="wb-progress-fill" id="wb-progress"></div></div>

      <!-- Tab 0: NEGOTIUM -->
      <div class="wb-panel" data-wb-panel="0">
        <div class="wb-copy">
          <div class="eyebrow">NEGOTIUM · NEGO WIZ</div>
          <h3>공급사와 24시간 대화하며 최적 단가를 합의하는 AI 협상</h3>
          <p>담당자 인력에 묶여 있던 수만 건의 반복 구매 협상을 AI가 품목·물량·물가지수 기반으로 전략 수립 후 직접 수행합니다.</p>
          <ul class="wb-bullet-list">
            <li>KT커머스 통합구매 상용 운영 — 연간 28,000건 이상 협상 자동화</li>
            <li>영업이익률 평균 +5~6%(현장 +6.15%, -3.2% → +2.23%) 개선</li>
            <li>업체당 협상 소요 시간 0.5~1일에서 5분 이내로 단축</li>
          </ul>
          <a class="btn btn-primary" href="/solutions/negotiation/">AI 협상 상세 보기 →</a>
        </div>
        <div class="wb-stage">
          <div style="display:flex;justify-content:space-between;align-items:center;font-family:var(--font-mono);font-size:0.74rem;color:#93c5fd;">
            <span>LIVE ENGINE · PRICE CONVERGENCE</span>
            <span>ITU 2025 WINNER</span>
          </div>
          <canvas data-canvas="nego" aria-label="AI 협상 가격 수렴 실시간 그래프"></canvas>
          <div class="floating-tile" style="top:48px;right:18px;">+6.15% Margin</div>
          <div class="floating-tile delay-1" style="bottom:18px;left:18px;">연 28,000+건 상용</div>
        </div>
      </div>

      <!-- Tab 1: ADO2 -->
      <div class="wb-panel" data-wb-panel="1" hidden>
        <div class="wb-copy">
          <div class="eyebrow">ADO2 · 무빙포스터 · 새로세로</div>
          <h3>URL 하나로 콘텐츠 제작·배포·성과 관리까지 전주기 자동화</h3>
          <p>업체명이나 URL만 입력하면 AI 에이전트가 매장을 분석해 업종 맞춤 이미지·숏폼 영상·테마 음원을 만들고 채널에 자동 배포합니다.</p>
          <ul class="wb-bullet-list">
            <li>KT 상생협력 R&amp;D 공동 개발, MWC 2026 KT 상생협력관 글로벌 공개</li>
            <li>성동구 금남시장운영회 약 135개 점포 상생 홍보 자동화 MOU</li>
            <li>콘텐츠 제작 시간 -90%, 비용 -70%, 도입 매장 매출 평균 +25%</li>
          </ul>
          <a class="btn btn-primary" href="/solutions/marketing/">AI 마케팅 자동화 보기 →</a>
        </div>
        <div class="wb-stage" style="padding:0;overflow:hidden;">
          <img src="/assets/product/ado2-content-complete.webp" alt="ADO2 콘텐츠 완성 및 채널 배포 화면" style="width:100%;height:100%;min-height:340px;object-fit:cover;">
          <div class="floating-tile" style="top:16px;left:16px;">제작 시간 -90%</div>
          <div class="floating-tile delay-1" style="bottom:16px;right:16px;">MWC 2026 KT 공동공개</div>
        </div>
      </div>

      <!-- Tab 2: INFINITH -->
      <div class="wb-panel" data-wb-panel="2" hidden>
        <div class="wb-copy">
          <div class="eyebrow">INFINITH · MEDICAL &amp; ENTERPRISE AX</div>
          <h3>AI 검색 시대의 브랜드 가시성과 메디컬 마케팅 전략 플래너</h3>
          <p>의료 클리닉과 전문 기업이 AI 답변 엔진에서 정확히 추천·인용되도록 공식 정보를 구조화하고 캠페인 기획부터 성과 측정까지 자동화합니다.</p>
          <ul class="wb-bullet-list">
            <li>뷰성형외과 도입 — 의료 클리닉 전용 AI 전략 플래너 상용 운영</li>
            <li>구조화 적용 후 AI 답변 언급률 1~2/10에서 9+/10으로 실측 개선</li>
            <li>멀티 AI(GPT·Claude·Gemini) 교차 검증 '트리플픽' 분석 역량 보유</li>
          </ul>
          <a class="btn btn-primary" href="/solutions/infinith/">INFINITH 상세 보기 →</a>
        </div>
        <div class="wb-stage" style="padding:0;overflow:hidden;">
          <img src="/assets/product/infinith-landing.webp" alt="INFINITH 의료 클리닉 AI 마케팅 전략 플래너" style="width:100%;height:100%;min-height:340px;object-fit:cover;">
          <div class="floating-tile" style="top:16px;right:16px;">AI 언급 9+ / 10</div>
          <div class="floating-tile delay-2" style="bottom:16px;left:16px;">뷰성형외과 도입</div>
        </div>
      </div>

      <!-- Tab 3: On-Device -->
      <div class="wb-panel" data-wb-panel="3" hidden>
        <div class="wb-copy">
          <div class="eyebrow">ON-DEVICE AI · EDGE VOICE DSP</div>
          <h3>클라우드 지연 없이 기기 안에서 즉시 작동하는 초경량 음성 AI</h3>
          <p>20년 이상의 셋톱박스·SoC 납품 경험과 기가지니 개발 리더십을 바탕으로 TV 에코와 생활 소음을 실시간 제거하는 온디바이스 AI를 공급합니다.</p>
          <ul class="wb-bullet-list">
            <li>방송·통신 셋톱박스, AI 리모컨, 스마트 가전 SoC 초경량 탑재</li>
            <li>KT스카이라이프 AI 음성 리모컨·VOD 추천 및 APAC Pay-TV 확장</li>
            <li>외부 서버 전송 없는 프라이버시 보호 및 밀리초(ms) 단위 즉시 응답</li>
          </ul>
          <a class="btn btn-primary" href="/solutions/on-device/">온디바이스 AI 상세 보기 →</a>
        </div>
        <div class="wb-stage">
          <div style="display:flex;justify-content:space-between;align-items:center;font-family:var(--font-mono);font-size:0.74rem;color:#93c5fd;">
            <span>LIVE DSP · TV ECHO &amp; NOISE CANCELLATION</span>
            <span>20+ YEARS SOC</span>
          </div>
          <canvas data-canvas="acoustic" aria-label="온디바이스 음성 AI 잡음 제거 파형"></canvas>
          <div class="floating-tile" style="top:48px;right:18px;">Zero Cloud Latency</div>
          <div class="floating-tile delay-1" style="bottom:18px;left:18px;">TV 에코 실시간 제거</div>
        </div>
      </div>
    </div>
  </div>
</section>

<!-- PARTNER LOGO MARQUEE WALL -->
<section class="partner-wall" aria-label="주요 파트너 및 고객사">
  <div class="container">
    <p class="partner-wall-label">통신 · 유통 · 금융 · 의료 · 공공 · 글로벌 미디어까지 — AIO2O와 함께 현장의 AX를 실현한 파트너</p>
  </div>
  <div class="marquee-viewport">
    <div class="marquee-track">{marquee_html}</div>
  </div>
</section>

<!-- 3. SIGNATURE SALESFORCE STICKY SCROLL-STACKING 5-CARD PLATFORM DECK -->
<section class="sf-stack-section" id="sf-stack" aria-label="AIO2O 엔터프라이즈 AI 스택">
  <div class="container">
    <div class="section-head is-center" data-reveal>
      <div class="eyebrow">AGENTIC ENTERPRISE ARCHITECTURE</div>
      <h2 class="section-title">AIO2O로 가동되는 에이전트 기반 엔터프라이즈</h2>
      <p class="section-lead">스크롤할수록 한 층씩 쌓이는 AIO2O의 5대 코어 레이어. 각 카드에서 전용 솔루션 페이지로 바로 이동해 상세 아키텍처와 도입 가이드를 확인하세요.</p>
    </div>

    <div class="sf-stack-layout">
      <!-- Left Floating Sticky Glass Icon Rail (Exact Salesforce Pattern) -->
      <nav class="sf-stack-rail" aria-label="플랫폼 스택 빠른 이동">
        <button class="sf-rail-btn is-active" type="button" aria-label="AIO2O Platform">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 12 12 17 22 12"/><polyline points="2 17 12 22 22 17"/></svg>
          <span class="sf-rail-tooltip">AIO2O Platform</span>
        </button>
        <button class="sf-rail-btn" type="button" aria-label="NEGOTIUM AI 협상">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
          <span class="sf-rail-tooltip">NEGOTIUM · AI 협상</span>
        </button>
        <button class="sf-rail-btn" type="button" aria-label="ADO2 AI 마케팅">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>
          <span class="sf-rail-tooltip">ADO2 · AI 마케팅</span>
        </button>
        <button class="sf-rail-btn" type="button" aria-label="INFINITH 메디컬 AX">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M12 8v8M8 12h8"/></svg>
          <span class="sf-rail-tooltip">INFINITH · 메디컬 AX</span>
        </button>
        <button class="sf-rail-btn" type="button" aria-label="On-Device AI">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3"/></svg>
          <span class="sf-rail-tooltip">On-Device AI</span>
        </button>
      </nav>

      <!-- 5 Physically Stacking 3D Perspective Cards -->
      <div class="sf-stack-cards">
        <!-- CARD 01: Platform Overview -->
        <article class="sf-card sf-card--platform" style="--card-i: 0;">
          <div class="sf-card-tabbar">
            <span class="sf-card-tabbar-title">01 · 핵심 산업 시스템에서 작동하는 엔터프라이즈 에이전틱 AI</span>
            <span class="sf-card-tabbar-badge">AIO2O Platform · 코어 아키텍처</span>
          </div>
          <div class="sf-card-body">
            <div class="sf-card-copy">
              <h3>핵심 시스템에서 작동하는 엔터프라이즈 에이전틱 AI</h3>
              <p>AIO2O는 2017년부터 축적한 실거래 데이터, 과기정통부 지정 우수 기업부설연구소, 고려대 HI-AI 공동 연구를 기반으로 구매·마케팅·메디컬·온디바이스 현장에 즉시 투입되는 통합 에이전틱 AI 스택을 제공합니다.</p>
              <div class="sf-card-metrics">
                <div class="sf-card-metric"><strong>4년 연속 100억+</strong><span>매출·영업이익 흑자</span></div>
                <div class="sf-card-metric"><strong>3대 거점</strong><span>대구·판교·하노이</span></div>
              </div>
              <div class="sf-card-actions">
                <a class="btn btn-white" href="/solutions/">플랫폼 전체 살펴보기 ↗</a>
                <a class="btn btn-ghost-white" href="/company/">기업 역량 보기</a>
              </div>
            </div>
            <div class="sf-card-visual">
              <div class="iso-stack">
                <div class="iso-layer"><div><strong>NEGOTIUM · NEGO WIZ</strong><span>B2B 자율 구매 가격 협상 레이어</span></div><em>+6.15%</em></div>
                <div class="iso-layer"><div><strong>ADO2 · 무빙포스터 · 새로세로</strong><span>전주기 멀티모달 마케팅 자동화 레이어</span></div><em>-90% 시간</em></div>
                <div class="iso-layer"><div><strong>INFINITH · AI 검색 구조화</strong><span>메디컬·엔터프라이즈 전략 &amp; AEO 레이어</span></div><em>9+ / 10</em></div>
                <div class="iso-layer"><div><strong>On-Device Voice AI</strong><span>셋톱박스·가전 SoC 초경량 음성 AI 레이어</span></div><em>20+년</em></div>
              </div>
            </div>
          </div>
        </article>

        <!-- CARD 02: NEGOTIUM -->
        <article class="sf-card sf-card--negotiation" style="--card-i: 1;">
          <div class="sf-card-tabbar">
            <span class="sf-card-tabbar-title">02 · 24시간 멈추지 않는 B2B 구매 가격 협상 에이전트</span>
            <span class="sf-card-tabbar-badge">NEGOTIUM · NEGO WIZ</span>
          </div>
          <div class="sf-card-body">
            <div class="sf-card-copy">
              <h3>목적에 맞게 협상하고 이익을 만드는 AI 구매 동료</h3>
              <p>경쟁 구도, 구매 규모, 과거 실거래가, 물가 지수를 분석해 목표가와 대안 조건을 설계하고, 공급사 담당자와 직접 대화형 협상을 수행해 합의와 기록까지 완료합니다.</p>
              <div class="sf-card-metrics">
                <div class="sf-card-metric"><strong>연 28,000+건</strong><span>KT커머스 상용 자동화</span></div>
                <div class="sf-card-metric"><strong>5분 합의</strong><span>기존 0.5~1일 대비</span></div>
                <div class="sf-card-metric"><strong>ITU 2025</strong><span>UN 산하 Finance 수상</span></div>
              </div>
              <div class="sf-card-actions">
                <a class="btn btn-white" href="/solutions/negotiation/">NEGOTIUM 살펴보기 ↗</a>
                <a class="btn btn-ghost-white" href="/cases/kt-commerce/">KT커머스 사례</a>
              </div>
            </div>
            <div class="sf-card-visual">
              <div class="sf-chat-stage">
                <div class="sf-chat-head"><span>NEGOTIUM AGENT · LIVE LOG</span><span>ROUND 04 / TARGET REACHED</span></div>
                <div class="chat-bubble chat-bubble--supplier">공급사: 원자재 상승 반영으로 단가 14,800원(10,000개) 견적드립니다.</div>
                <div class="chat-bubble chat-bubble--ai">AI 협상 에이전트: 최근 6개월 물가지수 및 분기 통합 발주 물량(15,000개 확대) 조건으로 13,750원 + 정산 15일 단축안을 제안합니다.</div>
                <div class="chat-bubble chat-bubble--supplier">공급사: 물량 확대 및 조기 정산 조건이면 13,850원까지 조정 가능합니다.</div>
                <div class="chat-bubble chat-bubble--done">✓ 4분 42초 합의 완료 · 영업이익률 +6.15% 개선 · ERP 자동 기록</div>
              </div>
            </div>
          </div>
        </article>

        <!-- CARD 03: ADO2 -->
        <article class="sf-card sf-card--marketing" style="--card-i: 2;">
          <div class="sf-card-tabbar">
            <span class="sf-card-tabbar-title">03 · URL 하나로 제작·배포·성과까지 전주기 마케팅 자동화</span>
            <span class="sf-card-tabbar-badge">ADO2 · 무빙포스터 · 새로세로</span>
          </div>
          <div class="sf-card-body">
            <div class="sf-card-copy">
              <h3>촬영·편집 인력 없이 매일 돌아가는 멀티모달 마케팅 스튜디오</h3>
              <p>업체명이나 URL 하나만 입력하면 매장 강점을 파악해 이미지·숏폼 영상·테마 음원·포스터를 자동 생성하고 인스타그램·유튜브·네이버 채널 배포와 성과 개선까지 반복합니다.</p>
              <div class="sf-card-metrics">
                <div class="sf-card-metric"><strong>시간 -90%</strong><span>외주 1~2일 → 5분</span></div>
                <div class="sf-card-metric"><strong>비용 -70%</strong><span>소상공인 도입 실측</span></div>
                <div class="sf-card-metric"><strong>135개 점포</strong><span>성동구 금남시장 MOU</span></div>
              </div>
              <div class="sf-card-actions">
                <a class="btn btn-white" href="/solutions/marketing/">ADO2 살펴보기 ↗</a>
                <a class="btn btn-ghost-white" href="/cases/geumnam-market/">금남시장 사례</a>
              </div>
            </div>
            <div class="sf-card-visual">
              <div class="sf-app-showcase">
                <div class="sf-app-screen">
                  <img src="/assets/product/ado2-geumnam-stores.webp" alt="ADO2 금남시장 점포별 자동 제작 화면" loading="lazy">
                </div>
                <div class="sf-tile-row">
                  <div class="sf-mini-tile"><strong>ADO2</strong><span>전주기 자동화</span></div>
                  <div class="sf-mini-tile"><strong>무빙포스터</strong><span>포스터→숏폼</span></div>
                  <div class="sf-mini-tile"><strong>새로세로</strong><span>문서→멀티모달</span></div>
                  <div class="sf-mini-tile"><strong>MWC 2026</strong><span>KT 공동공개</span></div>
                </div>
              </div>
            </div>
          </div>
        </article>

        <!-- CARD 04: INFINITH (Emerald-Teal Contrast Card like Salesforce Card 4!) -->
        <article class="sf-card sf-card--infinith" style="--card-i: 3;">
          <div class="sf-card-tabbar">
            <span class="sf-card-tabbar-title">04 · 데이터로 진단하고 실행하는 메디컬·엔터프라이즈 AX 전략</span>
            <span class="sf-card-tabbar-badge">INFINITH · AI 전략 플래너</span>
          </div>
          <div class="sf-card-body">
            <div class="sf-card-copy">
              <h3>AI가 먼저 추천하는 브랜드로 만드는 전략 플래너</h3>
              <p>병·의원과 전문 기업을 위한 전용 AI 전략 플래너 INFINITH는 AI 답변 엔진 노출 현황을 정밀 진단하고, 근거 기반 공식 정보 구조화와 캠페인 실행 로드맵을 자동으로 수립합니다.</p>
              <div class="sf-card-metrics">
                <div class="sf-card-metric"><strong>9+ / 10</strong><span>AI 답변 브랜드 언급</span></div>
                <div class="sf-card-metric"><strong>뷰성형외과</strong><span>클리닉 상용 도입</span></div>
              </div>
              <div class="sf-card-actions">
                <a class="btn btn-white" href="/solutions/infinith/">INFINITH 살펴보기 ↗</a>
                <a class="btn btn-ghost-white" href="/notes/aeo-site-record/">AEO 실측 기록</a>
              </div>
            </div>
            <div class="sf-card-visual">
              <div class="sf-app-showcase">
                <div class="sf-app-screen">
                  <img src="/assets/product/infinith-landing.webp" alt="INFINITH 전략 플래너 화면" loading="lazy">
                </div>
                <div class="sf-tile-row">
                  <div class="sf-mini-tile"><strong>클리닉 진단</strong><span>전용 전략 수립</span></div>
                  <div class="sf-mini-tile"><strong>AEO 구조화</strong><span>Schema·근거</span></div>
                  <div class="sf-mini-tile"><strong>트리플픽</strong><span>3대 AI 교차검증</span></div>
                  <div class="sf-mini-tile"><strong>다국어 확장</strong><span>글로벌 환자 유입</span></div>
                </div>
              </div>
            </div>
          </div>
        </article>

        <!-- CARD 05: On-Device AI -->
        <article class="sf-card sf-card--ondevice" style="--card-i: 4;">
          <div class="sf-card-tabbar">
            <span class="sf-card-tabbar-title">05 · 클라우드 없이 기기 안에서 즉시 작동하는 초경량 음성 AI</span>
            <span class="sf-card-tabbar-badge">On-Device AI · Edge Voice</span>
          </div>
          <div class="sf-card-body">
            <div class="sf-card-copy">
              <h3>TV 소음 속에서도 정확히 알아듣는 기기 내장형 음성 AI</h3>
              <p>기가지니 개발 리더십과 20년 이상의 방송·통신 셋톱박스 납품 노하우로 AI 칩(SoC)에 경량 음성 인식·잡음 제거 소프트웨어를 탑재합니다. 네트워크 의존 없이 빠르고 안전하게 작동합니다.</p>
              <div class="sf-card-metrics">
                <div class="sf-card-metric"><strong>20+ 년</strong><span>방송·통신 SoC 경험</span></div>
                <div class="sf-card-metric"><strong>APAC 확장</strong><span>글로벌 Pay-TV 공급</span></div>
              </div>
              <div class="sf-card-actions">
                <a class="btn btn-white" href="/solutions/on-device/">온디바이스 AI 살펴보기 ↗</a>
                <a class="btn btn-ghost-white" href="/cases/marusys/">마르시스 사례</a>
              </div>
            </div>
            <div class="sf-card-visual">
              <div class="sf-app-showcase">
                <div class="sf-app-screen">
                  <img src="/assets/photos/apac-tv-summit-2025.webp" alt="APAC TV Summit 2025 현장" loading="lazy">
                </div>
                <div class="sf-tile-row">
                  <div class="sf-mini-tile"><strong>SoC 최적화</strong><span>초경량 엔진</span></div>
                  <div class="sf-mini-tile"><strong>TV 에코제거</strong><span>실시간 DSP</span></div>
                  <div class="sf-mini-tile"><strong>KT스카이라이프</strong><span>음성 리모컨</span></div>
                  <div class="sf-mini-tile"><strong>보안·저지연</strong><span>로컬 추론</span></div>
                </div>
              </div>
            </div>
          </div>
        </article>
      </div>
    </div>
  </div>
</section>

<!-- 4. THE NUMBERS — BEFORE / AFTER VERIFIED IMPACT -->
<section class="section" id="numbers">
  <div class="container">
    <div class="section-head is-center" data-reveal>
      <div class="eyebrow">THE NUMBERS · VERIFIED BEFORE &amp; AFTER</div>
      <h2 class="section-title">도입 전과 후, 산업 현장의 변화를 숫자로 비교합니다</h2>
      <p class="section-lead">추정치가 아닌 실제 상용 운영 및 1차 언론 보도·공식 성과 기준의 측정 지표입니다.</p>
    </div>

    <div class="impact-grid" data-reveal>
      <article class="impact-card">
        <span class="impact-tag">AI 협상 · 이익률</span>
        <div class="impact-big" data-count="6.15" data-decimals="2" data-prefix="+" data-suffix="%">+6.15%</div>
        <div class="impact-compare">
          <div class="impact-before"><span>도입 전</span><strong>-3.2%</strong></div>
          <div class="impact-arrow">→</div>
          <div class="impact-after"><span>도입 후</span><strong>+2.23%</strong></div>
        </div>
        <p style="font-size:0.88rem;color:var(--text-2);">대기업 구매 현장 도입 시 평균 이익률 5~6% 개선, 사람 협상 대비 일관된 수익성 확보</p>
        <span class="impact-source">근거: 한국경제 2026.02.05 · AIO2O 공식 실측</span>
      </article>

      <article class="impact-card">
        <span class="impact-tag">AI 협상 · 속도</span>
        <div class="impact-big" data-count="5" data-suffix="분">5분</div>
        <div class="impact-compare">
          <div class="impact-before"><span>기존 전화·메일</span><strong>0.5 ~ 1일</strong></div>
          <div class="impact-arrow">→</div>
          <div class="impact-after"><span>NEGOTIUM</span><strong>업체당 5분</strong></div>
        </div>
        <p style="font-size:0.88rem;color:var(--text-2);">MD 20명이 처리하던 연 수만 건의 반복 견적 협상을 24시간 AI 에이전트가 병렬 수행</p>
        <span class="impact-source">근거: KT커머스 연 28,000+건 상용 운영 (한국경제 2025.09.02)</span>
      </article>

      <article class="impact-card">
        <span class="impact-tag">AI 마케팅 · 제작 효율</span>
        <div class="impact-big" data-count="90" data-prefix="-" data-suffix="%">-90%</div>
        <div class="impact-compare">
          <div class="impact-before"><span>기존 외주</span><strong>1~2일 / 100~300만원</strong></div>
          <div class="impact-arrow">→</div>
          <div class="impact-after"><span>ADO2 URL 입력</span><strong>5분 · 비용 -70%</strong></div>
        </div>
        <p style="font-size:0.88rem;color:var(--text-2);">AI바우처·소상공인 현장 도입 기준 제작 시간 10%, 비용 30% 수준으로 절감 및 매출 +25%</p>
        <span class="impact-source">근거: 머니투데이 2026.03.05 · AIO2O 공식 측정</span>
      </article>

      <article class="impact-card">
        <span class="impact-tag">AI 검색 · 브랜드 언급</span>
        <div class="impact-big" data-count="9" data-suffix="+ / 10">9+ / 10</div>
        <div class="impact-compare">
          <div class="impact-before"><span>구조화 전</span><strong>1 ~ 2 / 10회</strong></div>
          <div class="impact-arrow">→</div>
          <div class="impact-after"><span>공식정보 구조화</span><strong>9회 이상 인용</strong></div>
        </div>
        <p style="font-size:0.88rem;color:var(--text-2);">AI 답변 엔진이 출처와 수치를 정확히 판독하도록 지식 그래프와 스키마를 정밀 설계</p>
        <span class="impact-source">근거: AIO2O AEO 실측 리포트 · 현장 노트</span>
      </article>

      <article class="impact-card">
        <span class="impact-tag">온디바이스 · 기술 업력</span>
        <div class="impact-big" data-count="20" data-suffix="+ 년">20+ 년</div>
        <div class="impact-compare">
          <div class="impact-before"><span>클라우드 의존</span><strong>지연 · 통신비</strong></div>
          <div class="impact-arrow">→</div>
          <div class="impact-after"><span>SoC 경량 AI</span><strong>기기 내 즉시 처리</strong></div>
        </div>
        <p style="font-size:0.88rem;color:var(--text-2);">방송·통신 셋톱박스, 리모컨, 스마트 가전 대상 SoC·경량 음성 AI 개발 및 납품 역량</p>
        <span class="impact-source">근거: KT스카이라이프 · 마르시스 · APAC TV Summit</span>
      </article>

      <article class="impact-card">
        <span class="impact-tag">기업 신뢰 · 재무 안정성</span>
        <div class="impact-big" data-count="100" data-suffix="억+">100억+</div>
        <div class="impact-compare">
          <div class="impact-before"><span>최근 4년 연속</span><strong>매출 100억 원+</strong></div>
          <div class="impact-arrow">→</div>
          <div class="impact-after"><span>영업이익</span><strong>4년 연속 흑자</strong></div>
        </div>
        <p style="font-size:0.88rem;color:var(--text-2);">신한투자증권 IPO 상장 대표주관 계약, 과기정통부 우수 기업부설연구소 지정</p>
        <span class="impact-source">근거: AIO2O 공식 기업정보 · 뉴스와이어 2025.09.10</span>
      </article>
    </div>
  </div>
</section>

<!-- 5. CORPORATE CINEMA FILM THEATER -->
<section class="section section-alt" id="film">
  <div class="container">
    <div class="cinema-card" data-reveal>
      <div class="cinema-video-box">
        <video id="intro-film" controls preload="none" playsinline poster="https://aio2o-web.vercel.app/media/intro-poster-1920-v1.webp">
          <source src="https://aio2o-web.vercel.app/media/intro-1080-v1.mp4" type="video/mp4">
        </video>
      </div>
      <div class="cinema-copy">
        <div class="eyebrow" style="color:#7dd3fc;">OFFICIAL CORPORATE FILM · 01:07</div>
        <h3>1분 7초로 확인하는<br>AIO2O의 기술과 현장</h3>
        <p>KT커머스 통합구매 협상부터 MWC 2026 ADO2 글로벌 공개, 온디바이스 음성 AI까지 — 실제 산업 현장에서 작동하는 AIO2O의 핵심 역량을 영상으로 만나보세요.</p>
        <div class="cinema-chapters">
          <button class="chapter-btn" type="button" data-seek="0"><strong>01. 에이전틱 AI 기업 AIO2O 비전</strong><span>00:00</span></button>
          <button class="chapter-btn" type="button" data-seek="18"><strong>02. B2B AI 구매 협상 · UN ITU 수상</strong><span>00:18</span></button>
          <button class="chapter-btn" type="button" data-seek="38"><strong>03. ADO2 마케팅 자동화 &amp; 온디바이스 AI</strong><span>00:38</span></button>
        </div>
        <a class="btn btn-white btn-sm" href="/company/">회사 소개 전체 보기 →</a>
      </div>
    </div>
  </div>
</section>

<!-- 6. SALESFORCE-STYLE FULL-BLEED CUSTOMER STORIES CAROUSEL -->
<section class="section" id="cases-preview">
  <div class="container">
    <div class="section-head" style="display:flex;justify-content:space-between;align-items:flex-end;gap:20px;max-width:none;flex-wrap:wrap;" data-reveal>
      <div>
        <div class="eyebrow">CUSTOMER STORIES · 10+ VERIFIED DEPLOYMENTS</div>
        <h2 class="section-title" style="margin-bottom:0;">고객 현장에서 증명된 성공 사례</h2>
      </div>
      <a class="btn btn-secondary" href="/cases/">전체 고객 사례 보기 (10건) →</a>
    </div>

    <div class="stories-track" id="stories-track" data-reveal>
      {stories_html}
    </div>

    <div class="carousel-dock">
      <div class="dock-pill">
        <button class="icon-circle-btn" id="stories-prev" type="button" aria-label="이전 사례">‹</button>
        <button class="icon-circle-btn" id="stories-pause" type="button" aria-label="자동 재생 일시정지">❚❚</button>
        <button class="icon-circle-btn" id="stories-next" type="button" aria-label="다음 사례">›</button>
      </div>
    </div>
  </div>
</section>

<!-- 7. AWARDS & GLOBAL RECOGNITION BANNER (SALESFORCE G2-STYLE) -->
<section class="section section-alt" id="awards-preview">
  <div class="container">
    <div class="awards-banner" data-reveal>
      <div>
        <div class="eyebrow" style="color:#bae6fd;">GLOBAL AWARDS &amp; CERTIFICATIONS</div>
        <h2 class="section-title" style="color:#ffffff;">UN 산하 국제기구부터 국가 품질·AI 혁신대상까지</h2>
        <p style="color:rgba(226,238,255,0.9);margin-bottom:24px;">전 세계 320개 팀이 경쟁한 UN ITU AI for Good 2025 Finance 부문 수상을 비롯해, 제1회 대한민국 인공지능 혁신대상, 제51회 국가품질혁신경진대회, 대구시 미래신산업 고성장기업 단독 선정, 과기정통부 우수 기업부설연구소 지정을 획득했습니다.</p>
        <div style="display:flex;flex-wrap:wrap;gap:12px;">
          <a class="btn btn-white" href="/company/#awards">수상·인증 전체 보기 →</a>
          <a class="btn btn-ghost-white" href="/company/#history">연혁 22건 보기</a>
        </div>
      </div>
      <div class="awards-grid">
        <figure class="award-photo-card" style="margin:0;">
          <img src="/assets/photos/itu-winner-certificate-2025.webp" alt="UN ITU AI for Good 2025 수상 증서" loading="lazy">
          <figcaption><strong>UN ITU AI for Good 2025</strong><span>Finance 부문 · 320개 팀 중 수상</span></figcaption>
        </figure>
        <figure class="award-photo-card" style="margin:0;">
          <img src="/assets/photos/korea-ai-award-2025-11.webp" alt="제1회 대한민국 인공지능 혁신대상 시상식" loading="lazy">
          <figcaption><strong>제1회 대한민국 AI 혁신대상</strong><span>국회 체험관 시상 (2025.11)</span></figcaption>
        </figure>
        <figure class="award-photo-card" style="margin:0;">
          <img src="/assets/photos/quality-contest-2025-08.webp" alt="제51회 국가품질혁신경진대회" loading="lazy">
          <figcaption><strong>국가품질혁신경진대회</strong><span>상생협력 부문 · 317개 팀 경쟁</span></figcaption>
        </figure>
        <figure class="award-photo-card" style="margin:0;">
          <img src="/assets/photos/daegu-growth-2025-08.webp" alt="대구광역시 미래신산업 고성장기업" loading="lazy">
          <figcaption><strong>미래신산업 고성장기업</strong><span>대구광역시 단독 선정 (2025.08)</span></figcaption>
        </figure>
      </div>
    </div>
  </div>
</section>

<!-- 8. SALESFORCE TRAILHEAD-STYLE 3-TAB KNOWLEDGE & NEWS HUB -->
<section class="section section-royal" id="knowledge-hub">
  <div class="container">
    <div class="section-head is-center" data-reveal>
      <div class="eyebrow">FIELD NOTES · NEWSROOM · ADOPTION GUIDES</div>
      <h2 class="section-title" style="color:#ffffff;">현장의 기록과 최신 소식으로 확인하는 AIO2O</h2>
      <p class="section-lead">개발 과정의 기술 노트, 36건의 공식 언론 보도, 도입 전 체크리스트까지 투명하게 공개합니다.</p>
      <div class="hub-tabbar" role="tablist" style="margin-top:24px;">
        <button class="hub-tab is-active" type="button" role="tab" data-hub-tab="notes" aria-selected="true">현장 기술 노트</button>
        <button class="hub-tab" type="button" role="tab" data-hub-tab="news" aria-selected="false">최근 뉴스룸</button>
        <button class="hub-tab" type="button" role="tab" data-hub-tab="guides" aria-selected="false">도입 검토 가이드</button>
      </div>
    </div>

    <div class="hub-cards" data-hub-panel="notes" data-reveal>{notes_cards}</div>
    <div class="hub-cards" data-hub-panel="news" hidden>{news_cards}</div>
    <div class="hub-cards" data-hub-panel="guides" hidden>{guide_cards}</div>

    <div style="text-align:center;margin-top:32px;display:flex;justify-content:center;gap:12px;flex-wrap:wrap;">
      <a class="btn btn-white" href="/notes/">현장 노트 전체 (5편) →</a>
      <a class="btn btn-ghost-white" href="/news/">뉴스룸 전체 (36건) →</a>
    </div>
  </div>
</section>

<!-- 9. GLOBAL 3-HUB FOOTPRINT & VERIFIED CORPORATE FACT SHEET -->
<section class="section" id="footprint">
  <div class="container">
    <div class="section-head" data-reveal>
      <div class="eyebrow">GLOBAL FOOTPRINT &amp; COMPANY FACT SHEET</div>
      <h2 class="section-title">대구 본사 · 판교 연구소 · 베트남 하노이 지사</h2>
      <p class="section-lead">국내 핵심 R&amp;D 거점과 동남아 글로벌 개발·사업 거점을 연결해 산업 현장의 AX를 신속하게 수행합니다.</p>
    </div>
    <div class="footprint-grid" data-reveal>
      <div class="hub-map-card">
        <svg class="hub-svg" viewBox="0 0 600 260" fill="none" aria-label="판교, 대구, 하노이 3대 거점 연결 맵">
          <defs>
            <radialGradient id="mapGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stop-color="#2563eb" stop-opacity="0.34"/>
              <stop offset="100%" stop-color="#040d21" stop-opacity="0"/>
            </radialGradient>
          </defs>
          <rect width="600" height="260" fill="url(#mapGlow)"/>
          <!-- Latitude/Longitude subtle grid -->
          <g stroke="rgba(147,197,253,0.12)" stroke-width="1">
            <line x1="0" y1="65" x2="600" y2="65"/><line x1="0" y1="130" x2="600" y2="130"/><line x1="0" y1="195" x2="600" y2="195"/>
            <line x1="150" y1="0" x2="150" y2="260"/><line x1="300" y1="0" x2="300" y2="260"/><line x1="450" y1="0" x2="450" y2="260"/>
          </g>
          <!-- Geodesic connecting arcs -->
          <path class="hub-arc" d="M 415 78 Q 445 112 456 138" stroke="#38bdf8" stroke-width="2.2"/>
          <path class="hub-arc" d="M 456 138 Q 310 120 158 192" stroke="#60a5fa" stroke-width="2.2"/>
          <path class="hub-arc" d="M 415 78 Q 275 88 158 192" stroke="#14b8a6" stroke-width="1.8"/>
          <!-- Pangyo R&D -->
          <circle class="hub-pulse" cx="415" cy="78" r="14" stroke="#38bdf8" stroke-width="1.6"/>
          <circle cx="415" cy="78" r="6" fill="#38bdf8"/>
          <text x="415" y="54" fill="#ffffff" font-size="13" font-weight="700" text-anchor="middle">판교 기업부설연구소</text>
          <!-- Daegu HQ -->
          <circle class="hub-pulse" cx="456" cy="138" r="16" stroke="#2563eb" stroke-width="1.8"/>
          <circle cx="456" cy="138" r="7" fill="#60a5fa"/>
          <text x="466" y="168" fill="#ffffff" font-size="13" font-weight="700" text-anchor="middle">대구 본사 (HQ)</text>
          <!-- Hanoi Vietnam -->
          <circle class="hub-pulse" cx="158" cy="192" r="15" stroke="#14b8a6" stroke-width="1.6"/>
          <circle cx="158" cy="192" r="6.5" fill="#14b8a6"/>
          <text x="158" y="222" fill="#ffffff" font-size="13" font-weight="700" text-anchor="middle">베트남 하노이 지사</text>
        </svg>
        <div class="hub-locations-list">
          <div class="hub-loc"><strong>대구 본사</strong><span>대구 북구 옥산로 111 유니콘랩 대구 A05호</span></div>
          <div class="hub-loc"><strong>판교 R&amp;D 연구소</strong><span>성남 수정구 금토로 32 KT판교빌딩 East 504호</span></div>
          <div class="hub-loc"><strong>하노이 지사</strong><span>베트남 글로벌 개발 · APAC 미디어 거점</span></div>
        </div>
      </div>

      <div class="fact-sheet-card">
        <div>
          <div class="eyebrow">OFFICIAL CORPORATE PROFILE</div>
          <h3 style="font-size:1.35rem;margin-bottom:14px;">한눈에 보는 (주)에이아이오투오</h3>
          <dl class="fact-dl">
            <div class="fact-row"><dt>법인명</dt><dd>주식회사 에이아이오투오 (AIO2O)</dd></div>
            <div class="fact-row"><dt>대표이사</dt><dd>안성민 (전 KT 기가지니 핵심 개발 리더)</dd></div>
            <div class="fact-row"><dt>설립일</dt><dd>2017년 8월 16일</dd></div>
            <div class="fact-row"><dt>핵심 사업</dt><dd>AI 협상 · AI 마케팅 자동화 · INFINITH · 온디바이스 AI</dd></div>
            <div class="fact-row"><dt>주요 인증</dt><dd>과기정통부 우수 기업부설연구소 · Inno-Biz · ISO 9001 · 벤처기업(연구개발)</dd></div>
            <div class="fact-row"><dt>상장 주관사</dt><dd>신한투자증권 (최근 4년 연속 매출 100억 원+ 흑자)</dd></div>
          </dl>
        </div>
        <div style="display:flex;gap:10px;flex-wrap:wrap;">
          <a class="btn btn-primary btn-sm" href="/company/">회사 소개 자세히 보기 →</a>
          <a class="btn btn-secondary btn-sm" href="/contact/">오시는 길 · 문의</a>
        </div>
      </div>
    </div>
  </div>
</section>

<!-- 10. FAQ PREVIEW -->
<section class="section section-alt" id="faq-preview">
  <div class="container">
    <div class="section-head" style="display:flex;justify-content:space-between;align-items:flex-end;gap:20px;max-width:none;flex-wrap:wrap;" data-reveal>
      <div>
        <div class="eyebrow">FREQUENTLY ASKED QUESTIONS</div>
        <h2 class="section-title" style="margin-bottom:0;">자주 묻는 질문</h2>
      </div>
      <a class="btn btn-secondary" href="/faq/">전체 FAQ 24선 보기 →</a>
    </div>
    <div class="faq-list" data-reveal>{faq_preview}</div>
  </div>
</section>

{cta_band()}
"""
    write_page(
        "index.html",
        render_page(
            path="/",
            title="AIO2O (주)에이아이오투오 — 산업 현장에서 숫자로 증명하는 에이전틱 AI 기업",
            description="AI 협상(NEGOTIUM), AI 마케팅 자동화(ADO2·무빙포스터·새로세로), 메디컬 AX(INFINITH), 온디바이스 음성 AI를 산업 현장에 상용 공급하는 에이전틱 AI 전문기업 AIO2O 공식 홈페이지.",
            active_nav="home",
            body_html=body,
            page_key="home"
        )
    )

# ---------------------------------------------------------------------------
# PAGE 2: SOLUTIONS HUB (/solutions/)
# ---------------------------------------------------------------------------
def build_solutions_hub():
    body = f"""
<section class="page-hero">
  <div class="container page-hero-grid">
    <div>
      <nav class="breadcrumb" aria-label="현재 위치"><a href="/">홈</a><span>/</span><span>솔루션</span></nav>
      <div class="eyebrow">AIO2O AGENTIC AI SUITE</div>
      <h1>산업 현장의 매출과 이익을 바꾸는<br>4대 에이전틱 AI 솔루션</h1>
      <p class="page-hero-lead">AIO2O는 검증된 실거래 데이터와 현장 R&amp;D를 기반으로 구매 협상, 마케팅 자동화, 메디컬·엔터프라이즈 전략, 온디바이스 음성 AI까지 4대 주력 플랫폼을 상용 공급합니다.</p>
      <div style="display:flex;gap:12px;flex-wrap:wrap;">
        <a class="btn btn-primary" href="/contact/">맞춤 솔루션 상담 신청 →</a>
        <a class="btn btn-secondary" href="/cases/">도입 성과 사례 보기</a>
      </div>
    </div>
    <div class="page-hero-media">
      <img src="/assets/photos/mwc-2026-kt-booth.webp" alt="MWC 2026 KT 상생협력관 AIO2O 전시 부스">
    </div>
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="grid-2">
      <article class="card card-link">
        <div class="card-media"><img src="/assets/photos/photonics-korea-2025-11.webp" alt="AI 협상 NEGOTIUM"></div>
        <span class="impact-tag">01 · B2B 구매 가격 협상</span>
        <h3>NEGOTIUM · NEGO WIZ (AI 협상)</h3>
        <p style="color:var(--text-2);">경쟁 구도·구매 규모·물가지수를 분석해 목표가와 협상 전략을 세우고, 공급사와 24시간 대화형으로 가격을 협상합니다. KT커머스 연 28,000+건 상용 운영, 영업이익률 +6.15%, UN ITU AI for Good 2025 수상.</p>
        <div style="margin-top:auto;padding-top:10px;"><a class="btn btn-primary btn-sm" href="/solutions/negotiation/">AI 협상 상세 보기 →</a></div>
      </article>

      <article class="card card-link">
        <div class="card-media"><img src="/assets/product/ado2-geumnam-stores.webp" alt="ADO2 AI 마케팅 자동화"></div>
        <span class="impact-tag">02 · 전주기 멀티모달 마케팅</span>
        <h3>ADO2 · 무빙포스터 · 새로세로</h3>
        <p style="color:var(--text-2);">업체명 또는 URL 하나로 매장 정보를 분석해 이미지·숏폼 영상·노래를 생성하고 멀티채널 배포와 성과 관리까지 자동화합니다. KT 공동 개발(MWC 2026 공개), 금남시장 135개 점포, 제작 시간 -90%.</p>
        <div style="margin-top:auto;padding-top:10px;"><a class="btn btn-primary btn-sm" href="/solutions/marketing/">AI 마케팅 자동화 보기 →</a></div>
      </article>

      <article class="card card-link">
        <div class="card-media"><img src="/assets/product/infinith-landing.webp" alt="INFINITH 메디컬 AX"></div>
        <span class="impact-tag">03 · 메디컬·엔터프라이즈 AX</span>
        <h3>INFINITH (AI 전략 플래너 &amp; AEO)</h3>
        <p style="color:var(--text-2);">의료 클리닉 및 전문 기업을 위한 AI 마케팅 전략 플래너와 공식정보 구조화 엔진입니다. 뷰성형외과 상용 도입, AI 답변 언급 1~2/10 → 9+/10 실측 개선.</p>
        <div style="margin-top:auto;padding-top:10px;"><a class="btn btn-primary btn-sm" href="/solutions/infinith/">INFINITH 상세 보기 →</a></div>
      </article>

      <article class="card card-link">
        <div class="card-media"><img src="/assets/photos/apac-tv-summit-2025.webp" alt="온디바이스 AI"></div>
        <span class="impact-tag">04 · 초경량 SoC 음성 AI</span>
        <h3>On-Device AI (온디바이스 음성 AI)</h3>
        <p style="color:var(--text-2);">AI 칩에 경량 소프트웨어를 탑재해 방송·통신 셋톱박스와 가전 기기 내부에서 TV 에코·생활 소음을 실시간 제거합니다. 20+년 개발·납품 경험, KT스카이라이프 및 APAC Pay-TV 확장.</p>
        <div style="margin-top:auto;padding-top:10px;"><a class="btn btn-primary btn-sm" href="/solutions/on-device/">온디바이스 AI 상세 보기 →</a></div>
      </article>
    </div>
  </div>
</section>

<section class="section section-alt">
  <div class="container">
    <div class="section-head">
      <div class="eyebrow">WHY AIO2O</div>
      <h2 class="section-title">현장에서 검증한 3가지 원칙</h2>
    </div>
    <div class="grid-3">
      <div class="card"><span class="step-badge">01</span><h3>실거래 기반 상용 검증</h3><p style="color:var(--text-2);">KT커머스 수만 건의 실거래 데이터와 실제 전통시장·병원·방송 셋톱박스 환경에서 검증된 엔진만 공급합니다.</p></div>
      <div class="card"><span class="step-badge">02</span><h3>전 과정 자율 워크플로</h3><p style="color:var(--text-2);">단순 텍스트 생성이 아니라 정보 수집 → 전략 수립 → 실행(협상·배포) → 결과 기록·학습까지 이어집니다.</p></div>
      <div class="card"><span class="step-badge">03</span><h3>우수 R&amp;D 연구 기반</h3><p style="color:var(--text-2);">과기정통부 지정 우수 기업부설연구소와 고려대 HI-AI 연구원 공동 연구로 원천 알고리즘을 지속 고도화합니다.</p></div>
    </div>
  </div>
</section>
{cta_band()}
"""
    write_page(
        "solutions/index.html",
        render_page(
            path="/solutions/",
            title="솔루션 — AIO2O 에이전틱 AI 플랫폼",
            description="AI 협상(NEGOTIUM), AI 마케팅 자동화(ADO2·무빙포스터·새로세로), INFINITH, 온디바이스 음성 AI 등 AIO2O의 4대 에이전틱 AI 솔루션 안내.",
            active_nav="solutions",
            body_html=body,
            breadcrumbs=[("홈", "/"), ("솔루션", "/solutions/")]
        )
    )

# ---------------------------------------------------------------------------
# PAGE 3: SOLUTION — AI NEGOTIATION (/solutions/negotiation/)
# ---------------------------------------------------------------------------
def build_solution_negotiation():
    body = f"""
<section class="page-hero">
  <div class="container page-hero-grid">
    <div>
      <nav class="breadcrumb"><a href="/">홈</a><span>/</span><a href="/solutions/">솔루션</a><span>/</span><span>AI 협상</span></nav>
      <div class="eyebrow">NEGOTIUM · NEGO WIZ · UN ITU 2025 WINNER</div>
      <h1>B2B 구매 가격 협상,<br>AI 에이전트가 24시간 수행합니다</h1>
      <p class="page-hero-lead">경쟁 상황·구매 규모·물가 지수를 분석해 목표가와 협상 전략을 세우고, 공급사와 대화형으로 직접 협상해 합의와 기록까지 자동화하는 엔터프라이즈 AI 협상 플랫폼입니다.</p>
      <div style="display:flex;gap:12px;flex-wrap:wrap;">
        <a class="btn btn-primary" href="/contact/">AI 협상 도입 상담 →</a>
        <a class="btn btn-secondary" href="/cases/kt-commerce/">KT커머스 상용 사례 보기</a>
      </div>
    </div>
    <div class="wb-stage" style="min-height:330px;">
      <div style="display:flex;justify-content:space-between;font-family:var(--font-mono);font-size:0.74rem;color:#93c5fd;">
        <span>NEGOTIUM ENGINE · PRICE EQUILIBRIUM</span>
        <span>+6.15% MARGIN</span>
      </div>
      <canvas data-canvas="nego" aria-label="AI 가격 협상 수렴 시뮬레이션"></canvas>
      <div style="display:flex;justify-content:space-between;font-size:0.78rem;color:#cbd5e1;">
        <span>KT커머스 연 28,000+건 상용 적용</span>
        <span>업체당 협상 5분 완료</span>
      </div>
    </div>
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="section-head">
      <div class="eyebrow">HOW IT WORKS · 5-STEP WORKFLOW</div>
      <h2 class="section-title">입력부터 합의 기록까지, AI 협상 에이전트의 5단계</h2>
    </div>
    <div class="grid-4">
      <div class="card"><span class="step-badge">01</span><h3>품목·거래 분석</h3><p style="color:var(--text-2);">과거 거래 단가, 발주 물량, 경쟁 구도, 원자재·물가 지수를 통합 분석합니다.</p></div>
      <div class="card"><span class="step-badge">02</span><h3>목표가·전략 수립</h3><p style="color:var(--text-2);">승인 정책과 한도 내에서 최적 목표가, 양보 범위, 대안 조건(물량·정산)을 설계합니다.</p></div>
      <div class="card"><span class="step-badge">03</span><h3>24시간 대화형 협상</h3><p style="color:var(--text-2);">공급사 담당자와 멀티턴 대화로 합리적 근거와 대안을 제시하며 협상을 진행합니다.</p></div>
      <div class="card"><span class="step-badge">04</span><h3>합의 기록·학습</h3><p style="color:var(--text-2);">모든 협상 로그와 합의 단가를 구조화해 저장하고 다음 협상 전략에 반영합니다.</p></div>
    </div>
  </div>
</section>

<section class="section section-alt">
  <div class="container">
    <div class="section-head">
      <div class="eyebrow">PROVEN BENCHMARKS</div>
      <h2 class="section-title">상용 현장에서 입증된 성과</h2>
    </div>
    <div class="impact-grid">
      <div class="impact-card"><span class="impact-tag">영업이익률</span><div class="impact-big">+6.15%</div><div class="impact-compare"><div class="impact-before"><span>도입 전</span><strong>-3.2%</strong></div><div class="impact-arrow">→</div><div class="impact-after"><span>도입 후</span><strong>+2.23%</strong></div></div><span class="impact-source">대기업 현장 평균 5~6% 개선 (한경 2026.02.05)</span></div>
      <div class="impact-card"><span class="impact-tag">처리 규모</span><div class="impact-big">28,000+건</div><p style="font-size:0.9rem;color:var(--text-2);">KT커머스 통합구매 상용 적용 — 기존 담당자 수에 묶여 있던 반복 가격 협상을 연간 2만 8천 건 이상 자동화</p><span class="impact-source">한국경제 2025.09.02</span></div>
      <div class="impact-card"><span class="impact-tag">글로벌 수상</span><div class="impact-big">320팀 중 수상</div><p style="font-size:0.9rem;color:var(--text-2);">UN 산하 국제전기통신연합(ITU) AI for Good Innovate for Impact Awards 2025 금융(Finance) 부문 수상</p><span class="impact-source">머니투데이 2025.07.14</span></div>
    </div>
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="section-head">
      <div class="eyebrow">ADOPTION CHECKLIST</div>
      <h2 class="section-title">구매 협상 도입 검토 전 준비자료와 확인 항목</h2>
      <p class="section-lead">반복 구매 품목과 현재 협상 흐름을 정리하면 PoC 및 적용 범위를 빠르게 구체화할 수 있습니다.</p>
    </div>
    <div class="grid-2">
      <div class="card"><h3>1. 반복 구매 품목과 거래 자료</h3><p style="color:var(--text-2);">대상 품목과 규격, 구매 빈도, 과거 가격·협상 기록 보유 여부를 정리합니다. 비교 기준과 예외 계약 조건을 함께 검토합니다.</p></div>
      <div class="card"><h3>2. 업무 흐름과 사람의 승인 기준</h3><p style="color:var(--text-2);">구매 요청·협상·승인·발주 부서와 자동화 범위, 사람의 검토가 필요한 예외 조건 및 책임 경계를 설정합니다.</p></div>
      <div class="card"><h3>3. 기존 구매 시스템(ERP) 및 데이터 관리</h3><p style="color:var(--text-2);">현재 사용 중인 ERP/구매 시스템과 데이터 형식, 접근 권한 및 보안·보관 정책을 확인합니다.</p></div>
      <div class="card"><h3>4. 시험 도입(PoC)과 성과 평가 기준</h3><p style="color:var(--text-2);">우선 적용 품목군과 일정, 기존 협상 소요 시간·단가 대비 비교 지표를 합의합니다.</p></div>
    </div>
    <div style="margin-top:28px;display:flex;gap:12px;flex-wrap:wrap;">
      <a class="btn btn-secondary" href="/notes/ai-negotiation-record/">현장 노트: AI 협상 에이전트 공개 기록 →</a>
      <a class="btn btn-secondary" href="/notes/ai-negotiation-adoption-review/">현장 노트: 도입 전 데이터·승인 기준 검토 →</a>
    </div>
  </div>
</section>
{cta_band("귀사 구매 조직의 반복 협상, NEGOTIUM으로 전환하세요", "대상 품목과 월간 협상 규모를 알려주시면 맞춤 시연과 PoC 범위를 제안해 드립니다.")}
"""
    write_page(
        "solutions/negotiation/index.html",
        render_page(
            path="/solutions/negotiation/",
            title="AI 협상 (NEGOTIUM · NEGO WIZ) — AIO2O 솔루션",
            description="KT커머스 연 28,000+건 상용 운영, 영업이익률 +6.15%, UN ITU AI for Good 2025 수상 B2B 구매 가격 협상 AI 에이전트 NEGOTIUM.",
            active_nav="solutions",
            body_html=body,
            breadcrumbs=[("홈", "/"), ("솔루션", "/solutions/"), ("AI 협상", "/solutions/negotiation/")]
        )
    )

# ---------------------------------------------------------------------------
# PAGE 4: SOLUTION — AI MARKETING AUTOMATION (/solutions/marketing/)
# ---------------------------------------------------------------------------
def build_solution_marketing():
    body = f"""
<section class="page-hero">
  <div class="container page-hero-grid">
    <div>
      <nav class="breadcrumb"><a href="/">홈</a><span>/</span><a href="/solutions/">솔루션</a><span>/</span><span>AI 마케팅 자동화</span></nav>
      <div class="eyebrow">ADO2 · 무빙포스터 · 새로세로 · MWC 2026</div>
      <h1>URL 하나로 이어지는<br>홍보 콘텐츠 제작과 채널 운영</h1>
      <p class="page-hero-lead">매장이나 행사 정보를 AI 에이전트가 수집·분석하고, 업종에 맞는 이미지·숏폼 영상·노래를 생성해 멀티채널 배포와 성과 관리까지 한 흐름으로 자동화합니다.</p>
      <div style="display:flex;gap:12px;flex-wrap:wrap;">
        <a class="btn btn-primary" href="/contact/">마케팅 자동화 도입 상담 →</a>
        <a class="btn btn-secondary" href="/cases/geumnam-market/">금남시장 135개 점포 사례</a>
      </div>
    </div>
    <div class="page-hero-media">
      <img src="/assets/product/ado2-content-complete.webp" alt="ADO2 콘텐츠 제작 완료 및 멀티채널 배포 화면">
    </div>
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="section-head">
      <div class="eyebrow">PRODUCT LINEUP</div>
      <h2 class="section-title">현장 목적에 맞춰 선택하는 AI 마케팅 제품군</h2>
    </div>
    <div class="grid-3">
      <article class="card">
        <div class="card-media"><img src="/assets/product/ado2-app-entry-2026-09.webp" alt="ADO2 입력 화면"></div>
        <span class="impact-tag">소상공인 · 프랜차이즈 · 지자체</span>
        <h3>ADO2 (에이디오투)</h3>
        <p style="color:var(--text-2);">업체명·URL 입력만으로 매장 정보를 분석해 홍보 영상·이미지·음원을 생성하고 SNS·지도 채널 배포와 성과 개선까지 자동 수행합니다. KT 공동 개발, MWC 2026 공개.</p>
      </article>
      <article class="card">
        <div class="card-media"><img src="/assets/photos/dinosound-festival-2025-05.webp" alt="무빙포스터 축제 적용"></div>
        <span class="impact-tag">축제 · 문화재단 · 공공행사</span>
        <h3>무빙포스터 (Moving Poster)</h3>
        <p style="color:var(--text-2);">한 장의 정적 행사 포스터를 역동적인 움직임과 맞춤 사운드가 담긴 숏폼 홍보 영상으로 즉시 전환해 SNS 확산력을 높입니다.</p>
      </article>
      <article class="card">
        <div class="card-media"><img src="/assets/product/serosero-landing.webp" alt="새로세로 솔루션 화면"></div>
        <span class="impact-tag">창업진흥원 모두의 창업 공급기업</span>
        <h3>새로세로 (SeroSero)</h3>
        <p style="color:var(--text-2);">문서·브로슈어·PDF 자산을 멀티모달 세로형 숏폼과 웹 홍보 콘텐츠로 자동 변환하는 AI 솔루션입니다. 창업진흥원 「모두의 창업」 1기 공급기업 선정.</p>
      </article>
    </div>
  </div>
</section>

<section class="section section-alt">
  <div class="container">
    <div class="section-head">
      <div class="eyebrow">5-STEP CLOSED LOOP</div>
      <h2 class="section-title">수집부터 성과 개선까지 5단계 자동화 파이프라인</h2>
    </div>
    <div class="grid-4">
      <div class="card"><span class="step-badge">01</span><h3>업체명·URL 입력</h3><p style="color:var(--text-2);">복잡한 기획서 없이 매장명이나 웹 URL 하나로 시작합니다.</p></div>
      <div class="card"><span class="step-badge">02</span><h3>강점·업종 분석</h3><p style="color:var(--text-2);">AI가 메뉴, 리뷰, 지역 상권, 타깃 고객층을 자동 분석합니다.</p></div>
      <div class="card"><span class="step-badge">03</span><h3>멀티모달 생성</h3><p style="color:var(--text-2);">이미지·숏폼 영상·카피·테마 음악을 5분 내에 생성합니다.</p></div>
      <div class="card"><span class="step-badge">04</span><h3>멀티채널 배포·반복</h3><p style="color:var(--text-2);">채널별 규격으로 배포하고 반응 데이터를 다음 캠페인에 반영합니다.</p></div>
    </div>
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="section-head">
      <div class="eyebrow">VERIFIED IMPACT &amp; GALLERY</div>
      <h2 class="section-title">실제 화면과 현장 검증 수치</h2>
    </div>
    <div class="impact-grid" style="margin-bottom:32px;">
      <div class="impact-card"><span class="impact-tag">제작 시간</span><div class="impact-big">-90%</div><p style="color:var(--text-2);">외주 1~2일 소요되던 홍보 영상·콘텐츠 제작을 URL 입력 후 5분 수준으로 단축</p></div>
      <div class="impact-card"><span class="impact-tag">제작 비용</span><div class="impact-big">-70%</div><p style="color:var(--text-2);">AI바우처 도입 소상공인 실측 기준, 기존 100~300만 원 외주 대비 70% 비용 절감</p></div>
      <div class="impact-card"><span class="impact-tag">매출 변화</span><div class="impact-big">+25%</div><p style="color:var(--text-2);">꾸준한 멀티채널 홍보 자동화를 적용한 소상공인 매장 평균 매출 개선 효과</p></div>
    </div>
    <div class="grid-2">
      <figure style="margin:0;border-radius:20px;overflow:hidden;border:1px solid var(--line-strong);background:var(--surface);">
        <img src="/assets/product/ado2-geumnam-stores.webp" alt="성동구 금남시장 135개 점포 ADO2 화면" style="width:100%;aspect-ratio:16/10;object-fit:cover;">
        <figcaption style="padding:14px 18px;font-size:0.86rem;color:var(--text-2);">서울 성동구 금남시장 약 135개 점포별 맞춤 AI 홍보 콘텐츠 제작 (뉴스와이어 2026.07.15)</figcaption>
      </figure>
      <figure style="margin:0;border-radius:20px;overflow:hidden;border:1px solid var(--line-strong);background:var(--surface);">
        <img src="/assets/photos/mwc-2026-kt-booth.webp" alt="MWC 2026 KT 상생협력관 부스" style="width:100%;aspect-ratio:16/10;object-fit:cover;">
        <figcaption style="padding:14px 18px;font-size:0.86rem;color:var(--text-2);">MWC 2026 바르셀로나 KT 상생협력관 ADO2 글로벌 최초 공개 (머니투데이 2026.03.05)</figcaption>
      </figure>
    </div>
    <div style="margin-top:28px;display:flex;gap:12px;flex-wrap:wrap;">
      <a class="btn btn-secondary" href="/notes/ado2-development-record/">현장 노트: ADO2 공동 개발 기록 →</a>
      <a class="btn btn-secondary" href="/notes/marketing-content-operation-review/">현장 노트: 콘텐츠 검수·채널 운영 검토 →</a>
    </div>
  </div>
</section>
{cta_band("전통시장·지자체·프랜차이즈·브랜드 마케팅을 자동화하세요", "ADO2·무빙포스터·새로세로 도입 상담과 시연을 빠르게 지원합니다.")}
"""
    write_page(
        "solutions/marketing/index.html",
        render_page(
            path="/solutions/marketing/",
            title="AI 마케팅 자동화 (ADO2 · 무빙포스터 · 새로세로) — AIO2O 솔루션",
            description="URL 하나로 홍보 이미지·영상·노래 생성부터 멀티채널 배포·성과 관리까지 자동화하는 AIO2O ADO2, 무빙포스터, 새로세로 솔루션.",
            active_nav="solutions",
            body_html=body,
            breadcrumbs=[("홈", "/"), ("솔루션", "/solutions/"), ("AI 마케팅 자동화", "/solutions/marketing/")]
        )
    )

# ---------------------------------------------------------------------------
# PAGE 5: SOLUTION — INFINITH (/solutions/infinith/)
# ---------------------------------------------------------------------------
def build_solution_infinith():
    body = f"""
<section class="page-hero">
  <div class="container page-hero-grid">
    <div>
      <nav class="breadcrumb"><a href="/">홈</a><span>/</span><a href="/solutions/">솔루션</a><span>/</span><span>INFINITH</span></nav>
      <div class="eyebrow">INFINITH · MEDICAL &amp; ENTERPRISE AX</div>
      <h1>데이터로 진단하고 실행하는<br>AI 마케팅 전략 플래너, INFINITH</h1>
      <p class="page-hero-lead">의료 클리닉과 전문 기업이 AI 검색·답변 엔진에서 정확히 발견되고 신뢰받을 수 있도록 공식 정보를 구조화하고, 캠페인 전략 수립과 다국어 확장을 자동화합니다.</p>
      <div style="display:flex;gap:12px;flex-wrap:wrap;">
        <a class="btn btn-primary" href="/contact/">INFINITH 도입 상담 →</a>
        <a class="btn btn-secondary" href="/notes/aeo-site-record/">AEO 측정·구조화 기록 보기</a>
      </div>
    </div>
    <div class="page-hero-media">
      <img src="/assets/product/infinith-landing.webp" alt="INFINITH 의료 클리닉 전용 AI 마케팅 전략 플래너">
    </div>
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="section-head">
      <div class="eyebrow">CORE CAPABILITIES</div>
      <h2 class="section-title">AI 검색 전환 시대, 브랜드가 선택받는 3대 전략 엔진</h2>
    </div>
    <div class="grid-3">
      <div class="card"><span class="step-badge">01</span><h3>AI 답변 가시성 정밀 진단</h3><p style="color:var(--text-2);">주요 AI 모델(GPT·Claude·Gemini 등)이 귀사와 경쟁사를 어떻게 답변·추천하는지 정량 측정하고 누락된 근거를 파악합니다.</p></div>
      <div class="card"><span class="step-badge">02</span><h3>공식정보 구조화 &amp; Schema</h3><p style="color:var(--text-2);">AI 크롤러가 오해 없이 인용할 수 있도록 진료과목·시술·실적·출처를 Schema.org 온톨로지와 정적 문서로 구조화합니다.</p></div>
      <div class="card"><span class="step-badge">03</span><h3>클리닉 맞춤 캠페인 플래닝</h3><p style="color:var(--text-2);">뷰성형외과 도입으로 검증된 의료 클리닉 워크플로를 바탕으로 다국어 상담·콘텐츠 전략을 일관되게 실행합니다.</p></div>
    </div>
  </div>
</section>

<section class="section section-alt">
  <div class="container">
    <div class="grid-2" style="align-items:center;">
      <div>
        <div class="eyebrow">MULTI-LLM BENCHMARK · TRIPLEPICK</div>
        <h2 class="section-title">3대 AI 모델을 교차 검증하는 멀티모델 운영 노하우</h2>
        <p style="color:var(--text-2);margin-bottom:18px;">AIO2O는 GPT·Claude·Gemini 3대 AI 모델의 추론·예측 성능을 실제 시즌 전체에 걸쳐 공개 검증한 '트리플픽' 프로젝트를 완주하며 멀티 LLM 평가·오케스트레이션 역량을 축적했습니다.</p>
        <div class="impact-compare" style="margin-bottom:18px;">
          <div class="impact-before"><span>구조화 전 AI 언급</span><strong>1 ~ 2 / 10회</strong></div>
          <div class="impact-arrow">→</div>
          <div class="impact-after"><span>구조화 후 실측</span><strong>9+ / 10회</strong></div>
        </div>
        <a class="btn btn-primary btn-sm" href="/news/">관련 보도자료 보기 →</a>
      </div>
      <div class="page-hero-media">
        <img src="/assets/product/triplepick-season-results.webp" alt="트리플픽 3대 AI 교차 검증 결과">
      </div>
    </div>
  </div>
</section>
{cta_band("병·의원 및 전문 기업의 AI 검색 전략, INFINITH로 시작하세요", "현재 브랜드의 AI 답변 노출 진단부터 공식정보 구조화, 전략 플래너 구축까지 지원합니다.")}
"""
    write_page(
        "solutions/infinith/index.html",
        render_page(
            path="/solutions/infinith/",
            title="INFINITH (인피니스) 메디컬·기업 AI 전략 플래너 — AIO2O 솔루션",
            description="뷰성형외과 도입 의료 클리닉 AI 마케팅 전략 플래너 INFINITH와 AI 답변 언급률 9+/10 공식정보 구조화 솔루션.",
            active_nav="solutions",
            body_html=body,
            breadcrumbs=[("홈", "/"), ("솔루션", "/solutions/"), ("INFINITH", "/solutions/infinith/")]
        )
    )

# ---------------------------------------------------------------------------
# PAGE 6: SOLUTION — ON-DEVICE AI (/solutions/on-device/)
# ---------------------------------------------------------------------------
def build_solution_on_device():
    body = f"""
<section class="page-hero">
  <div class="container page-hero-grid">
    <div>
      <nav class="breadcrumb"><a href="/">홈</a><span>/</span><a href="/solutions/">솔루션</a><span>/</span><span>온디바이스 AI</span></nav>
      <div class="eyebrow">ON-DEVICE VOICE AI · 20+ YEARS EXPERIENCE</div>
      <h1>기기 안에서 즉시 동작하는<br>초경량 온디바이스 음성 AI</h1>
      <p class="page-hero-lead">AI 칩(SoC)에 경량 AI 소프트웨어를 탑재해 클라우드 의존 없이 방송·통신 셋톱박스와 스마트 가전의 음성 인식과 TV 에코·잡음 제거 성능을 극대화합니다.</p>
      <div style="display:flex;gap:12px;flex-wrap:wrap;">
        <a class="btn btn-primary" href="/contact/">온디바이스 AI 기술 상담 →</a>
        <a class="btn btn-secondary" href="/cases/marusys/">글로벌 미디어 적용 사례</a>
      </div>
    </div>
    <div class="wb-stage" style="min-height:330px;">
      <div style="display:flex;justify-content:space-between;font-family:var(--font-mono);font-size:0.74rem;color:#93c5fd;">
        <span>REALTIME EDGE DSP · DENOISING</span>
        <span>ZERO CLOUD LATENCY</span>
      </div>
      <canvas data-canvas="acoustic" aria-label="온디바이스 음성 잡음 제거 파형"></canvas>
      <div style="display:flex;justify-content:space-between;font-size:0.78rem;color:#cbd5e1;">
        <span>TV 출력음 에코 캔슬링 + 생활 소음 차단</span>
        <span>SoC 경량화 탑재</span>
      </div>
    </div>
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="section-head">
      <div class="eyebrow">TECHNICAL FOUNDATION</div>
      <h2 class="section-title">기가지니 개발 DNA와 20+년 방송·통신 납품 역량</h2>
      <p class="section-lead">안성민 대표와 핵심 연구진은 국내 대표 AI 스피커 '기가지니' 개발 및 다수 방송·통신 셋톱박스 상용 납품 경험을 보유하고 있습니다.</p>
    </div>
    <div class="grid-3">
      <div class="card"><span class="step-badge">01</span><h3>TV 에코 &amp; 원거리 잡음 제거</h3><p style="color:var(--text-2);">거실 TV 출력음과 생활 소음이 혼재된 환경에서도 사용자의 음성 명령만 정밀 분리해 인식률을 높입니다.</p></div>
      <div class="card"><span class="step-badge">02</span><h3>AI 칩(SoC) 경량 모델 최적화</h3><p style="color:var(--text-2);">제한된 메모리와 연산 자원을 가진 셋톱박스·리모컨·가전 칩셋에 맞춰 음성 AI와 경량 LLM을 최적화합니다.</p></div>
      <div class="card"><span class="step-badge">03</span><h3>글로벌 방송·통신사 확장</h3><p style="color:var(--text-2);">KT스카이라이프 AI 음성 리모컨·VOD 메타 추천에 이어 마르시스 베트남, APAC TV Summit을 통해 해외 Pay-TV 시장을 공략합니다.</p></div>
    </div>
  </div>
</section>

<section class="section section-alt">
  <div class="container">
    <div class="grid-2" style="align-items:center;">
      <div class="page-hero-media">
        <img src="/assets/photos/apac-tv-summit-2025.webp" alt="2025 APAC TV Summit 방콕 현장">
      </div>
      <div>
        <div class="eyebrow">GLOBAL MEDIA &amp; PAY-TV</div>
        <h2 class="section-title">APAC 미디어 · 글로벌 셋톱박스 시장 진출</h2>
        <p style="color:var(--text-2);margin-bottom:16px;">AIO2O는 2025 APAC TV Summit과 MS Ignite 2025 참가, 하노이 지사 운영을 통해 아시아·태평양 방송·통신 사업자(LinkNet, TOYA, 마르시스 등)와 온디바이스 음성·콘텐츠 AI 협력을 확대하고 있습니다.</p>
        <a class="btn btn-secondary btn-sm" href="/cases/marusys/">마르시스 베트남 사례 보기 →</a>
      </div>
    </div>
  </div>
</section>
{cta_band("셋톱박스·가전·디바이스에 최적화된 온디바이스 AI를 검토하세요", "타깃 SoC 사양과 적용 시나리오를 공유해 주시면 기술 검토와 샘플 연동을 안내해 드립니다.")}
"""
    write_page(
        "solutions/on-device/index.html",
        render_page(
            path="/solutions/on-device/",
            title="온디바이스 AI (초경량 음성인식·잡음제거) — AIO2O 솔루션",
            description="20+년 방송·통신 셋톱박스 및 SoC 개발 역량 기반의 AIO2O 온디바이스 음성 AI, TV 에코 제거, 경량 AI 소프트웨어 솔루션.",
            active_nav="solutions",
            body_html=body,
            breadcrumbs=[("홈", "/"), ("솔루션", "/solutions/"), ("온디바이스 AI", "/solutions/on-device/")]
        )
    )

# ---------------------------------------------------------------------------
# PAGE 7: CASES HUB (/cases/) + 5 DEDICATED CASE STUDY PAGES
# ---------------------------------------------------------------------------
def build_cases():
    cards_html = ""
    for c in ALL_CASES:
        href = f"/cases/{c['slug']}/" if c.get("has_page") else c.get("href", "/cases/")
        cta_txt = "상세 리포트 보기 →" if c.get("has_page") else "관련 솔루션 보기 →"
        cards_html += f"""
        <article class="card card-link" data-filter-item data-category="{c['cat']}" data-search-text="{esc(c['client'] + ' ' + c['industry'] + ' ' + c['headline'] + ' ' + c['summary'])}">
          <div class="card-media"><img src="{c['img']}" alt="{esc(c['client'])}" loading="lazy"></div>
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
            <span class="impact-tag">{esc(c['cat_label'])}</span>
            <span style="font-size:0.76rem;color:var(--text-3);">{esc(c['industry'])}</span>
          </div>
          <h3>{esc(c['client'])}</h3>
          <p style="font-weight:700;font-size:0.94rem;color:var(--blue-soft);">{esc(c['metric'])}</p>
          <p style="font-size:0.9rem;color:var(--text-2);">{esc(c['summary'])}</p>
          <div style="margin-top:auto;padding-top:10px;display:flex;justify-content:space-between;align-items:center;gap:8px;">
            <a class="btn btn-primary btn-sm" href="{href}">{cta_txt}</a>
            <span style="font-size:0.74rem;color:var(--text-3);">{esc(c['sourceLabel'])}</span>
          </div>
        </article>
        """

    hub_body = f"""
<section class="page-hero">
  <div class="container">
    <nav class="breadcrumb"><a href="/">홈</a><span>/</span><span>고객 사례</span></nav>
    <div class="eyebrow">CUSTOMER IMPACT · 10 VERIFIED CASES</div>
    <h1>산업 현장에서 숫자로 증명된<br>AIO2O 고객 성공 사례</h1>
    <p class="page-hero-lead" style="max-width:720px;">대기업 통합구매부터 전통시장 135개 점포, 통신·글로벌 전시, 의료 클리닉, 해외 방송·미디어까지 모든 성과는 1차 언론 보도와 공식 계약에 근거합니다.</p>
  </div>
</section>

<section class="section" data-filter-root>
  <div class="container">
    <div class="filter-bar">
      <div class="filter-pills">
        <button class="filter-pill is-active" type="button" data-filter-cat="all">전체 (10)</button>
        <button class="filter-pill" type="button" data-filter-cat="negotiation">AI 협상</button>
        <button class="filter-pill" type="button" data-filter-cat="marketing">AI 마케팅</button>
        <button class="filter-pill" type="button" data-filter-cat="infinith">INFINITH</button>
        <button class="filter-pill" type="button" data-filter-cat="on-device">온디바이스·미디어</button>
      </div>
      <div style="display:flex;align-items:center;gap:12px;">
        <span data-filter-count style="font-size:0.84rem;color:var(--text-3);">10건 표시 중</span>
        <input class="search-input" type="search" placeholder="고객사·산업군 검색..." data-filter-search>
      </div>
    </div>
    <div class="grid-3">{cards_html}</div>
  </div>
</section>
{cta_band()}
"""
    write_page(
        "cases/index.html",
        render_page(
            path="/cases/",
            title="고객 사례 — AIO2O 검증된 산업 현장 성과",
            description="KT커머스, 성동구 금남시장, KT MWC 2026, 포디움앤컴퍼니 강남미인, 마르시스 베트남, 뷰성형외과 등 AIO2O의 10대 고객 성공 사례.",
            active_nav="cases",
            body_html=hub_body,
            breadcrumbs=[("홈", "/"), ("고객 사례", "/cases/")]
        )
    )

    # Generate the 5 dedicated deep-dive case study pages directly from RAW_CASES
    case_img_map = {c["slug"]: c["img"] for c in ALL_CASES}
    sol_link_map = {
        "negotiation": ("/solutions/negotiation/", "AI 협상 (NEGOTIUM)"),
        "marketing": ("/solutions/marketing/", "AI 마케팅 자동화 (ADO2)"),
        "on-device": ("/solutions/on-device/", "온디바이스 AI"),
    }

    for rc in RAW_CASES:
        slug = rc["slug"]
        det = rc.get("detail", {})
        title = clean_brand(det.get("title") or f"{rc['client']} 도입 사례")
        summary_txt = clean_brand((det.get("summary") or {}).get("text") or rc.get("result", ""))
        challenge_txt = clean_brand((det.get("challenge") or {}).get("text") or rc.get("challenge", ""))
        approach_items = (det.get("approach") or {}).get("items", [])
        results_items = det.get("results") or []
        timeline_items = det.get("timeline") or []
        hero_img = case_img_map.get(slug, "/assets/photos/mwc-2026-kt-booth.webp")
        sol_href, sol_name = sol_link_map.get(rc.get("solution", "marketing"), ("/solutions/", "AIO2O 솔루션"))

        approach_html = "".join(f"<li>{esc(it.get('text',''))} <span style='font-size:0.78rem;color:var(--text-3);'>({esc(it.get('sourceLabel',''))})</span></li>" for it in approach_items)
        results_html = ""
        for r in results_items:
            if isinstance(r, dict):
                txt = r.get("text") or r.get("label") or r.get("value") or ""
                src = r.get("sourceLabel") or ""
                results_html += f"<div class='card'><strong>{esc(txt)}</strong><span style='font-size:0.78rem;color:var(--text-3);'>{esc(src)}</span></div>"
        if not results_html:
            results_html = f"<div class='card'><strong>{esc(rc.get('result',''))}</strong><span style='font-size:0.78rem;color:var(--text-3);'>{esc(rc.get('sourceLabel',''))}</span></div>"

        tl_html = ""
        for t in timeline_items:
            if isinstance(t, dict):
                tl_html += f"<div class='timeline-item'><span class='timeline-date'>{esc(t.get('date',''))}</span><strong>{esc(t.get('text') or t.get('title',''))}</strong></div>"

        # Related cases
        related_html = ""
        for other in ALL_CASES[:5]:
            if other["slug"] == slug:
                continue
            related_html += f"<a class='card card-link' href='/cases/{other['slug']}/'><strong>{esc(other['client'])}</strong><span style='font-size:0.84rem;color:var(--text-2);'>{esc(other['metric'])}</span></a>"

        detail_body = f"""
<section class="page-hero">
  <div class="container page-hero-grid">
    <div>
      <nav class="breadcrumb"><a href="/">홈</a><span>/</span><a href="/cases/">고객 사례</a><span>/</span><span>{esc(rc['client'])}</span></nav>
      <div class="eyebrow">{esc(rc.get('industry',''))} · {esc(sol_name)}</div>
      <h1>{esc(title)}</h1>
      <p class="page-hero-lead">{esc(summary_txt)}</p>
      <div style="display:flex;gap:12px;flex-wrap:wrap;">
        <a class="btn btn-primary" href="/contact/">유사 사례 도입 상담 →</a>
        <a class="btn btn-secondary" href="{sol_href}">적용 솔루션 보기</a>
      </div>
    </div>
    <div class="page-hero-media">
      <img src="{hero_img}" alt="{esc(rc['client'])} 현장 사진">
    </div>
  </div>
</section>

<section class="section">
  <div class="container article-layout">
    <article class="prose">
      <h2>현장 과제</h2>
      <p>{esc(challenge_txt)}</p>

      <h2>적용 및 실행 방식</h2>
      <ul>{approach_html or f"<li>{esc(rc.get('application',''))}</li>"}</ul>

      <h2>검증된 핵심 성과</h2>
      <div class="grid-2" style="margin-bottom:24px;">{results_html}</div>

      {f'<h2>추진 타임라인</h2><div class="timeline">{tl_html}</div>' if tl_html else ''}
    </article>

    <aside class="sticky-aside">
      <div class="card">
        <div class="eyebrow">CASE SUMMARY</div>
        <dl class="fact-dl">
          <div class="fact-row"><dt>고객사</dt><dd>{esc(rc['client'])}</dd></div>
          <div class="fact-row"><dt>산업군</dt><dd>{esc(rc.get('industry',''))}</dd></div>
          <div class="fact-row"><dt>적용 솔루션</dt><dd><a href="{sol_href}" style="color:var(--blue-soft);font-weight:700;">{esc(sol_name)}</a></dd></div>
          <div class="fact-row"><dt>핵심 결과</dt><dd>{esc(rc.get('result',''))}</dd></div>
          <div class="fact-row"><dt>공식 근거</dt><dd><a href="{esc(rc.get('source','#'))}" target="_blank" rel="noopener noreferrer" style="color:var(--blue-soft);">{esc(rc.get('sourceLabel','보도자료'))} ↗</a></dd></div>
        </dl>
      </div>
      <div class="card">
        <h3 style="font-size:1rem;">다른 고객 사례</h3>
        <div style="display:flex;flex-direction:column;gap:10px;">{related_html}</div>
      </div>
    </aside>
  </div>
</section>
{cta_band()}
"""
        write_page(
            f"cases/{slug}/index.html",
            render_page(
                path=f"/cases/{slug}/",
                title=f"{rc['client']} 사례 — {title} | AIO2O",
                description=summary_txt,
                active_nav="cases",
                body_html=detail_body,
                breadcrumbs=[("홈", "/"), ("고객 사례", "/cases/"), (rc["client"], f"/cases/{slug}/")]
            )
        )

# ---------------------------------------------------------------------------
# PAGE 8: FIELD & TECHNICAL NOTES HUB (/notes/) + 5 DETAIL PAGES
# ---------------------------------------------------------------------------
def build_notes():
    hub_cards = ""
    for n in RAW_NOTES:
        img = MEDIA_MAP.get(n.get("cover", ""), {}).get("url", "/assets/photos/itu-winner-certificate-2025.webp")
        hub_cards += f"""
        <article class="card card-link">
          <div class="card-media"><img src="{img}" alt="{esc(n['title'])}" loading="lazy"></div>
          <span class="impact-tag">{esc(n.get('date',''))} · 현장 기록</span>
          <h3>{esc(n['title'])}</h3>
          <p style="font-size:0.9rem;color:var(--text-2);">{esc(n.get('summary',''))}</p>
          <div style="margin-top:auto;padding-top:10px;"><a class="btn btn-primary btn-sm" href="/notes/{n['id']}/">전문 읽기 →</a></div>
        </article>
        """

    hub_body = f"""
<section class="page-hero">
  <div class="container">
    <nav class="breadcrumb"><a href="/">홈</a><span>/</span><span>현장 노트</span></nav>
    <div class="eyebrow">FIELD &amp; TECHNICAL NOTES</div>
    <h1>개발 기록과 도입 검토의 투명한 현장 노트</h1>
    <p class="page-hero-lead" style="max-width:720px;">AI 협상 에이전트의 공개 보도 기록, ADO2 공동 개발 과정, AEO 정보 구조화 측정 방법, 도입 전 데이터·승인·운영 검토 기준을 원문 출처와 함께 정리했습니다.</p>
  </div>
</section>
<section class="section">
  <div class="container">
    <div class="grid-3">{hub_cards}</div>
  </div>
</section>
{cta_band()}
"""
    write_page(
        "notes/index.html",
        render_page(
            path="/notes/",
            title="현장 노트 — AIO2O 기술·개발·도입 검토 기록",
            description="AI 협상 에이전트, ADO2 공동 개발, AEO 구조화 측정, 도입 전 데이터 및 승인 기준 검토 등 AIO2O의 5대 공식 현장 기술 노트.",
            active_nav="notes",
            body_html=hub_body,
            breadcrumbs=[("홈", "/"), ("현장 노트", "/notes/")]
        )
    )

    for n in RAW_NOTES:
        cover_url = MEDIA_MAP.get(n.get("cover", ""), {}).get("url", "/assets/photos/itu-winner-certificate-2025.webp")
        blocks_html = ""
        for b in n.get("blocks", []):
            bt = b.get("type")
            if bt == "h2":
                blocks_html += f"<h2>{esc(b.get('text',''))}</h2>"
            elif bt == "p":
                blocks_html += f"<p>{esc(b.get('text',''))}</p>"
            elif bt == "list":
                lis = "".join(
                    f"<li>{esc(it if isinstance(it, str) else it.get('text',''))}</li>"
                    for it in b.get("items", [])
                )
                blocks_html += f"<ul>{lis}</ul>"
            elif bt == "figure":
                m = MEDIA_MAP.get(b.get("media", ""))
                if m:
                    blocks_html += f"<figure><img src='{m['url']}' alt='{esc(m['caption'])}' loading='lazy'><figcaption>{esc(m['caption'])} ({esc(m['sourceLabel'])})</figcaption></figure>"
            elif bt == "chips":
                chips = "".join(f"<span class='faq-cat-pill' style='margin:4px;'>{esc(x)}</span>" for x in b.get("items", []))
                blocks_html += f"<div style='margin:16px 0;'>{chips}</div>"
            elif bt == "crawlers":
                blocks_html += "<div class='card' style='margin:20px 0;'><strong>주요 AI·검색 크롤러 대응</strong><p style='margin:0;color:var(--text-2);'>Googlebot, Bingbot, OAI-SearchBot, GPTBot, ClaudeBot, PerplexityBot, Yeti 등이 정적 HTML·Schema.org·llms.txt를 즉시 파싱할 수 있도록 설계했습니다.</p></div>"

        other_notes = "".join(
            f"<a href='/notes/{o['id']}/' style='font-size:0.88rem;color:var(--blue-soft);font-weight:600;'>· {esc(o['title'])}</a>"
            for o in RAW_NOTES if o["id"] != n["id"]
        )

        detail_body = f"""
<section class="page-hero">
  <div class="container page-hero-grid">
    <div>
      <nav class="breadcrumb"><a href="/">홈</a><span>/</span><a href="/notes/">현장 노트</a><span>/</span><span>기록 상세</span></nav>
      <div class="eyebrow">FIELD NOTE · {esc(n.get('date',''))}</div>
      <h1>{esc(n['title'])}</h1>
      <p class="page-hero-lead">{esc(n.get('summary',''))}</p>
    </div>
    <div class="page-hero-media">
      <img src="{cover_url}" alt="{esc(n['title'])}">
    </div>
  </div>
</section>

<section class="section">
  <div class="container article-layout">
    <article class="prose">
      <div class="card" style="margin-bottom:28px;background:var(--bg-2);">
        <strong style="font-size:0.86rem;color:var(--blue-soft);">기록 범위 및 원칙</strong>
        <p style="margin:6px 0 0;font-size:0.88rem;">{esc(n.get('scope','공개된 보도자료와 공식 확인 사실만을 기준으로 작성했습니다.'))}</p>
      </div>
      {blocks_html}
    </article>

    <aside class="sticky-aside">
      <div class="card">
        <div class="eyebrow">OTHER FIELD NOTES</div>
        <div style="display:flex;flex-direction:column;gap:10px;">{other_notes}</div>
      </div>
      <div class="card">
        <h3 style="font-size:1rem;">도입 검토가 필요하신가요?</h3>
        <p style="font-size:0.86rem;color:var(--text-2);">귀사의 데이터 환경과 운영 목표에 맞는 적용 범위를 함께 검토해 드립니다.</p>
        <a class="btn btn-primary btn-sm" href="/contact/">전문가 상담 요청 →</a>
      </div>
    </aside>
  </div>
</section>
"""
        write_page(
            f"notes/{n['id']}/index.html",
            render_page(
                path=f"/notes/{n['id']}/",
                title=f"{clean_brand(n['title'])} — 현장 노트 | AIO2O",
                description=clean_brand(n.get("summary", "")),
                active_nav="notes",
                body_html=detail_body,
                breadcrumbs=[("홈", "/"), ("현장 노트", "/notes/"), (clean_brand(n["title"]), f"/notes/{n['id']}/")]
            )
        )

# ---------------------------------------------------------------------------
# PAGE 9: NEWSROOM (/news/) — ALL 36 OFFICIAL PRESS RELEASES
# ---------------------------------------------------------------------------
def build_newsroom():
    pub_news = [x for x in RAW_NEWS if x.get("publish", True)]
    cards = ""
    for item in pub_news:
        img_id = RAW_NEWS_IMG.get(item.get("id", ""), "")
        img = MEDIA_MAP.get(img_id, {}).get("url")
        sol = item.get("solution") or "company"
        if sol not in ("negotiation", "marketing", "on-device"):
            sol = "company"
        sol_labels = {"negotiation": "AI 협상", "marketing": "AI 마케팅", "on-device": "온디바이스·글로벌", "company": "기업·수상·IR"}
        media_block = f'<div class="card-media"><img src="{img}" alt="{esc(item["title"])}" loading="lazy"></div>' if img else ""
        url = item.get("url") or item.get("source") or "#"
        cards += f"""
        <article class="card card-link" data-filter-item data-category="{sol}" data-search-text="{esc(item['title'] + ' ' + item.get('summary','') + ' ' + item.get('outlet',''))}">
          {media_block}
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
            <span class="impact-tag">{sol_labels[sol]}</span>
            <span style="font-family:var(--font-mono);font-size:0.76rem;color:var(--text-3);">{esc(item.get('date',''))}</span>
          </div>
          <h3 style="font-size:1.05rem;">{esc(item['title'])}</h3>
          <p style="font-size:0.88rem;color:var(--text-2);">{esc(item.get('summary','')[:150])}</p>
          <div style="margin-top:auto;padding-top:10px;display:flex;justify-content:space-between;align-items:center;">
            <span style="font-size:0.78rem;color:var(--text-3);">{esc(item.get('outlet','언론 보도'))}</span>
            <a style="font-size:0.84rem;font-weight:700;color:var(--blue-soft);" href="{esc(url)}" target="_blank" rel="noopener noreferrer">원문 기사 ↗</a>
          </div>
        </article>
        """

    body = f"""
<section class="page-hero">
  <div class="container">
    <nav class="breadcrumb"><a href="/">홈</a><span>/</span><span>뉴스룸</span></nav>
    <div class="eyebrow">AIO2O NEWSROOM · {len(pub_news)} PRESS RELEASES</div>
    <h1>언론과 공식 보도로 보는 AIO2O의 행보</h1>
    <p class="page-hero-lead" style="max-width:720px;">UN ITU 수상, MWC 2026 참가, KT커머스·금남시장·뷰성형외과·포디움앤컴퍼니·마르시스 등 AIO2O의 모든 공식 보도자료와 언론 기사 아카이브입니다.</p>
  </div>
</section>

<section class="section" data-filter-root>
  <div class="container">
    <div class="filter-bar">
      <div class="filter-pills">
        <button class="filter-pill is-active" type="button" data-filter-cat="all">전체 ({len(pub_news)})</button>
        <button class="filter-pill" type="button" data-filter-cat="negotiation">AI 협상</button>
        <button class="filter-pill" type="button" data-filter-cat="marketing">AI 마케팅</button>
        <button class="filter-pill" type="button" data-filter-cat="on-device">온디바이스·글로벌</button>
        <button class="filter-pill" type="button" data-filter-cat="company">기업·수상·IR</button>
      </div>
      <div style="display:flex;align-items:center;gap:12px;">
        <span data-filter-count style="font-size:0.84rem;color:var(--text-3);">{len(pub_news)}건 표시 중</span>
        <input class="search-input" type="search" placeholder="기사 제목·키워드 검색..." data-filter-search>
      </div>
    </div>
    <div class="grid-3">{cards}</div>
  </div>
</section>
"""
    write_page(
        "news/index.html",
        render_page(
            path="/news/",
            title="뉴스룸 — AIO2O 보도자료 및 언론 보도",
            description="주식회사 에이아이오투오(AIO2O)의 공식 보도자료 및 주요 언론 기사 아카이브.",
            active_nav="news",
            body_html=body,
            breadcrumbs=[("홈", "/"), ("뉴스룸", "/news/")]
        )
    )

# ---------------------------------------------------------------------------
# PAGE 10: COMPANY OVERVIEW (/company/)
# ---------------------------------------------------------------------------
def build_company():
    history_html = "".join(
        f"<div class='timeline-item'><span class='timeline-date'>{esc(h.get('date',''))}</span><span class='faq-cat-pill'>{esc(h.get('category',''))}</span><strong>{esc(h.get('title',''))}</strong></div>"
        for h in RAW_HISTORY
    )
    partner_cards = "".join(
        f"<div class='partner-card'><img src='{p['logo']}' alt='{esc(p['name'])}' loading='lazy'><span>{esc(p['name'])}</span></div>"
        for p in PARTNERS
    )
    partner_cards += "<div class='partner-card'><strong style='font-size:1.3rem;color:#032d60;'>KT</strong><span>상생협력 R&amp;D · MWC 2026</span></div>"

    body = f"""
<section class="page-hero">
  <div class="container page-hero-grid">
    <div>
      <nav class="breadcrumb"><a href="/">홈</a><span>/</span><span>회사 소개</span></nav>
      <div class="eyebrow">ABOUT (주)에이아이오투오 · EST. 2017</div>
      <h1>소상공인과 기업의 AX 전환을<br>함께하는 에이전틱 AI 파트너</h1>
      <p class="page-hero-lead">2017년 설립된 (주)에이아이오투오(AIO2O)는 AI 에이전트로 실제 산업 현장의 문제를 해결합니다. 최근 4년 연속 매출 100억 원 이상 영업이익 흑자를 달성하며 신한투자증권과 상장(IPO)을 준비하고 있습니다.</p>
      <div class="hero-kpi-strip" style="margin-top:12px;">
        <div class="hero-kpi"><strong>2017.08</strong><span>법인 설립</span></div>
        <div class="hero-kpi"><strong>4년 연속</strong><span>매출 100억+ 흑자</span></div>
        <div class="hero-kpi"><strong>3개 거점</strong><span>대구·판교·하노이</span></div>
        <div class="hero-kpi"><strong>13+</strong><span>핵심 파트너</span></div>
      </div>
    </div>
    <div class="page-hero-media">
      <img src="/assets/photos/korea-ai-award-2025-11.webp" alt="제1회 대한민국 인공지능 혁신대상 시상식">
    </div>
  </div>
</section>

<div class="subnav-bar">
  <div class="container subnav-inner">
    <a class="subnav-link" href="#overview">기업 개요 &amp; 리더십</a>
    <a class="subnav-link" href="#awards">수상 &amp; 인증</a>
    <a class="subnav-link" href="#history">연혁 (22건)</a>
    <a class="subnav-link" href="#partners">파트너 생태계</a>
    <a class="subnav-link" href="#locations">글로벌 3대 거점</a>
  </div>
</div>

<section class="section" id="overview">
  <div class="container">
    <div class="grid-2" style="align-items:start;">
      <div class="card">
        <div class="eyebrow">MISSION &amp; VISION</div>
        <h3>미션과 비전</h3>
        <p style="color:var(--text-2);"><strong>미션:</strong> AI 에이전트로 산업 현장의 실제 문제를 해결합니다.</p>
        <p style="color:var(--text-2);"><strong>비전:</strong> 소상공인과 기업의 AX 전환을 함께하는 에이전틱 AI 파트너.</p>
        <hr style="border:0;border-top:1px solid var(--line);margin:8px 0;">
        <div class="eyebrow">LEADERSHIP &amp; R&amp;D DNA</div>
        <h3>안성민 대표이사 &amp; 우수 기업부설연구소</h3>
        <p style="color:var(--text-2);">안성민 대표는 국내 최초 AI 셋톱박스·스피커 '기가지니' 핵심 개발 리더 출신으로, 2017년 AIO2O를 설립해 온디바이스 음성 AI에서 B2B AI 가격 협상, 멀티모달 AI 마케팅 자동화까지 상용 AI 사업을 확장해 왔습니다. 2024년 과기정통부 우수 기업부설연구소 지정 및 고려대 HI-AI 연구원 공동 연구를 수행합니다.</p>
      </div>
      <div class="fact-sheet-card">
        <div class="eyebrow">CORPORATE FACT SHEET</div>
        <dl class="fact-dl">
          <div class="fact-row"><dt>회사명</dt><dd>주식회사 에이아이오투오 (AIO2O)</dd></div>
          <div class="fact-row"><dt>대표이사</dt><dd>안성민</dd></div>
          <div class="fact-row"><dt>설립일</dt><dd>2017년 8월 16일</dd></div>
          <div class="fact-row"><dt>사업 분야</dt><dd>AI 협상 · AI 마케팅 자동화 · INFINITH · 온디바이스 AI</dd></div>
          <div class="fact-row"><dt>재무 성과</dt><dd>최근 4년 연속 매출 100억 원 이상, 영업이익 흑자</dd></div>
          <div class="fact-row"><dt>IPO 주관사</dt><dd>신한투자증권 대표주관 계약 (2025.09)</dd></div>
          <div class="fact-row"><dt>주요 인증</dt><dd>우수 기업부설연구소(2024) · 벤처기업(연구개발유형 ~2028.07) · Inno-Biz · ISO 9001</dd></div>
          <div class="fact-row"><dt>연락처</dt><dd>070-4260-8310 / contact@o2o.kr</dd></div>
        </dl>
      </div>
    </div>
  </div>
</section>

<section class="section section-alt" id="awards">
  <div class="container">
    <div class="section-head">
      <div class="eyebrow">AWARDS &amp; CERTIFICATIONS</div>
      <h2 class="section-title">국내외 공식 수상 및 정부 인증</h2>
    </div>
    <div class="grid-3">
      <article class="card">
        <div class="card-media"><img src="/assets/photos/itu-winner-certificate-2025.webp" alt="ITU 수상 증서" loading="lazy"></div>
        <span class="impact-tag">2025.07 · UN 산하 국제수상</span>
        <h3>UN ITU AI for Good 2025 수상</h3>
        <p style="font-size:0.88rem;color:var(--text-2);">전 세계 320개 팀이 지원한 Innovate for Impact 금융(Finance) 부문에서 AI 가격 협상 솔루션으로 수상했습니다.</p>
      </article>
      <article class="card">
        <div class="card-media"><img src="/assets/photos/korea-ai-award-2025-11.webp" alt="대한민국 AI 혁신대상" loading="lazy"></div>
        <span class="impact-tag">2025.11 · 국회 시상</span>
        <h3>제1회 대한민국 인공지능 혁신대상</h3>
        <p style="font-size:0.88rem;color:var(--text-2);">국회 체험관에서 시상된 제1회 대회에서 AI 협상과 마케팅 자동화의 산업 현장 실용성을 인정받았습니다.</p>
      </article>
      <article class="card">
        <div class="card-media"><img src="/assets/photos/quality-contest-2025-08.webp" alt="국가품질혁신경진대회" loading="lazy"></div>
        <span class="impact-tag">2025.08 · 산업부·표준협회</span>
        <h3>제51회 국가품질혁신경진대회 수상</h3>
        <p style="font-size:0.88rem;color:var(--text-2);">전국 317개 팀이 참가한 대회에서 상생협력 부문 수상으로 대기업-중소기업 AI 협업 성과를 입증했습니다.</p>
      </article>
      <article class="card">
        <div class="card-media"><img src="/assets/photos/daegu-growth-2025-08.webp" alt="대구시 미래신산업 고성장기업" loading="lazy"></div>
        <span class="impact-tag">2025.08 · 대구광역시</span>
        <h3>대구시 미래신산업 고성장기업 선정</h3>
        <p style="font-size:0.88rem;color:var(--text-2);">미래신산업 분야 기술 성장성과 매출 실적을 인정받아 고성장기업으로 선정되었습니다.</p>
      </article>
      <article class="card">
        <div class="card-media"><img src="/assets/photos/mwc-2026-kt-booth.webp" alt="MWC 2026 KT 상생협력관" loading="lazy"></div>
        <span class="impact-tag">2025.02 &amp; 2026.03 · KT</span>
        <h3>KT 우수협력상 &amp; MWC 2026 공동 전시</h3>
        <p style="font-size:0.88rem;color:var(--text-2);">미래기술 발전 기여 KT 우수협력상 수상, 상생협력 R&amp;D 단독 선정 및 MWC 2026 ADO2 글로벌 공개.</p>
      </article>
      <article class="card">
        <div class="card-media"><img src="/assets/photos/ms-ignite-2025.webp" alt="MS Ignite 2025" loading="lazy"></div>
        <span class="impact-tag">2023–2024 · 국가 인증</span>
        <h3>중기부장관상 · 우수 기업부설연구소</h3>
        <p style="font-size:0.88rem;color:var(--text-2);">중소벤처기업부장관상(2024.11), 과기정통부 우수 기업부설연구소(2024.11), Inno-Biz(2023.09), ISO 9001(2023.11).</p>
      </article>
    </div>
  </div>
</section>

<section class="section" id="history">
  <div class="container">
    <div class="section-head">
      <div class="eyebrow">HISTORY · 2017 — 2026</div>
      <h2 class="section-title">AIO2O 주요 연혁 (22개 이정표)</h2>
    </div>
    <div class="timeline">{history_html}</div>
  </div>
</section>

<section class="section section-alt" id="partners">
  <div class="container">
    <div class="section-head">
      <div class="eyebrow">PARTNERS &amp; ECOSYSTEM</div>
      <h2 class="section-title">함께 산업의 AX를 만들어 온 기업·기관</h2>
    </div>
    <div class="partner-grid">{partner_cards}</div>
  </div>
</section>

<section class="section" id="locations">
  <div class="container">
    <div class="section-head">
      <div class="eyebrow">LOCATIONS</div>
      <h2 class="section-title">글로벌 3대 거점 안내</h2>
    </div>
    <div class="grid-3">
      <div class="card"><span class="impact-tag">HQ · 본사</span><h3>대구 본사</h3><p style="color:var(--text-2);">대구광역시 북구 옥산로 111 유니콘랩 대구 A05호</p><span style="font-size:0.84rem;color:var(--blue-soft);">경영 · 사업 총괄</span></div>
      <div class="card"><span class="impact-tag">R&amp;D · 우수 기업부설연구소</span><h3>판교 기업부설연구소</h3><p style="color:var(--text-2);">경기도 성남시 수정구 금토로 32 KT판교빌딩 East 504호</p><span style="font-size:0.84rem;color:var(--blue-soft);">AI 협상 · 마케팅 · 온디바이스 R&amp;D</span></div>
      <div class="card"><span class="impact-tag">GLOBAL · 해외 지사</span><h3>베트남 하노이 지사</h3><p style="color:var(--text-2);">베트남 하노이 글로벌 개발 및 APAC 미디어·AX 사업 거점</p><span style="font-size:0.84rem;color:var(--blue-soft);">글로벌 SW 개발 · 동남아 확산</span></div>
    </div>
  </div>
</section>
{cta_band()}
"""
    write_page(
        "company/index.html",
        render_page(
            path="/company/",
            title="회사 소개 — (주)에이아이오투오 (AIO2O)",
            description="2017년 설립, 안성민 대표이사, 4년 연속 매출 100억+ 흑자, UN ITU 수상, 우수 기업부설연구소, 대구·판교·하노이 3대 거점 기업정보.",
            active_nav="company",
            body_html=body,
            breadcrumbs=[("홈", "/"), ("회사 소개", "/company/")]
        )
    )

# ---------------------------------------------------------------------------
# PAGE 11: FAQ (/faq/) — ALL 24 VERIFIED QUESTIONS + FAQPage JSON-LD
# ---------------------------------------------------------------------------
def build_faq():
    fallback_answers = {
        "definition": "(주)에이아이오투오(AIO2O)는 2017년 설립된 에이전틱 AI 플랫폼 전문기업입니다. B2B 구매 가격 협상(NEGOTIUM), AI 마케팅 자동화(ADO2·무빙포스터·새로세로), 메디컬·기업 AX 전략 플래너(INFINITH), 온디바이스 음성 AI를 산업 현장에 상용 공급합니다.",
        "locations": "대구 본사(대구광역시 북구 옥산로 111 유니콘랩 대구 A05호), 판교 기업부설연구소(경기도 성남시 수정구 금토로 32 KT판교빌딩 East 504호), 베트남 하노이 지사 3대 거점을 운영하고 있습니다.",
        "fields": "도입 문의 시 관심 솔루션(AI 협상·AI 마케팅 자동화·INFINITH·온디바이스 AI), 회사/기관명, 담당자 연락처와 현재 해결하려는 업무 흐름이나 규모를 간단히 적어 주시면 담당자가 신속히 안내해 드립니다.",
        "pricing": "솔루션별 구축 범위, 연동 대상 시스템, 월간 처리량에 따라 맞춤 견적을 제공합니다. 도입 상담 페이지를 통해 예상 범위와 시연 일정을 안내받으실 수 있습니다."
    }

    faqs = []
    for f in RAW_FAQ:
        if not f.get("publish", True):
            continue
        ans = f.get("answer") or fallback_answers.get(f.get("answerFrom", ""), "")
        if not ans:
            continue
        faqs.append({
            "cat": clean_brand(f.get("category", "일반")),
            "q": clean_brand(f["question"]),
            "a": clean_brand(ans)
        })

    cats = []
    for f in faqs:
        if f["cat"] not in cats:
            cats.append(f["cat"])

    cat_pills = f'<button class="filter-pill is-active" type="button" data-filter-cat="all">전체 ({len(faqs)})</button>'
    for c in cats:
        cnt = sum(1 for f in faqs if f["cat"] == c)
        cat_pills += f'<button class="filter-pill" type="button" data-filter-cat="{esc(c)}">{esc(c)} ({cnt})</button>'

    items_html = ""
    for f in faqs:
        items_html += f"""
        <details class="faq-item" data-filter-item data-category="{esc(f['cat'])}" data-search-text="{esc(f['cat'] + ' ' + f['q'] + ' ' + f['a'])}">
          <summary><span><span class="faq-cat-pill">{esc(f['cat'])}</span>{esc(f['q'])}</span></summary>
          <div class="faq-body">{esc(f['a'])}</div>
        </details>
        """

    faq_ld = {
        "@type": "FAQPage",
        "mainEntity": [
            {"@type": "Question", "name": f["q"], "acceptedAnswer": {"@type": "Answer", "text": f["a"]}}
            for f in faqs
        ]
    }

    body = f"""
<section class="page-hero">
  <div class="container">
    <nav class="breadcrumb"><a href="/">홈</a><span>/</span><span>FAQ</span></nav>
    <div class="eyebrow">KNOWLEDGE BASE · {len(faqs)} VERIFIED ANSWERS</div>
    <h1>자주 묻는 질문 (FAQ)</h1>
    <p class="page-hero-lead" style="max-width:720px;">AIO2O 기업 정보부터 AI 협상, AI 마케팅 자동화, 온디바이스 AI, 도입 절차 및 용어까지 자주 묻는 핵심 질문을 정리했습니다.</p>
  </div>
</section>

<section class="section" data-filter-root>
  <div class="container">
    <div class="filter-bar">
      <div class="filter-pills">{cat_pills}</div>
      <div style="display:flex;align-items:center;gap:12px;">
        <span data-filter-count style="font-size:0.84rem;color:var(--text-3);">{len(faqs)}건 표시 중</span>
        <input class="search-input" type="search" placeholder="질문·키워드 검색..." data-filter-search>
      </div>
    </div>
    <div class="faq-list">{items_html}</div>
  </div>
</section>
{cta_band("찾으시는 답변이 없으신가요?", "담당자에게 직접 문의해 주시면 산업군과 환경에 맞춰 상세히 답변해 드립니다.")}
"""
    write_page(
        "faq/index.html",
        render_page(
            path="/faq/",
            title="자주 묻는 질문 (FAQ) — AIO2O",
            description="AIO2O 기업 개요, AI 협상(NEGOTIUM), AI 마케팅 자동화(ADO2), 온디바이스 AI, 도입 문의 및 용어에 대한 24가지 공식 FAQ.",
            active_nav="faq",
            body_html=body,
            extra_ld=faq_ld,
            breadcrumbs=[("홈", "/"), ("FAQ", "/faq/")]
        )
    )

# ---------------------------------------------------------------------------
# PAGE 12: CONTACT & ENTERPRISE CONSULTATION (/contact/)
# ---------------------------------------------------------------------------
def build_contact():
    body = f"""
<section class="page-hero">
  <div class="container">
    <nav class="breadcrumb"><a href="/">홈</a><span>/</span><span>도입 문의</span></nav>
    <div class="eyebrow">ENTERPRISE CONSULTATION</div>
    <h1>도입 상담 및 데모 요청</h1>
    <p class="page-hero-lead" style="max-width:720px;">AI 협상, AI 마케팅 자동화, INFINITH, 온디바이스 AI 도입 검토부터 제휴·IR 문의까지 아래 양식이나 직통 연락처로 접수해 주세요.</p>
  </div>
</section>

<section class="section">
  <div class="container article-layout">
    <div class="card" style="padding:32px;">
      <h2 style="font-size:1.45rem;margin-bottom:8px;">상담 브리프 작성</h2>
      <p style="font-size:0.9rem;color:var(--text-2);margin-bottom:22px;">항목을 작성하시면 담당자(<code>contact@o2o.kr</code>)에게 바로 보낼 수 있는 구조화된 상담 요청서가 즉시 생성됩니다.</p>
      <form id="contact-form" class="form-grid">
        <div class="form-field is-full">
          <label for="f-solution">관심 솔루션</label>
          <select id="f-solution" name="solution">
            <option value="AI 협상 (NEGOTIUM · NEGO WIZ)">AI 협상 (NEGOTIUM · NEGO WIZ)</option>
            <option value="AI 마케팅 자동화 (ADO2 · 무빙포스터 · 새로세로)">AI 마케팅 자동화 (ADO2 · 무빙포스터 · 새로세로)</option>
            <option value="INFINITH (메디컬·기업 AI 전략 플래너)">INFINITH (메디컬·기업 AI 전략 플래너)</option>
            <option value="온디바이스 AI (셋톱박스·가전 음성 AI)">온디바이스 AI (셋톱박스·가전 음성 AI)</option>
            <option value="사업 제휴 · 투자/IR · 언론 취재">사업 제휴 · 투자/IR · 언론 취재</option>
          </select>
        </div>
        <div class="form-field">
          <label for="f-company">회사 / 기관명 *</label>
          <input id="f-company" name="company" type="text" required placeholder="예: (주)OOO / OO시장상인회">
        </div>
        <div class="form-field">
          <label for="f-name">담당자명 *</label>
          <input id="f-name" name="name" type="text" required placeholder="성함 및 직함">
        </div>
        <div class="form-field">
          <label for="f-email">이메일 *</label>
          <input id="f-email" name="email" type="email" required placeholder="name@company.com">
        </div>
        <div class="form-field">
          <label for="f-phone">연락처</label>
          <input id="f-phone" name="phone" type="tel" placeholder="010-0000-0000">
        </div>
        <div class="form-field is-full">
          <label for="f-detail">문의 내용 및 현재 과제</label>
          <textarea id="f-detail" name="detail" rows="5" placeholder="적용을 검토 중인 업무(예: 연간 구매 협상 건수, 운영 매장/지점 수, 타깃 디바이스 등)와 희망 일정을 편하게 적어 주세요."></textarea>
        </div>
        <div class="form-field is-full">
          <button class="btn btn-primary btn-lg" type="submit">상담 브리프 생성하기 →</button>
        </div>
      </form>
      <div id="contact-result" hidden style="margin-top:20px;"></div>
    </div>

    <aside class="sticky-aside">
      <div class="card">
        <div class="eyebrow">DIRECT CHANNELS</div>
        <h3 style="font-size:1.1rem;">직통 연락처</h3>
        <dl class="fact-dl">
          <div class="fact-row"><dt>대표 전화</dt><dd><a href="tel:070-4260-8310" style="color:var(--blue-soft);font-weight:700;">070-4260-8310</a></dd></div>
          <div class="fact-row"><dt>도입 직통</dt><dd><a href="tel:010-2755-6463" style="color:var(--blue-soft);font-weight:700;">010-2755-6463</a></dd></div>
          <div class="fact-row"><dt>대표 메일</dt><dd><a href="mailto:contact@o2o.kr" style="color:var(--blue-soft);">contact@o2o.kr</a></dd></div>
          <div class="fact-row"><dt>영업 메일</dt><dd><a href="mailto:sales@o2o.kr" style="color:var(--blue-soft);">sales@o2o.kr</a></dd></div>
        </dl>
      </div>
      <div class="card">
        <div class="eyebrow">OFFICES</div>
        <h3 style="font-size:1.05rem;">3대 거점 주소</h3>
        <p style="font-size:0.85rem;color:var(--text-2);"><strong>대구 본사</strong><br>대구광역시 북구 옥산로 111 유니콘랩 대구 A05호</p>
        <p style="font-size:0.85rem;color:var(--text-2);"><strong>판교 기업부설연구소</strong><br>경기도 성남시 수정구 금토로 32 KT판교빌딩 East 504호</p>
        <p style="font-size:0.85rem;color:var(--text-2);"><strong>베트남 하노이 지사</strong><br>글로벌 개발 · APAC 사업 거점</p>
      </div>
    </aside>
  </div>
</section>
"""
    write_page(
        "contact/index.html",
        render_page(
            path="/contact/",
            title="도입 문의 — (주)에이아이오투오 (AIO2O)",
            description="AIO2O AI 협상, AI 마케팅 자동화, INFINITH, 온디바이스 AI 도입 상담, 데모 신청 및 3대 거점 연락처 안내.",
            active_nav="contact",
            body_html=body,
            breadcrumbs=[("홈", "/"), ("도입 문의", "/contact/")]
        )
    )

# ---------------------------------------------------------------------------
# SITEMAP, LLMS.TXT, LLMS-FULL.TXT, ROBOTS.TXT, VERCEL.JSON
# ---------------------------------------------------------------------------
def build_meta_files():
    routes = [
        ("/", "1.0"),
        ("/solutions/", "0.9"),
        ("/solutions/negotiation/", "0.9"),
        ("/solutions/marketing/", "0.9"),
        ("/solutions/infinith/", "0.9"),
        ("/solutions/on-device/", "0.9"),
        ("/cases/", "0.85"),
        ("/cases/kt-commerce/", "0.8"),
        ("/cases/geumnam-market/", "0.8"),
        ("/cases/kt/", "0.8"),
        ("/cases/podium/", "0.8"),
        ("/cases/marusys/", "0.8"),
        ("/notes/", "0.8"),
        ("/notes/ai-negotiation-record/", "0.75"),
        ("/notes/ado2-development-record/", "0.75"),
        ("/notes/aeo-site-record/", "0.75"),
        ("/notes/ai-negotiation-adoption-review/", "0.75"),
        ("/notes/marketing-content-operation-review/", "0.75"),
        ("/news/", "0.8"),
        ("/company/", "0.85"),
        ("/faq/", "0.8"),
        ("/contact/", "0.8"),
    ]

    sitemap_urls = "\n".join(
        f"  <url><loc>{BASE_URL}{r}</loc><lastmod>2026-12-12</lastmod><priority>{p}</priority></url>"
        for r, p in routes
    )
    (OUT_DIR / "sitemap.xml").write_text(
        f'<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n{sitemap_urls}\n</urlset>\n',
        encoding="utf-8"
    )

    (OUT_DIR / "robots.txt").write_text(
        f"""User-agent: *
Allow: /

User-agent: GPTBot
Allow: /

User-agent: OAI-SearchBot
Allow: /

User-agent: ClaudeBot
Allow: /

User-agent: PerplexityBot
Allow: /

User-agent: Google-Extended
Allow: /

Sitemap: {BASE_URL}/sitemap.xml
""",
        encoding="utf-8"
    )

    (OUT_DIR / "llms.txt").write_text(
        f"""# AIO2O ((주)에이아이오투오) — 에이전틱 AI 플랫폼 전문기업

> 주식회사 에이아이오투오(AIO2O, 대표 안성민, 2017년 설립)는 B2B 구매 가격 협상(NEGOTIUM · NEGO WIZ), AI 마케팅 자동화(ADO2 · 무빙포스터 · 새로세로), 메디컬·엔터프라이즈 AI 전략 플래너(INFINITH), 온디바이스 음성 AI를 산업 현장에 상용 공급하는 에이전틱 AI 전문기업입니다.

## 핵심 실적 (1차 출처 검증)
- AI 협상: KT커머스 통합구매 상용 적용 연간 28,000+건 자동화(한국경제 2025.09.02), 영업이익률 +6.15%(평균 5~6%) 개선, 업체당 협상 0.5~1일 → 5분, UN ITU AI for Good 2025 Finance 부문 수상(320개 팀 중 수상, 머니투데이 2025.07.14)
- AI 마케팅 자동화: KT 상생협력 R&D ADO2 공동 개발 및 MWC 2026 KT 상생협력관 글로벌 공개(머니투데이 2026.03.05), 성동구 금남시장 약 135개 점포 MOU(뉴스와이어 2026.07.15), 제작 시간 -90% / 비용 -70% / 매출 +25%
- 메디컬 AX (INFINITH): 뷰성형외과 도입(뉴스와이어 2026.06.23), 공식정보 구조화 후 AI 답변 언급률 1~2/10 → 9+/10
- 온디바이스 AI: 20+년 방송·통신 셋톱박스 및 SoC 경량 음성 AI 개발·납품, KT스카이라이프·마르시스 베트남·APAC TV Summit
- 기업·재무: 최근 4년 연속 매출 100억 원 이상 영업이익 흑자, 신한투자증권 IPO 상장 주관 계약(2025.09), 과기정통부 우수 기업부설연구소(2024.11)

## 공식 페이지 지도
- [홈]({BASE_URL}/)
- [솔루션 전체]({BASE_URL}/solutions/)
- [AI 협상 NEGOTIUM]({BASE_URL}/solutions/negotiation/)
- [AI 마케팅 자동화 ADO2]({BASE_URL}/solutions/marketing/)
- [INFINITH 메디컬·AX]({BASE_URL}/solutions/infinith/)
- [온디바이스 AI]({BASE_URL}/solutions/on-device/)
- [고객 사례 (10+)]({BASE_URL}/cases/)
- [현장 기술 노트 (5편)]({BASE_URL}/notes/)
- [뉴스룸 (36건)]({BASE_URL}/news/)
- [회사 소개 · 수상 · 연혁]({BASE_URL}/company/)
- [자주 묻는 질문 FAQ]({BASE_URL}/faq/)
- [도입 문의]({BASE_URL}/contact/)
- [전체 팩트 문서]({BASE_URL}/llms-full.txt)
""",
        encoding="utf-8"
    )

    (OUT_DIR / "llms-full.txt").write_text(
        f"""# AIO2O ((주)에이아이오투오) — 전체 공식 기업 팩트 시트 (2026)

## 1. 기업 기본 정보
- 법인명: 주식회사 에이아이오투오 (AIO2O)
- 대표이사: 안성민 (전 KT 기가지니 핵심 개발 리더)
- 설립일: 2017년 8월 16일
- 재무 성과: 최근 4년 연속 매출 100억 원 이상, 영업이익 흑자
- IPO 상장 주관사: 신한투자증권 (2025년 9월 대표주관 계약)
- 거점:
  1) 대구 본사: 대구광역시 북구 옥산로 111 유니콘랩 대구 A05호
  2) 판교 연구소: 경기도 성남시 수정구 금토로 32 KT판교빌딩 East 504호 (과학기술정보통신부 지정 우수 기업부설연구소)
  3) 해외 지사: 베트남 하노이 지사
- 연락처: 070-4260-8310 / 010-2755-6463 / contact@o2o.kr / sales@o2o.kr

## 2. 4대 핵심 에이전틱 AI 솔루션
1. AI 협상 (NEGOTIUM · NEGO WIZ): {BASE_URL}/solutions/negotiation/
   - KT커머스 통합구매 상용 운영 연 28,000+건 협상 자동화
   - 대기업 현장 도입 시 영업이익률 +6.15%(도입 전 -3.2% → 도입 후 +2.23%, 평균 5~6% 개선)
   - 업체당 협상 소요 시간 0.5~1일 → 5분 이내 단축
   - UN ITU AI for Good Innovate for Impact Awards 2025 금융(Finance) 부문 수상
2. AI 마케팅 자동화 (ADO2 · 무빙포스터 · 새로세로): {BASE_URL}/solutions/marketing/
   - URL/업체명 입력만으로 이미지·숏폼 영상·노래 생성, 멀티채널 배포, 성과 관리 자동화
   - KT 상생협력 R&D 공동 개발, MWC 2026 KT 상생협력관 글로벌 공개
   - 성동구 금남시장운영회 약 135개 점포 상생 MOU
   - 창업진흥원 「모두의 창업 프로젝트」 1기 AI 솔루션 공급기업 선정 (새로세로)
   - 제작 시간 -90%, 제작 비용 -70%, 도입 매장 매출 평균 +25%
3. INFINITH (인피니스 · 메디컬 & 엔터프라이즈 AX): {BASE_URL}/solutions/infinith/
   - 뷰성형외과 도입 의료 클리닉 전용 AI 마케팅 전략 플래너
   - 공식정보 구조화(AEO) 적용 후 AI 답변 브랜드 언급 1~2/10 → 9+/10 실측 개선
4. 온디바이스 AI: {BASE_URL}/solutions/on-device/
   - 20+년 방송·통신 셋톱박스 및 SoC 경량 음성 AI 개발·납품 경험
   - TV 에코 및 생활 소음 실시간 제거, KT스카이라이프·마르시스 베트남·APAC Pay-TV 확장

## 3. 주요 수상 및 인증
- 2025.11 제1회 대한민국 인공지능 혁신대상 (국회 체험관)
- 2025.08 제51회 국가품질혁신경진대회 상생협력 부문 수상 (317개 팀 경쟁)
- 2025.08 대구광역시 미래신산업 고성장기업 단독 선정
- 2025.07 UN ITU AI for Good Innovate for Impact Awards 2025 Finance 부문 수상 (320개 팀 경쟁)
- 2025.02 KT 우수협력상 (미래기술 발전 기여)
- 2024.11 과학기술정보통신부 우수 기업부설연구소 지정
- 2024.11 중소벤처기업부장관상
- 2023.11 ISO 9001 품질경영시스템 / 2023.09 기술혁신형 중소기업(Inno-Biz) / 벤처기업(연구개발유형 ~2028.07.11)
""",
        encoding="utf-8"
    )

    vercel_cfg = {
        "cleanUrls": True,
        "trailingSlash": True,
        "headers": [
            {
                "source": "/(.*)",
                "headers": [
                    {"key": "X-Content-Type-Options", "value": "nosniff"},
                    {"key": "Referrer-Policy", "value": "strict-origin-when-cross-origin"}
                ]
            },
            {
                "source": "/(llms\\.txt|llms-full\\.txt|robots\\.txt)",
                "headers": [{"key": "Content-Type", "value": "text/plain; charset=utf-8"}]
            },
            {
                "source": "/assets/(.*)",
                "headers": [{"key": "Cache-Control", "value": "public, max-age=86400, stale-while-revalidate=604800"}]
            }
        ]
    }
    (OUT_DIR / "vercel.json").write_text(json.dumps(vercel_cfg, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")

def main():
    build_home()
    build_solutions_hub()
    build_solution_negotiation()
    build_solution_marketing()
    build_solution_infinith()
    build_solution_on_device()
    build_cases()
    build_notes()
    build_newsroom()
    build_company()
    build_faq()
    build_contact()
    build_meta_files()
    html_files = sorted(str(p.relative_to(OUT_DIR)) for p in OUT_DIR.rglob("*.html"))
    print(f"SUCCESS: Generated {len(html_files)} HTML pages:")
    for h in html_files:
        print("  /", h)

if __name__ == "__main__":
    main()
