
<%@page import="com.thomascook.in.astra.cmssecurity.seo.Seo"%>
<%@page import="com.thomascook.in.astra.cmssecurity.seo.SeoDao"%>
<%@page import="com.thomascook.in.astra.cmssecurity.seo.HolidaysSrpSeo"%>
<%@page import="com.thomascook.in.astra.cmssecurity.seo.FaqSection"%>
<%@ page import="java.util.List"%>


<%@page buffer="none" session="false" trimDirectiveWhitespaces="true" %><%--
--%><%@ taglib prefix="cms" uri="http://www.opencms.org/taglib/cms" %><%--
--%><%@ taglib prefix="fmt" uri="http://java.sun.com/jsp/jstl/fmt" %><%--
--%><%@ taglib prefix="fn" uri="http://java.sun.com/jsp/jstl/functions" %><%--
--%><%@ taglib prefix="c" uri="http://java.sun.com/jsp/jstl/core" %><%--
--%>
<fmt:setLocale value="${cms.locale}" />
<c:set var="uri" value="${cms.requestContext.uri}" />
<!DOCTYPE html>
<html lang="en">
    <head>
    <meta name="viewport" content="user-scalable=no, initial-scale=1, maximum-scale=1, minimum-scale=1, width=device-width, height=device-height" />
    <meta http-equiv="X-UA-Compatible" content="IE=edge,chrome=1" />
    <meta charset="utf-8" />
    <meta name="facebook-domain-verification" content="u5uydpn303fkqwpfqj5diof71jn0uo" />
    <script>
        //smartech('create', 'ADGMOT35CHFLVDHBJNIG50K969LAAK8GCQ4EF7R4ANGU1503IS60' );
        //smartech('register', 'a64327585b5d41b72a58ac79d18a7ee5');
        //smartech('identify', '');
    </script> 
    <script type="application/ld+json">
        { "@context" : "http://schema.org",
        "@type" : "Organization",
        "legalName" : "Thomas Cook (India) Limited",
        "url" : "https://www.thomascook.in/",
        "logo" : "https://www.thomascook.in/images/logo.jpg",  
        "contactPoint" : [{
        "@type" : "ContactPoint",
        "telephone" : "+91 1800-2099-100",
        "contactType" : "Customer Care"
        }],
        "sameAs" : [ "https://www.facebook.com/ThomasCookIndiaLimited", 
        "https://plus.google.com/+thomascookindia", 
        "https://www.youtube.com/user/ThomasCookIndiaLtd", 
        "https://in.pinterest.com/thomascookindia/", 
        "https://www.instagram.com/thomascookofficial/",
        "https://in.linkedin.com/company/thomas-cook-india-limited"  ]
        } 
    </script>
    <%String str = request.getAttribute("reqUrl").toString();%>
    <%String qurStr = request.getAttribute("reqQueryString").toString();%>
    <%Seo seo =SeoDao.seoMethod(str,qurStr); %>
	
	
    <title>
        <% if(seo.getUserSet().equals("userSet")){%>
        Buy Online - Holidays, Forex, Visa, Flights, Hotels - Thomas Cook ROHIT
        <%}else{%>
        <%=seo.getMetaTitle()%> 
        <%}%>
    </title>
    <link rel="canonical" href="https://www.thomascook.in" />
    <meta name="description" content="
          <% if(seo.getUserSet().equals("userSet")){%>
          Book International & Domestic holiday package online with Thomas Cook, India's best tour operator. Get customized travel packages at best deals. Book now.
          <%}else{%>
          <%=seo.getMetaDescription()%>
          <%}%>
          " />
          <meta name="keywords" content="
          <% if(seo.getUserSet().equals("userSet")){%>
          holidays, vacations, tour packages, tour and travels, holiday packages, tour operators, travel agency
          <%}else{%>
          <%=seo.getMetaKeywords()%>
          <%}%>
          " />
		                                   
<cms:enable-ade/>
	<cms:include file="../common/head.jsp"/>
	<cms:include file="../common/gtmHead.jsp"/>
   <cms:include file="../common/components/commonCSS.jsp" />
   <cms:include file="../common/components/commonJSNew.jsp" />

<link rel="stylesheet" href="/css/tcHome/homePage.css">

</head>
<body class="home-page finalHometcHolidays">
<cms:include file="../common/gtmBody.jsp"/>

<style>
/* Merry Christmas & Happy New Year floating services section.
   Desktop keeps the 1958 x 918 shape and scales with its width.
   All names use the "xn-" prefix so it never clashes with other banners. */

@font-face { font-family: "XN Script"; src: url("fonts/pinyon-script-latin-400-normal.woff2") format("woff2"); font-display: swap; }
@font-face { font-family: "XN Roman"; font-weight: 600; src: url("fonts/cinzel-latin-600-normal.woff2") format("woff2"); font-display: swap; }
@font-face { font-family: "XN Label"; src: url("fonts/marcellus-latin-400-normal.woff2") format("woff2"); font-display: swap; }

.xmas-float {
  position: relative;
  width: 100%;
  aspect-ratio: 1958 / 918;
  overflow: hidden;
  background: #0B1D4A;
  color: #fff;
  container-type: inline-size;
}
.xmas-float > * { --u: calc(100cqw / 1958); }

.xn-canvas { position: absolute; inset: 0; display: block; width: 100%; height: 100%; }
.xn-defs { position: absolute; width: 0; height: 0; }

/* ---------- Title ---------- */

.xn-center {
  position: absolute;
  top: 46%;
  left: 50%;
  z-index: 2;
  width: calc(900 * var(--u));
  text-align: center;
  transform: translate(-50%, -50%);
  pointer-events: none;
}
.xn-center h2,
.xn-center p { margin: 0; }

.xn-merry,
.xn-hny,
.xn-year {
  color: transparent;
  -webkit-background-clip: text;
  background-clip: text;
}
.xn-merry {
  padding: .1em .3em .12em;
  white-space: nowrap;
  font: 400 calc(134 * var(--u))/.95 "XN Script", "Snell Roundhand", "Brush Script MT", cursive;
  background-image: linear-gradient(176deg, #FFFBEA 10%, #FFE6A0 45%, #F7C548 72%, #FFF1BE 100%);
  filter: drop-shadow(0 calc(3 * var(--u)) calc(3 * var(--u)) rgba(3, 8, 32, .85)) drop-shadow(0 0 calc(26 * var(--u)) rgba(255, 205, 100, .5));
}
.xn-hny {
  display: inline-flex;
  align-items: center;
  gap: .7em;
  margin-top: calc(-8 * var(--u)) !important;
  padding: .1em 0;
  font: 600 calc(50 * var(--u))/1.1 "XN Roman", "Trajan Pro", Georgia, serif;
  letter-spacing: .34em;
  background-image: linear-gradient(180deg, #FFFFFF 20%, #DDEBFF 60%, #B9D3FF 100%);
  filter: drop-shadow(0 calc(2 * var(--u)) calc(3 * var(--u)) rgba(3, 8, 32, .9)) drop-shadow(0 0 calc(18 * var(--u)) rgba(150, 200, 255, .45));
}
/* Gold rules with a diamond either side of "Happy New Year" */
.xn-hny::before,
.xn-hny::after {
  content: "";
  width: calc(90 * var(--u));
  height: calc(10 * var(--u));
  background:
    linear-gradient(45deg, transparent 30%, #FFE08A 30% 70%, transparent 70%) 100% 50% / calc(10 * var(--u)) calc(10 * var(--u)) no-repeat,
    linear-gradient(90deg, rgba(255, 224, 138, 0), #FFE08A) 0 50% / calc(100% - 14 * var(--u)) max(1px, calc(2 * var(--u))) no-repeat;
}
.xn-hny::after { transform: scaleX(-1); margin-left: -.34em; }

.xn-year {
  margin-top: calc(2 * var(--u)) !important;
  padding: .02em 0 .04em .1em;
  font: 600 calc(168 * var(--u))/1 "XN Roman", "Trajan Pro", Georgia, serif;
  letter-spacing: .1em;
  background-image: linear-gradient(105deg, #E9B949 0%, #FFF6D2 12%, #F7C948 24%, #B8862A 38%, #FFE9A6 50%, #E9B949 62%, #FFF6D2 74%, #F7C948 86%, #B8862A 100%);
  background-size: 200% 100%;
  filter: drop-shadow(0 calc(4 * var(--u)) calc(4 * var(--u)) rgba(3, 8, 32, .85)) drop-shadow(0 0 calc(30 * var(--u)) rgba(255, 200, 90, .55));
  animation: xn-shine 6s linear infinite;
}

/* Four-point sparkles that wink around the title */
.xn-glint {
  position: absolute;
  width: calc(44 * var(--u));
  aspect-ratio: 1;
  background: radial-gradient(circle, #fff 0 12%, rgba(255, 236, 170, .9) 22%, rgba(255, 220, 130, 0) 62%);
  clip-path: polygon(50% 0, 57% 43%, 100% 50%, 57% 57%, 50% 100%, 43% 57%, 0 50%, 43% 43%);
  scale: 0;
  animation: xn-wink 4.200s ease-in-out infinite;
}
.xn-g1 { top: 6%; left: 9%; }
.xn-g2 { top: 30%; right: 4%; width: calc(32 * var(--u)); animation-delay: -1.100s; }
.xn-g3 { bottom: 8%; left: 23%; width: calc(36 * var(--u)); animation-delay: -2.300s; }
.xn-g4 { bottom: 26%; right: 21%; width: calc(28 * var(--u)); animation-delay: -3.200s; }

/* ---------- Ornaments ----------
   Service ornaments hang from the top on strings of fairy lights.
   --r is the length of each string. */
.xn-orn {
  --r: 100;
  position: absolute;
  top: 0;
  z-index: 3;
  width: calc(200 * var(--u));
  height: calc((var(--r) + 291) * var(--u));
  color: #8B1023;
  text-decoration: none;
}
.xn-green { color: #0B5134; }
.xn-a { --r: 96; left: 7%; }
.xn-b { --r: 70; right: 7%; }
.xn-c { --r: 400; left: 18%; }
.xn-d { --r: 372; right: 15.500%; }

.xn-sway {
  position: absolute;
  inset: 0;
  display: block;
  transform-origin: 50% 0;
  animation: xn-sway 6.200s ease-in-out infinite;
}
.xn-b .xn-sway { animation-delay: -1.700s; animation-duration: 7s; }
.xn-c .xn-sway { animation-delay: -3.200s; animation-duration: 8.400s; }
.xn-d .xn-sway { animation-delay: -5s; animation-duration: 7.800s; }

.xn-rope {
  position: absolute;
  top: 0;
  left: 50%;
  width: calc(20 * var(--u));
  height: calc((var(--r) + 8) * var(--u));
  margin-left: calc(-10 * var(--u));
  background: linear-gradient(#E2B95A, #E2B95A) 50% 0 / max(1px, calc(1.6 * var(--u))) 100% no-repeat;
}
.xn-rope::before,
.xn-rope::after {
  content: "";
  position: absolute;
  inset: 0;
  background: radial-gradient(circle closest-side, #FFF9DE 0 22%, rgba(255, 214, 110, .75) 34%, rgba(255, 190, 80, 0) 100%) 50% 0 / 100% calc(38 * var(--u)) repeat-y;
  animation: xn-twinkle 1.800s ease-in-out infinite;
}
/* Every other bulb is red or green, matching its ornament */
.xn-rope::after {
  background-image: radial-gradient(circle closest-side, #FFE3E3 0 22%, rgba(255, 70, 90, .8) 36%, rgba(255, 60, 80, 0) 100%);
  background-position: 50% calc(19 * var(--u));
  animation-delay: -.900s;
}
.xn-green .xn-rope::after {
  background-image: radial-gradient(circle closest-side, #E3FFF0 0 22%, rgba(70, 230, 140, .8) 36%, rgba(60, 220, 130, 0) 100%);
}

.xn-body {
  position: absolute;
  top: calc(var(--r) * var(--u));
  left: 0;
  width: 100%;
  aspect-ratio: 220 / 320;
  display: block;
  transform-origin: 50% 0;
  transition: scale .3s ease;
}
.xn-body::before {               /* ornament light */
  content: "";
  position: absolute;
  top: -12%;
  left: -50%;
  width: 200%;
  height: 120%;
  border-radius: 50%;
  background: radial-gradient(closest-side, rgba(255, 200, 110, .5), rgba(255, 170, 70, .16) 55%, rgba(255, 170, 70, 0));
  animation: xn-glow 3.400s ease-in-out infinite;
}
.xn-shape { position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible; filter: drop-shadow(0 calc(10 * var(--u)) calc(14 * var(--u)) rgba(2, 6, 26, .45)); }
.xn-icon {
  position: absolute;
  top: 30%;
  left: 50%;
  width: 30%;
  height: auto;
  aspect-ratio: 1;
  fill: currentColor;
  transform: translateX(-50%);
}
.xn-name {
  position: absolute;
  top: 53%;
  left: 0;
  right: 0;
  font: 400 calc(26 * var(--u))/1 "XN Label", Georgia, serif;
  letter-spacing: .02em;
  text-align: center;
}
.xn-orn:hover .xn-body,
.xn-orn:focus-visible .xn-body { scale: 1.07; animation: xn-jingle .9s ease-in-out; }
.xn-orn:hover .xn-body::before,
.xn-orn:focus-visible .xn-body::before { animation-duration: 1s; }
.xn-orn:focus-visible { outline: 2px solid #fff; outline-offset: 4px; }

@keyframes xn-sway {
  0%, 100% { rotate: -1.700deg; }
  50% { rotate: 1.700deg; }
}
@keyframes xn-twinkle {
  0%, 100% { opacity: 1; }
  50% { opacity: .15; }
}
@keyframes xn-glow {
  0%, 100% { opacity: .78; }
  40% { opacity: 1; }
  60% { opacity: .86; }
}
@keyframes xn-jingle {
  0%, 100% { rotate: 0deg; }
  20% { rotate: -6deg; }
  40% { rotate: 5deg; }
  60% { rotate: -3deg; }
  80% { rotate: 1.500deg; }
}
@keyframes xn-shine {
  from { background-position: 100% 0; }
  to { background-position: -100% 0; }
}
@keyframes xn-wink {
  0%, 62%, 100% { scale: 0; rotate: 0deg; opacity: 0; }
  74% { scale: 1; rotate: 45deg; opacity: 1; }
  86% { scale: .2; rotate: 90deg; opacity: .4; }
}

/* Phones and small tablets: ornaments hang at staggered heights above the title. */
@media (max-width: 760px) {
  .xmas-float { aspect-ratio: 39 / 68; }
  .xn-center { top: 56%; width: 100%; }
  .xn-merry { font-size: 13.500cqw; }
  .xn-hny { margin-top: 0 !important; font-size: 5.200cqw; }
  .xn-hny::before, .xn-hny::after { width: 7cqw; height: 1.600cqw; background-size: 1.600cqw 1.600cqw, calc(100% - 2.200cqw) 1px; }
  .xn-year { font-size: 17cqw; }
  .xn-glint { width: 6cqw; }
  .xn-orn { --u: calc(100cqw / 830); }
  .xn-a { --r: 30; left: 1%; }
  .xn-c { --r: 250; left: 26%; }
  .xn-d { --r: 30; left: auto; right: 26%; }
  .xn-b { --r: 250; right: 1%; }
}

@media (prefers-reduced-motion: reduce) {
  .xn-sway, .xn-rope::before, .xn-rope::after, .xn-body::before, .xn-year, .xn-glint { animation: none; }
  .xn-orn:hover .xn-body, .xn-orn:focus-visible .xn-body { animation: none; }
  .xn-glint { scale: .8; rotate: 45deg; opacity: .7; }
  .xn-body { transition: none; }
}
</style>





	<!------Header, App Download & Login start from here------->
 <cms:include file="../common/components/headerNew.jsp"/>
    <!------Header, App Download & Login Ends from here------->





 <!-- Christmas & New Year floating services section.
       Every class, id and keyframe uses the "xn-" prefix, so it can sit on the
       same page as the Diwali banner without clashing. -->
  <section class="xmas-float" id="xmas-float" aria-label="Merry Christmas and Happy New Year; Santa waves from a festive airplane and says Ho ho ho">
    <canvas class="xn-canvas" aria-hidden="true"></canvas>

    <!-- Shared ornament shapes -->
    <svg class="xn-defs" aria-hidden="true" focusable="false">
      <defs>
        <radialGradient id="xn-ruby" cx=".34" cy=".3" r=".78"><stop offset="0" stop-color="#FF8F8F"/><stop offset=".32" stop-color="#E3263B"/><stop offset=".78" stop-color="#9E0E22"/><stop offset="1" stop-color="#5A0613"/></radialGradient>
        <radialGradient id="xn-emerald" cx=".34" cy=".3" r=".78"><stop offset="0" stop-color="#86F2BE"/><stop offset=".32" stop-color="#18A46C"/><stop offset=".78" stop-color="#0A6340"/><stop offset="1" stop-color="#03321F"/></radialGradient>
        <radialGradient id="xn-ivory" cx=".5" cy=".4" r=".62"><stop offset="0" stop-color="#FFFFFB"/><stop offset=".68" stop-color="#FFF5DD"/><stop offset="1" stop-color="#F2D79A"/></radialGradient>
        <linearGradient id="xn-gilt" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFF3B8"/><stop offset=".5" stop-color="#E2A92C"/><stop offset="1" stop-color="#FFE9A0"/></linearGradient>
        <linearGradient id="xn-cap" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#B8801C"/><stop offset=".35" stop-color="#FFF0B0"/><stop offset=".7" stop-color="#E2A92C"/><stop offset="1" stop-color="#9A6A12"/></linearGradient>

        <!-- Trim shared by every ornament: gloss, beads, medallion, cap, holly and finial -->
        <g id="xn-trim">
          <ellipse cx="50" cy="96" rx="10" ry="26" transform="rotate(38 50 96)" fill="#fff" opacity=".42"/>
          <ellipse cx="176" cy="222" rx="6" ry="16" transform="rotate(38 176 222)" fill="#fff" opacity=".14"/>
          <circle cx="110" cy="150" r="93" fill="none" stroke="#FFE7A0" stroke-width="5" stroke-linecap="round" stroke-dasharray="0 14.61"/>
          <circle cx="110" cy="150" r="82" fill="url(#xn-ivory)" stroke="url(#xn-gilt)" stroke-width="4"/>
          <circle cx="110" cy="150" r="74" fill="none" stroke="#E2A92C" stroke-width="1.200" stroke-dasharray="2 4" opacity=".85"/>
          <path fill="url(#xn-gilt)" d="M98 252h24l-5 12h-14Z"/>
          <circle cx="110" cy="271" r="6" fill="url(#xn-gilt)"/>
          <circle cx="110" cy="9" r="7" fill="none" stroke="url(#xn-gilt)" stroke-width="3"/>
          <path fill="url(#xn-cap)" d="M90 15h40l5 39H85Z"/>
          <path fill="none" stroke="#8A5C0E" stroke-width="1.200" opacity=".55" d="M96 18v34M103 18v34M110 18v34M117 18v34M124 18v34"/>
          <rect x="84" y="49" width="52" height="7" rx="3.500" fill="url(#xn-gilt)"/>
          <path fill="#0F6B3A" stroke="#06381E" stroke-width="1" d="M84 50l-8-7-3 6-9-3 1 7-9 1 6 6-6 5 9 1-1 7 9-3 3 6 8-7Z"/>
          <path fill="#148A4A" stroke="#06381E" stroke-width="1" d="M136 50l8-7 3 6 9-3-1 7 9 1-6 6 6 5-9 1 1 7-9-3-3 6-8-7Z"/>
          <circle cx="104" cy="58" r="6" fill="#D7192F"/><circle cx="116" cy="58" r="6" fill="#B8122A"/><circle cx="110" cy="66" r="6" fill="#E3263B"/>
          <circle cx="102" cy="56" r="1.800" fill="#fff" opacity=".8"/><circle cx="114" cy="56" r="1.800" fill="#fff" opacity=".8"/><circle cx="108" cy="64" r="1.800" fill="#fff" opacity=".8"/>
        </g>
        <symbol id="xn-ruby-ball" viewBox="0 0 220 320">
          <circle cx="110" cy="150" r="104" fill="url(#xn-ruby)"/>
          <use href="#xn-trim"/>
        </symbol>
        <symbol id="xn-emerald-ball" viewBox="0 0 220 320">
          <circle cx="110" cy="150" r="104" fill="url(#xn-emerald)"/>
          <use href="#xn-trim"/>
        </symbol>
      </defs>
    </svg>

    <div class="xn-center">
      <h2 class="xn-merry">Merry Christmas</h2>
      <p class="xn-hny">Happy New Year</p>
      <!-- The year updates itself: from July onwards it shows next year. -->
      <p class="xn-year" data-xn-year>2027</p>
      <i class="xn-glint xn-g1" aria-hidden="true"></i>
      <i class="xn-glint xn-g2" aria-hidden="true"></i>
      <i class="xn-glint xn-g3" aria-hidden="true"></i>
      <i class="xn-glint xn-g4" aria-hidden="true"></i>
    </div>

    <!-- Replace each # with the page link. -->
    <a class="xn-orn xn-a" href="https://www.thomascook.in/holidays">
      <span class="xn-sway">
        <i class="xn-rope"></i>
        <span class="xn-body">
        <svg class="xn-shape" aria-hidden="true"><use href="#xn-ruby-ball"/></svg>
        <svg class="xn-icon" viewBox="0 0 48 48" aria-hidden="true"><circle cx="35" cy="11" r="6" fill="#E2A92C"/><path d="M4 44c8-6 32-6 40 0Z"/><path d="M19 41c1-9 3-16 7-23l2 1c-4 7-5 14-5 22Z"/><path d="M27 18c-5-6-12-6-17-2 6-1 11 0 16 3-6-1-11 2-13 7 4-4 9-6 14-6 3 3 4 7 4 11 2-5 2-9 0-12 5-1 9 1 12 4-1-5-6-8-12-7 3-2 7-2 10 0-4-4-10-3-14 2Z"/></svg>
        <span class="xn-name">Holidays</span>
        </span>
      </span>
    </a>
    <a class="xn-orn xn-b xn-green" href="#">
      <span class="xn-sway">
        <i class="xn-rope"></i>
        <span class="xn-body">
        <svg class="xn-shape" aria-hidden="true"><use href="#xn-emerald-ball"/></svg>
        <svg class="xn-icon" viewBox="0 0 48 48" aria-hidden="true"><path d="m44 5-1-1c-2-1-6 0-8 2l-8 8-20-5-3 3 16 9-9 9-7-1-2 2 8 5 5 8 2-2-1-7 9-9 9 16 3-3-5-20 8-8c2-2 3-5 4-6Z"/></svg>
        <span class="xn-name">Flights</span>
        </span>
      </span>
    </a>
    <a class="xn-orn xn-c xn-green" href="#">
      <span class="xn-sway">
        <i class="xn-rope"></i>
        <span class="xn-body">
        <svg class="xn-shape" aria-hidden="true"><use href="#xn-emerald-ball"/></svg>
        <svg class="xn-icon" viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="20"/><circle cx="24" cy="24" r="15.500" fill="none" stroke="#FFE7A0" stroke-width="1.500"/><path fill="none" stroke="#FFE7A0" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" d="M17 15h14M17 21h14M21 15c7 0 7 12 0 12h-4l11 8"/></svg>
        <span class="xn-name">Forex</span>
        </span>
      </span>
    </a>
    <a class="xn-orn xn-d" href="#">
      <span class="xn-sway">
        <i class="xn-rope"></i>
        <span class="xn-body">
        <svg class="xn-shape" aria-hidden="true"><use href="#xn-ruby-ball"/></svg>
        <svg class="xn-icon" viewBox="0 0 48 48" aria-hidden="true"><path d="M6 40V10h4v15h8a6 6 0 0 1 6-6h13a7 7 0 0 1 7 7v14h-4v-6H10v6Z"/><circle cx="16" cy="19" r="4.500"/></svg>
        <span class="xn-name">Hotels</span>
        </span>
      </span>
    </a>
  </section>


<div class="tcHolidaysTheamData" id="hero_section-wrapper">
	<c:set var="pageType" value="holidays" scope="request" />
	<div class="hero_section" data-page-type="${pageType}">
    <cms:include file="holidaysJSP/homeMainBanner.jsp"/>
	</div>
</div>
<div class="clearfix"></div>

<!------Main Top Banner Ends from here ------->



<!------Recents Searches Start from here------->
<div class="tcHolidaysTheamData">
    <cms:include file="holidaysJSP/holidaysLPRecentSearches.jsp"/>
</div>
<div class="clearfix"></div>
<!------Recents Searches Start from here------->


<!------Trending Section Start from here-------> 

<div class="clearfix"></div>

    <!------Trending Section------->
    <div class="trending_section rn__section__gapTop">
        <div class="container">
            <div class="row gx-0 justify-content-center">
                <div class="col-xxxl-9 col-xxl-12">
                    <div class="main_heading ">
                        <h4>Trending Destinations</h4>

                        <ul class="nav nav-pills" id="pills-tab" role="tablist">
                            <li class="nav-item" role="presentation">
                                <button class="nav-link active" id="pills-international-tab" data-bs-toggle="pill" data-bs-target="#pills-international" type="button" role="tab" aria-controls="pills-international" aria-selected="true">International</button>
                            </li>
                            <li class="nav-item" role="presentation">
                                <button class="nav-link" id="pills-india-tab" data-bs-toggle="pill" data-bs-target="#pills-india" type="button" role="tab" aria-controls="pills-india" aria-selected="false">India & Around</button>
                            </li>
                        </ul>
                    </div>

                    <div class="inner__gapTop ">
                        <div class="tab-content" id="pills-tabContent">
                            <div class="tab-pane fade show active" id="pills-international" role="tabpanel" aria-labelledby="pills-international-tab">
                                <div class="CMSTemplates tcHolidaysTheamData holidaysLPTrendingInternationalSection">
                                    <cms:container name="holidaysLPTrendingInternationalSection" type="full"  maxElements="1"/>
                                </div>
                                <div class="inner__gapTop ">
                                    <a href="/holidays/international-tour-packages" class="btn btn_primary m-auto">Explore Now  <img src="../images/tcHolidays/arrow-narrow-up-right.svg" alt=""></a>
                                </div>
                            </div>
                            <div class="tab-pane fade" id="pills-india" role="tabpanel" aria-labelledby="pills-india-tab">
                                <div class="CMSTemplates tcHolidaysTheamData holidaysLPTrendingIndiaSection">
                                    <cms:container name="holidaysLPTrendingIndiaSection" type="full"  maxElements="1"/>
                                </div>
                                <div class="inner__gapTop ">
                                    <a href="/holidays/india-tour-packages" class="btn btn_primary m-auto">Explore Now  <img src="../images/tcHolidays/arrow-narrow-up-right.svg" alt=""></a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>

<!------Trending Section Ends from here-------> 

<!------TCFOREXSECTION  start from here ------->
<div class="forex_services rn__section__gapTop">
        <div class="container">
            <div class="row gx-0 justify-content-center">
                <div class="col-xxxl-9 col-xxl-12">
                    <div class="main_heading ">
                        <h4>Forex Services</h4>
                    </div>
          <cms:container name="tcHomeForexSection" type="full"  maxElements="1"/>
          <cms:include file="holidaysJSP/homeForexSection.jsp"/>

                </div>
            </div>
        </div>
    </div>
<!------	<div id="tcHomeForexSection" class="tcHolidaysTheamData tcHomeForexSection">
		
    </div>------->
<div class="clearfix"></div>

<!------TCFOREXSECTION Ends from here------->



<!------Offers For You Start from here------->
<div class="tcHolidaysTheamData holidaysLPOffersForYou">
    <cms:include file="holidaysJSP/homeOffersForYou.jsp"/>
</div>
<!------Offers For You Ends from here------->




<!------Tourism Board Partners Start from here coming from Folder Gallery----->
   <div class="container">
            <div class="row gx-0 justify-content-center">
                <div class="col-xxxl-9 col-xxl-12">
                    <div class="main_heading holidaysLPTourismBoardPartners">
                        <h4>Tourism Board Recommends</h4>
                    </div>
                 </div>
               </div>
   </div>
	<div id="holidaysLPTourismBoardPartners" class="CMSTemplates tcHolidaysTheamData holidaysLPTourismBoardPartners d-none d-md-block">
        <cms:container name="holidaysLPTourismBoardPartners" type="full"  maxElements="1"/>
    </div>
	<div id="holidaysLPTourismBoardPartnersMsite" class="CMSTemplates tcHolidaysTheamData holidaysLPTourismBoardPartners d-md-none">
        <cms:container name="holidaysLPTourismBoardPartners-Msite" type="full"  maxElements="1"/>
    </div>
<div class="clearfix"></div>
<!------Tourism Board Partners Ends from here----->



<!------Thomas Cook Specials Start from here------->

<div class="tcHolidaysTheamDataContainer">
 <div class="tc_specials rn__section__gapTop">
        <div class="container">
            <div class="row gx-0 justify-content-center">
                <div class="col-xxxl-9 col-xxl-12">
                    <div class="main_heading">
                        <h4>Thomas Cook Specials</h4>
                    </div>
                    <div class="inner__gapTop">
                        <div class="top_section">
                            <div class="festival_blck d-none d-md-block holidaysLPThomasCookSpecialsCharDham">                                
                                    <cms:container name="holidaysLPThomasCookSpecialsCharDham" type="full"  maxElements="1"/>                                
                            </div>
                             <div class="wildlife_slideData holidaysLPThomasCookSpecialsSlider d-none d-md-block">
                                    <cms:container name="holidaysLPThomasCookSpecialsSlider" type="full"  maxElements="1"/> 
                            </div>  
                        </div>  
                        <div class="bottom_section ">
                            <div class="video_container holidaysLPThomasCookSpecialsVideo" id="videoContainer">
                                  <cms:container name="holidaysLPThomasCookSpecialsVideo" type="full"  maxElements="1"/> 
                            </div>
                            <div class="card_box holidaysLPThomasCookSpecialsPathFinders">
                                <cms:container name="holidaysLPThomasCookSpecialsPathFinders" type="full"  maxElements="1"/> 
                            </div>
                            <div class="card_box holidaysLPThomasCookSpecialsScenicJapan">
                                <cms:container name="holidaysLPThomasCookSpecialsScenicJapan " type="full"  maxElements="1"/> 
                            </div>
                        </div>
						 <div class="d-none d-md-block"> 
						 <div class="section_tcEnd ">
						
						        <div>  <cms:container name="holidaysLPThomasCookSpecialsHoneymoon " type="full"  maxElements="1"/> </div>  
								  <div>  <cms:container name="holidaysLPThomasCookSpecialsBeachEscapes " type="full"  maxElements="1"/> </div> 
								    <div>  <cms:container name="holidaysLPThomasCookSpecialsLongWeekendGetaways " type="full"  maxElements="1"/> </div> 
									</div>
						 </div>
						 <div id="holidaysLPThomasCookSpecialsHoneymoon-Msite" class="CMSTemplates tcHolidaysTheamData  d-md-none">
                       <cms:container name="holidaysLPThomasCookSpecialsHoneymoon-Msite" type="full"  maxElements="1"/>
					
                      </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</div>

<div class="clearfix"></div>
	<div class="tcHolidaysTheamData">
        <cms:container name="holidaysLPThomasCookSpecials" type="full"  maxElements="1"/>
    </div>
<div class="clearfix"></div>
<!------Thomas Cook Specials Ends from here------->

<!-------Top Flight Routes-------->
<div class="clearfix"></div>
	<div class="tcHolidaysTheamData">
        <cms:container name="tcHomeTopFlightRoutes" type="full"  maxElements="1"/>
    </div>
<div class="clearfix"></div>
<!-------Top Flight Routes ends-------->

<!-------Trending Cities------->
<div class="clearfix"></div>
	<div class="trending_cities rn__section__gapTop">
	<div class="container">
	<div class="main_heading">
                        <h4>Explore Hotel Stays</h4>
                    </div>
		<div class="grid_container inner__gapTop">
        <cms:container name="tchomeTrendingCities" type="full"  maxElements="1"/>
		</div>
		</div>
    </div>
<div class="clearfix"></div>
<!-------Trending Cities ends------->




<!-------Travel Legacy------->
<div class="clearfix"></div>
	<div class="tcHolidaysTheamData hide">
        <cms:container name="tchometravel_legacy" type="full"  maxElements="1"/>
    </div>
<div class="clearfix"></div>
<!-------Travel Legacy ends------->


<!------Why Thomas Cook ??? start from here ------->

	<div id="holidaysLPWhyThomasCook" class="CMSTemplates tcHolidaysTheamData holidaysLPWhyThomasCook">
        <cms:container name="holidaysLPWhyThomasCook" type="full"  maxElements="1"/>
    </div>
<div class="clearfix"></div>

<!------Why Thomas Cook ??? Ends from here------->




<!------Download TC App Start from here------->

	<div id="holidaysLPDownloadTCApp" class="CMSTemplates tcHolidaysTheamData holidaysLPDownloadTCApp">
        <cms:container name="holidaysLPDownloadTCApp" type="full"  maxElements="1"/>
    </div>
<div class="clearfix"></div>

<!------Download TC App Ends from here------->



<!------Our Travel Blogs Start from here------->

<!------<div class="blog-section container">
  <div id="blog-carousel" class="owl-carousel owl-theme"></div>
</div>------->
<div class="tcHolidaysTheamData travelBlogs">
    <cms:include file="holidaysJSP/holidaysLPOurTravelBlogs.jsp"/>
</div>
<div class="clearfix"></div>
	<div id="holidaysLPOurTravelBlogs" class="CMSTemplates tcHolidaysTheamData holidaysLPOurTravelBlogs">
        <cms:container name="holidaysLPOurTravelBlogs" type="full"  maxElements="1"/>
    </div>
<div class="clearfix"></div>

<!------Our Travel Blogs Ends from here------->


<!------Why Customers Love Thomas Cook start from here------->

	<div id="holidaysLPWhyCustomersLoveThomasCook" class="CMSTemplates tcHolidaysTheamData holidaysLPWhyCustomersLoveThomasCook">
        <cms:container name="holidaysLPWhyCustomersLoveThomasCook" type="full"  maxElements="1"/>
    </div>
<div class="clearfix"></div>

<!------Why Customers Love Thomas Cook Ends from here------->




<!------Explore Holidays By Theme start from here------->
	<div class="holiday_theme rn__section__gapTop pb-0" id="holidaysLPExploreHolidaysByTheme">
	<div class=" tcHolidaysTheamData holidaysLPExploreHolidaysByTheme">
        <cms:container name="holidaysLPExploreHolidaysByTheme" type="full"  maxElements="1"/>
    </div>
	</div>
    <div class="clearfix"></div>

<!------Explore Holidays By Theme Ends from here------->


<!------Your Daily Dose of Wanderlust Start from here------->
<div class="clearfix"></div>
	<div id="holidaysLPYourDailyDoseofWanderlust" class="CMSTemplates tcHolidaysTheamData holidaysLPYourDailyDoseofWanderlust">
        <cms:container name="holidaysLPYourDailyDoseofWanderlust" type="full"  maxElements="1"/>
    </div>
<div class="clearfix"></div>
<!------Your Daily Dose of Wanderlust Ends from here------->











<!------Frequently Asked Questions start from here------->


<!------Frequently Asked Questions-------> 

<%
    // Declare faqList only once at the top or before this section
    List<FaqSection> faqList = seo.getFaqs(); 
%>

<!-- ===== Frequently Asked Questions Section ===== -->
<div class="faq_section rn__section__gapTop">
    <div class="container">
        <div class="row gx-0 justify-content-center">
            <div class="col-xxxl-8 col-xxl-10">
                <div class="main_heading">
                    <h4>Frequently Asked Questions</h4>
                </div>

                <div class="inner__gapTop">
                    <div class="accordion" id="faqAccordian">
                        <%
                            if (faqList != null && !faqList.isEmpty()) {
                                int index = 1;
                                for (FaqSection faq : faqList) {
                                    String collapseId = "collapse" + index;
                                    String headingId = "heading" + index;
                                    boolean isFirst = index == 1;
                        %>
                        <div class="accordion-item <%= isFirst ? "active" : "" %>">
                            <h2 class="accordion-header" id="<%= headingId %>">
                                <button class="accordion-button <%= isFirst ? "" : "collapsed" %>" type="button"
                                        data-bs-toggle="collapse" data-bs-target="#<%= collapseId %>"
                                        aria-expanded="<%= isFirst %>" aria-controls="<%= collapseId %>">
                                    <%= faq.getQuestion() %>
                                </button>
                            </h2>
                            <div id="<%= collapseId %>" class="accordion-collapse collapse <%= isFirst ? "show" : "" %>"
                                 aria-labelledby="<%= headingId %>" data-bs-parent="#faqAccordian">
                                <div class="accordion-body">
                                    <p><%= faq.getAnswer() %></p>
                                </div>
                            </div>
                        </div>
                        <%
                                    index++;
                                }
                            } else {
                        %>
                        <p>No FAQs available.</p>
                        <%
                            }
                        %>
                    </div>
                    <div class="loadmore_faq text-center mt-4">
                        <a href="javascript:void(0)" 
                            onclick="fnLoadMoreFAQs('#faqAccordian')" 
                            class="btn btn_primary mx-auto">
                          show More
                        </a>
                        </div>
                </div>
            </div>
        </div>
    </div>
</div>




<div class="clearfix"></div>
<!------Frequently Asked Questions Ends from here------->

<!------SEO Interling Start from here------->
<div class="tcHolidaysTheamData vertical_tabs_section">	      
	<div class="container agency_content">
    <!-- this is for SEO Read More Text Start from Here -->
    <div class="more_all_big read-more-container collapsed">                        
     <% if(("userSet").equals(seo.getUserSet())){%>
        <%=seo.getContentSnippet()%> 
        <%}else{%>
        <%=seo.getContentSnippet()%>
        <%}%>
        </div>
    <span class="read-more"> <a href="#" class="more-link">read more</a></span>
	<!-- this is for SEO Read More Text End Here -->
	<!-- this is for SEO Tagging  Start from Here -->
	<div class="taggingSEOData">						
         <% if ("userSet".equals(seo.getUserSet())) { %>
			<h2> </h2>
			<% } else { %>
		<%= seo.getH2Tag() != null 
        ? seo.getH2Tag().replace("&gt;", ">").replace("&lt;", "<") 
        : "" %>

		<% } %>

</div>
<!-- this is for SEO Tagging  Ends from Here -->
</div>
</div>
<!------SEO Interling END from here------->

<!------Tours and Travel Agency – Thomas Cook India Start from here------->
<!-- <div class="tcHolidaysTheamData vertical_tabs_section">	      
	<div class="container">
						
         <% if ("userSet".equals(seo.getUserSet())) { %>
    <h2><%= seo.getDestinationFromUrl().replace("-", " ").replace("tours", "") %> Holiday Packages </h2>
<% } else { %>
    <%= seo.getH2Tag() != null 
        ? seo.getH2Tag().replace("&gt;", ">").replace("&lt;", "<") 
        : "" %>

<% } %>



	</div>
</div> -->
<div class="clearfix"></div>
	<div id="holidaysLPToursAndTravelAgencyThomasCookIndia" class="CMSTemplates tcHolidaysTheamData holidaysLPToursAndTravelAgencyThomasCookIndia">
        <div class="container">
		<cms:container name="holidaysLPToursAndTravelAgencyThomasCookIndia" type="full"  maxElements="1"/>
		</div>
    </div>
<div class="clearfix"></div>
<!------Tours and Travel Agency – Thomas Cook India Ends from here------->

<!------Newsletter Section Start from here------->
    <div class="newsletter_section">
        <div class="container">
            <div class="row justify-content-center">
                <div class="col-xxxl-11">
                    <div class="newsletter_card">
                        <h3>Stay in the Loop!</h3>
                        <p>Be the first to know about exclusive travel deals, exciting destinations, and special
                            offers!
                        </p>
                        <div class="input_form">
                            <input id="newsLetterEmail" type="text" class="form-control" placeholder="Enter your email" @input="resetsubscribeEmail">
                            <span><button class="btn" @click="subscribeEmail" >Subscribe</button></span>
                        </div>
						<p class="response_msg" style="display: none;"></p>
                    </div>
                </div>
            </div>
        </div>
    </div>
<!------Newsletter Section Ends from here------->

<!------Footer Section Start from here------->
	<div id="footer" class="tcHolidaysTheamData">
        <cms:container name="tcHolidaysFootercontainer" type="full"  maxElements="1"/>
    </div>
<div class="clearfix"></div>
<!------Footer Section Ends from here------->



<!------Vendors Script CTA Section Start from here------->
<div class="tcHolidaysTheamData ctaFormVendors">
    <cms:include file="holidaysJSP/vendorScript.jsp"/>
</div>
<!------Vendors Script CTA Section Ends from here------->



</body>

<script>
document.addEventListener("DOMContentLoaded", function () {

    const visibleCount = 5;

    function initFAQs() {

        const faqItems = document.querySelectorAll("#faqAccordian .accordion-item");
        const btnWrapper = document.querySelector(".loadmore_faq");
        if (!btnWrapper) return;
        const btn = btnWrapper.querySelector("a");

        if (!faqItems.length) return;

        if (faqItems.length <= visibleCount) {
            btnWrapper.style.display = "none";
            return;
        }

        faqItems.forEach((item, i) => {
            if (i >= visibleCount) {
                item.classList.add("hide-faq");
            }
        });

        btnWrapper.style.display = "block";
        btn.textContent = "Show More";
    }

    // Run after small delay (VERY IMPORTANT for dynamic JSP)
    setTimeout(initFAQs, 300);

    // Your function must remain global
    window.fnLoadMoreFAQs = function (accordionId) {

        const faqItems = document.querySelectorAll(accordionId + " .accordion-item");
        const btn = document.querySelector(".loadmore_faq a");

        const hiddenItems = document.querySelectorAll(
            accordionId + " .accordion-item.hide-faq"
        );

        if (hiddenItems.length > 0) {
            // SHOW ALL
            hiddenItems.forEach(item => item.classList.remove("hide-faq"));
            btn.textContent = "Less";
        } 
        else {
            // SHOW ONLY 5 AGAIN
            faqItems.forEach((item, i) => {
                if (i >= visibleCount) {
                    item.classList.add("hide-faq");
                }
            });
            btn.textContent = "Show More";

            document.getElementById("faqAccordian")
                .scrollIntoView({ behavior: "smooth" });
        }
    };

    /* Read-more / Read-less for SEO content (JS-only inline styles) */
    (function initReadMore(){
        const container = document.querySelector('.more_all_big.read-more-container');
        const link = document.querySelector('.more-link');
        if (!container || !link) return;

        // desired collapsed height (px)
        const COLLAPSED_HEIGHT = 59;

        function applyCollapsed(collapsed){
            if (collapsed) {
                container.style.maxHeight = COLLAPSED_HEIGHT + 'px';
                container.style.overflow = 'hidden';
                link.textContent = 'read more';
            } else {
                container.style.maxHeight = '';
                container.style.overflow = '';
                link.textContent = 'Read less';
            }
        }

        function updateVisibility(){
            // If content fits within the collapsed area hide the link
            if (container.scrollHeight <= COLLAPSED_HEIGHT + 8) {
                link.parentElement.style.display = 'none';
                // clear any inline styles
                container.style.maxHeight = '';
                container.style.overflow = '';
                return;
            }
            link.parentElement.style.display = '';
            // Start collapsed by default
            applyCollapsed(true);
        }

        link.addEventListener('click', function(e){
            e.preventDefault();
            const isCollapsed = container.style.maxHeight && container.style.maxHeight !== '';
            if (isCollapsed) {
                // expand
                applyCollapsed(false);
            } else {
                // collapse
                applyCollapsed(true);
                // scroll back to the container for better UX
                const top = container.getBoundingClientRect().top + window.pageYOffset - 80;
                window.scrollTo({ top: top, behavior: 'smooth' });
            }
        });

        // Run after a short delay to allow server content to render
        setTimeout(updateVisibility, 350);
        // Also run on window resize
        window.addEventListener('resize', function(){ setTimeout(updateVisibility, 120); });

    })();

});
</script>

<script>
    /* Merry Christmas & Happy New Year floating services: background animation.
   No libraries needed. Add this script after the section and it starts by itself.
   The service ornaments sway with CSS. This file draws the night sky, aurora,
   moon, shooting stars, light rays, New Year fireworks, the plane, the snowy
   village, the Christmas tree, the advent wreath with candles, gifts, a snowman
   and three layers of falling snow.
   It pauses off-screen and in hidden tabs, and shows a still picture for
   reduced motion or data saver. */
(function () {
  'use strict';

  var W = 1958, H = 918, TAU = Math.PI * 2;
  var COLORS = ['#FFD45C', '#FF3B4E', '#3EE08A', '#7FD4FF', '#FFF7E6', '#C9A2FF', '#FF9ED1'];
  var GOLD = 0, RED = 1, ICE = 3, WHITE = 4;

  function rand(a, b) { return a + Math.random() * (b - a); }
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function sheet(w, h) {
    var c = document.createElement('canvas');
    c.width = Math.max(1, Math.ceil(w));
    c.height = Math.max(1, Math.ceil(h));
    return c;
  }
  function seeded(s) {
    return function () {
      s = (s + 0x6D2B79F5) | 0;
      var t = Math.imul(s ^ (s >>> 15), 1 | s);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function rrect(x, a, b, w, h, r) {
    x.beginPath();
    x.moveTo(a + r, b);
    x.arcTo(a + w, b, a + w, b + h, r);
    x.arcTo(a + w, b + h, a, b + h, r);
    x.arcTo(a, b + h, a, b, r);
    x.arcTo(a, b, a + w, b, r);
    x.closePath();
  }
  function starPath(x, r, ir, pts) {
    x.beginPath();
    for (var i = 0; i < pts * 2; i++) {
      var rr = i % 2 ? ir : r, a = i / (pts * 2) * TAU - Math.PI / 2;
      x.lineTo(Math.cos(a) * rr, Math.sin(a) * rr);
    }
    x.closePath();
  }
  function radialSprite(size, stops) {
    var c = sheet(size, size), x = c.getContext('2d'), h = size / 2, g = x.createRadialGradient(h, h, 0, h, h, h);
    stops.forEach(function (s) { g.addColorStop(s[0], s[1]); });
    x.fillStyle = g;
    x.fillRect(0, 0, size, size);
    return c;
  }
  function glowSprite(color) {
    return radialSprite(64, [[0, '#fff'], [0.14, color], [0.42, color + '55'], [1, color + '00']]);
  }

  var GLOWS = COLORS.map(glowSprite);
  var WARM = radialSprite(128, [[0, 'rgba(255,200,100,.85)'], [0.3, 'rgba(255,160,60,.32)'], [1, 'rgba(255,170,70,0)']]);
  var COOL = radialSprite(128, [[0, 'rgba(225,238,255,.75)'], [0.3, 'rgba(160,200,255,.22)'], [1, 'rgba(140,180,255,0)']]);
  var DOT = radialSprite(32, [[0, 'rgba(255,255,255,1)'], [0.35, 'rgba(240,248,255,.85)'], [1, 'rgba(220,235,255,0)']]);

  /* ---------- Sprites ---------- */

  function flakeSprite() {
    var c = sheet(64, 64), x = c.getContext('2d');
    x.translate(32, 32);
    x.strokeStyle = '#F6FBFF';
    x.lineCap = 'round';
    x.lineWidth = 2.6;
    x.shadowColor = 'rgba(190,225,255,.95)';
    x.shadowBlur = 5;
    x.beginPath();
    for (var k = 0; k < 6; k++) {
      x.save();
      x.rotate(k / 6 * TAU);
      x.moveTo(0, 0); x.lineTo(0, -24);
      x.moveTo(0, -11); x.lineTo(-7, -18);
      x.moveTo(0, -11); x.lineTo(7, -18);
      x.moveTo(0, -18); x.lineTo(-4, -23);
      x.moveTo(0, -18); x.lineTo(4, -23);
      x.restore();
    }
    x.stroke();
    return c;
  }

  function glintSprite() {
    var c = sheet(64, 64), x = c.getContext('2d'), g;
    x.translate(32, 32);
    g = x.createRadialGradient(0, 0, 0, 0, 0, 32);
    g.addColorStop(0, 'rgba(255,255,255,1)');
    g.addColorStop(0.15, 'rgba(255,244,214,.6)');
    g.addColorStop(1, 'rgba(255,230,170,0)');
    x.fillStyle = g;
    x.fillRect(-32, -32, 64, 64);
    x.fillStyle = '#fff';
    x.beginPath();
    x.moveTo(0, -32); x.lineTo(2.4, 0); x.lineTo(0, 32); x.lineTo(-2.4, 0); x.closePath();
    x.moveTo(-32, 0); x.lineTo(0, 2.4); x.lineTo(32, 0); x.lineTo(0, -2.4); x.closePath();
    x.fill();
    return c;
  }

  function raysSprite() {
    var c = sheet(512, 512), x = c.getContext('2d'), g;
    x.translate(256, 256);
    g = x.createRadialGradient(0, 0, 0, 0, 0, 256);
    g.addColorStop(0, 'rgba(255,236,170,.9)');
    g.addColorStop(0.35, 'rgba(255,214,120,.35)');
    g.addColorStop(1, 'rgba(255,200,100,0)');
    x.fillStyle = g;
    for (var k = 0; k < 24; k++) {
      var w = k % 2 ? 0.035 : 0.065;
      x.beginPath();
      x.moveTo(0, 0);
      x.arc(0, 0, 256, k / 24 * TAU - w, k / 24 * TAU + w);
      x.closePath();
      x.fill();
    }
    return c;
  }

  function starSprite() {
    var c = sheet(128, 128), x = c.getContext('2d'), g;
    x.translate(64, 64);
    g = x.createLinearGradient(-50, -50, 50, 50);
    g.addColorStop(0, '#FFF6C8');
    g.addColorStop(0.5, '#F2B53A');
    g.addColorStop(1, '#FFE08A');
    x.shadowColor = 'rgba(255,210,110,.9)';
    x.shadowBlur = 10;
    starPath(x, 54, 22, 5);
    x.fillStyle = g;
    x.fill();
    x.shadowBlur = 0;
    x.lineWidth = 3;
    x.strokeStyle = '#FFF6CF';
    x.stroke();
    starPath(x, 28, 11, 5);
    x.fillStyle = 'rgba(255,255,255,.45)';
    x.fill();
    return c;
  }

  // A soft curtain of northern light, built once from thin vertical strokes.
  function auroraSprite(seed, low, high) {
    var w = 1200, h = 360, c = sheet(w, h), x = c.getContext('2d'), r = seeded(seed);
    var p1 = r() * TAU, p2 = r() * TAU, p3 = r() * TAU;
    for (var i = 0; i < w; i += 2) {
      var u = i / w, edge = Math.sin(u * Math.PI);
      var base = h * 0.74 + Math.sin(u * 7 + p1) * 34 + Math.sin(u * 19 + p2) * 12;
      var tall = 120 + Math.sin(u * 11 + p3) * 60 + Math.sin(u * 29 + p1) * 20;
      var a = edge * (0.4 + 0.6 * Math.pow(Math.sin(u * 13 + p2) * 0.5 + 0.5, 2));
      var g = x.createLinearGradient(0, base, 0, base - tall);
      g.addColorStop(0, 'rgba(' + low + ',0)');
      g.addColorStop(0.08, 'rgba(' + low + ',' + (0.55 * a).toFixed(3) + ')');
      g.addColorStop(0.45, 'rgba(' + low + ',' + (0.2 * a).toFixed(3) + ')');
      g.addColorStop(1, 'rgba(' + high + ',0)');
      x.fillStyle = g;
      x.fillRect(i, base - tall, 2, tall + 6);
    }
    return c;
  }

  function flame(c, x, y, h, sway) {
    var w = h * 0.36;
    c.fillStyle = '#FF9A1F';
    c.beginPath();
    c.moveTo(x, y);
    c.bezierCurveTo(x - w * 1.25, y - h * 0.28, x - w * 0.3 + sway, y - h * 0.7, x + sway * 1.5, y - h);
    c.bezierCurveTo(x + w * 0.3 + sway, y - h * 0.7, x + w * 1.25, y - h * 0.28, x, y);
    c.fill();
    c.fillStyle = '#FFF0B0';
    c.beginPath();
    c.moveTo(x, y);
    c.bezierCurveTo(x - w * 0.6, y - h * 0.18, x - w * 0.12, y - h * 0.44, x + sway, y - h * 0.62);
    c.bezierCurveTo(x + w * 0.12, y - h * 0.44, x + w * 0.6, y - h * 0.18, x, y);
    c.fill();
  }

  function planeSprite() {
    var k = 4, c = sheet(150 * k, 56 * k), x = c.getContext('2d');
    x.scale(k, k);
    function shape(pts, fill) {
      x.fillStyle = fill;
      x.beginPath();
      pts.forEach(function (p, i) { if (i) x.lineTo(p[0], p[1]); else x.moveTo(p[0], p[1]); });
      x.closePath();
      x.fill();
    }
    shape([[44, 18], [26, 3], [12, 3], [20, 25]], '#C8102E');            // far tail fin
    shape([[28, 6], [12, 3], [15, 11], [36, 13]], '#FFD45C');            // gold fin stripe
    shape([[62, 28], [40, 14], [36, 14], [48, 29]], '#B9C7DE');          // far wing
    var body = x.createLinearGradient(0, 16, 0, 38);
    body.addColorStop(0, '#FFFFFF');
    body.addColorStop(0.55, '#EEF3FF');
    body.addColorStop(1, '#FFC98A');                                     // festive light on the belly
    x.fillStyle = body;
    x.beginPath();
    x.moveTo(12, 23);
    x.bezierCurveTo(30, 18, 95, 16, 122, 18);
    x.bezierCurveTo(136, 20, 146, 25, 148, 29);
    x.bezierCurveTo(146, 34, 134, 37, 118, 37);
    x.lineTo(60, 37);
    x.bezierCurveTo(40, 36, 22, 30, 12, 23);
    x.fill();
    x.fillStyle = '#C8102E';
    x.beginPath();
    x.moveTo(30, 28);
    x.bezierCurveTo(60, 31, 110, 31, 146, 30);
    x.lineTo(145, 32);
    x.bezierCurveTo(110, 33.5, 60, 34, 36, 31);
    x.fill();
    x.fillStyle = '#138A52';
    x.fillRect(40, 33.2, 90, 0.9);
    x.fillStyle = '#FFD98A';
    for (var i = 0; i < 26; i++) {
      x.beginPath();
      x.arc(44 + i * 3.1, 23.8, 0.85, 0, TAU);
      x.fill();
    }
    shape([[132, 22.5], [140, 24.5], [143, 27], [133, 26.5]], '#0B1D4A');   // cockpit
    shape([[56, 31], [92, 31], [66, 54], [54, 54]], '#E3EAF6');          // near wing
    shape([[54, 54], [66, 54], [68, 52], [55, 52]], '#FFD45C');
    x.fillStyle = '#CBD6E8';
    x.beginPath();
    x.ellipse(78, 41, 10, 4, 0, 0, TAU);
    x.fill();
    x.fillStyle = '#0B1D4A';
    x.beginPath();
    x.ellipse(87.5, 41, 1.6, 3.6, 0, 0, TAU);
    x.fill();
    shape([[22, 27], [40, 27], [26, 37], [15, 37]], '#DCE5F3');          // tailplane
    return c;
  }

  /* ---------- Christmas tree ---------- */

  var TIERS = [[-36, -196, 150], [-116, -268, 124], [-190, -334, 98], [-258, -392, 72], [-318, -440, 46]];

  function treeSprite() {
    var k = 2, c = sheet(340 * k, 480 * k), x = c.getContext('2d'), r = seeded(5), bulbs = [];
    x.scale(k, k);
    x.translate(170, 466);
    var tg = x.createLinearGradient(-18, 0, 18, 0);
    tg.addColorStop(0, '#3B1E10');
    tg.addColorStop(0.5, '#6B3A1E');
    tg.addColorStop(1, '#2A140A');
    x.fillStyle = tg;
    x.fillRect(-17, -50, 34, 50);
    x.fillStyle = '#EEF5FF';
    x.beginPath();
    x.ellipse(0, -2, 80, 13, 0, 0, TAU);
    x.fill();

    TIERS.forEach(function (t, i) {
      var yb = t[0], yt = t[1], hw = t[2], n = 6 - (i >> 1), j, x0, x1;
      var g = x.createLinearGradient(-hw, 0, hw, 0);
      g.addColorStop(0, '#0A3A25');
      g.addColorStop(0.38, '#1C7A48');
      g.addColorStop(0.7, '#11553A');
      g.addColorStop(1, '#072B1B');
      x.fillStyle = g;
      x.beginPath();
      x.moveTo(0, yt);
      x.quadraticCurveTo(hw * 0.32, yt + (yb - yt) * 0.5, hw, yb);
      for (j = 0; j < n; j++) {
        x0 = hw - j * 2 * hw / n; x1 = hw - (j + 1) * 2 * hw / n;
        x.quadraticCurveTo((x0 + x1) / 2, yb + 16, x1, yb);
      }
      x.quadraticCurveTo(-hw * 0.32, yt + (yb - yt) * 0.5, 0, yt);
      x.fill();

      x.lineWidth = 1.4;
      x.lineCap = 'round';
      for (j = 0; j < 80; j++) {                       // needles
        var v = 0.15 + r() * 0.85, yy = yt + v * (yb - yt), half = hw * v * 0.9, xx = (r() * 2 - 1) * half;
        x.strokeStyle = r() < 0.5 ? 'rgba(70,180,115,.5)' : 'rgba(4,36,22,.55)';
        x.beginPath();
        x.moveTo(xx, yy);
        x.lineTo(xx + (xx < 0 ? -7 : 7), yy + 5);
        x.stroke();
      }

      x.strokeStyle = '#EEF6FF';                       // snow along the branch tips
      x.lineWidth = 6;
      x.shadowColor = 'rgba(180,215,255,.8)';
      x.shadowBlur = 4;
      x.beginPath();
      x.moveTo(hw, yb - 2);
      for (j = 0; j < n; j++) {
        x0 = hw - j * 2 * hw / n; x1 = hw - (j + 1) * 2 * hw / n;
        x.quadraticCurveTo((x0 + x1) / 2, yb + 12, x1, yb - 2);
      }
      x.stroke();
      x.shadowBlur = 0;

      if (i < 4) {                                     // gold bead garland
        var ax = -hw * 0.62, ay = yb - (yb - yt) * 0.36, bx = hw * 0.68, by = yb - (yb - yt) * 0.1;
        var cx = 0, cy = Math.max(ay, by) + 16;
        x.fillStyle = '#FFD86B';
        for (j = 0; j <= 26; j++) {
          var u = j / 26, m = 1 - u;
          x.beginPath();
          x.arc(m * m * ax + 2 * m * u * cx + u * u * bx, m * m * ay + 2 * m * u * cy + u * u * by, 2.3, 0, TAU);
          x.fill();
        }
      }

      var nb = [7, 6, 5, 4, 2][i], hues = [RED, GOLD, ICE, WHITE, RED, 6];
      for (j = 0; j < nb; j++) {
        var vb = 0.55 + r() * 0.38, h2 = hw * vb * 0.8;
        bulbs.push({ x: -h2 + (j + 0.5) / nb * 2 * h2 + (r() - 0.5) * 10, y: yt + vb * (yb - yt), c: hues[(j + i * 2) % 6], p: r() * TAU });
      }
    });
    return { img: c, bulbs: bulbs };
  }

  /* ---------- Advent wreath, candles, gifts, snowman ---------- */

  var CANDLES = [{ dx: -62, h: 84, col: 0 }, { dx: 0, h: 116, col: 1 }, { dx: 62, h: 72, col: 0 }];

  function candleSprite(h, col) {
    var k = 2, c = sheet(48 * k, (h + 16) * k), x = c.getContext('2d'), r = seeded(h);
    x.scale(k, k);
    x.translate(24, h + 8);
    var pal = col ? ['#BFA77C', '#FFF8E8', '#FFFFFF'] : ['#6E0716', '#D7192F', '#FF7A86'];
    var g = x.createLinearGradient(-15, 0, 15, 0);
    g.addColorStop(0, pal[0]);
    g.addColorStop(0.35, pal[2]);
    g.addColorStop(0.55, pal[1]);
    g.addColorStop(1, pal[0]);
    x.fillStyle = g;
    rrect(x, -15, -h, 30, h, 3);
    x.fill();
    var lg = x.createLinearGradient(0, -h, 0, -h + 40);
    lg.addColorStop(0, 'rgba(255,210,120,.55)');
    lg.addColorStop(1, 'rgba(255,210,120,0)');
    x.fillStyle = lg;
    x.fillRect(-15, -h, 30, 40);
    x.fillStyle = pal[2];
    [-9, 1, 9].forEach(function (d) { rrect(x, d - 2.5, -h, 5, 8 + r() * 14, 2.5); x.fill(); });
    x.fillStyle = pal[1];
    x.beginPath();
    x.ellipse(0, -h, 15, 4, 0, 0, TAU);
    x.fill();
    x.fillStyle = 'rgba(0,0,0,.18)';
    x.beginPath();
    x.ellipse(0, -h + 0.5, 10, 2.4, 0, 0, TAU);
    x.fill();
    x.strokeStyle = '#2A1A10';
    x.lineWidth = 2;
    x.beginPath();
    x.moveTo(0, -h);
    x.lineTo(0, -h - 7);
    x.stroke();
    return c;
  }

  function hollyLeaf(x, len, wid, color) {
    x.fillStyle = color;
    x.beginPath();
    x.moveTo(0, 0);
    x.lineTo(len * 0.2, -wid * 0.9); x.lineTo(len * 0.33, -wid * 0.55); x.lineTo(len * 0.5, -wid);
    x.lineTo(len * 0.66, -wid * 0.55); x.lineTo(len * 0.8, -wid * 0.85); x.lineTo(len, 0);
    x.lineTo(len * 0.8, wid * 0.85); x.lineTo(len * 0.66, wid * 0.55); x.lineTo(len * 0.5, wid);
    x.lineTo(len * 0.33, wid * 0.55); x.lineTo(len * 0.2, wid * 0.9);
    x.closePath();
    x.fill();
    x.strokeStyle = 'rgba(120,220,150,.5)';
    x.lineWidth = 1;
    x.beginPath();
    x.moveTo(2, 0);
    x.lineTo(len - 3, 0);
    x.stroke();
  }

  function berries(x, bx, by, n) {
    for (var i = 0; i < n; i++) {
      var px = bx + (i - (n - 1) / 2) * 7, py = by + (i % 2) * 4;
      x.fillStyle = i % 2 ? '#B8122A' : '#E3263B';
      x.beginPath();
      x.arc(px, py, 4.6, 0, TAU);
      x.fill();
      x.fillStyle = 'rgba(255,255,255,.75)';
      x.beginPath();
      x.arc(px - 1.4, py - 1.6, 1.3, 0, TAU);
      x.fill();
    }
  }

  function wreathSprites() {
    var k = 2, r = seeded(11), leaves = [], dots = [], i;
    for (i = 0; i < 190; i++) {
      var a = r() * TAU, rr = r() * 2 - 1;
      leaves.push({ x: Math.cos(a) * (150 + rr * 16), y: Math.sin(a) * (34 + rr * 8), a: a + Math.PI / 2 + (r() - 0.5) * 1.4, l: 18 + r() * 12, c: ['#0B4D2C', '#13683B', '#1E8049', '#0E5A33'][Math.floor(r() * 4)], holly: r() < 0.12 });
    }
    leaves.sort(function (p, q) { return p.y - q.y; });
    for (i = 0; i < 12; i++) {
      var b = (i + 0.5) / 12 * TAU + (r() - 0.5) * 0.2;
      dots.push({ x: Math.cos(b) * 150, y: Math.sin(b) * 34, gold: i % 3 === 1 });
    }
    function make(front) {
      var c = sheet(380 * k, 140 * k), x = c.getContext('2d');
      x.scale(k, k);
      x.translate(190, 70);
      leaves.forEach(function (f) {
        if ((f.y >= 0) !== front) return;
        x.save();
        x.translate(f.x, f.y);
        x.rotate(f.a);
        if (f.holly) hollyLeaf(x, f.l * 1.1, f.l * 0.3, '#0F6B3A');
        else {
          x.fillStyle = f.c;
          x.beginPath();
          x.ellipse(0, 0, f.l / 2, f.l * 0.15, 0, 0, TAU);
          x.fill();
        }
        x.restore();
      });
      x.fillStyle = 'rgba(238,246,255,.85)';                   // snow dusting
      leaves.forEach(function (f, n) {
        if ((f.y >= 0) !== front || n % 9) return;
        x.beginPath();
        x.ellipse(f.x, f.y - 4, 6, 2.2, 0, 0, TAU);
        x.fill();
      });
      dots.forEach(function (d) {
        if ((d.y >= 0) !== front) return;
        if (d.gold) {
          var g = x.createRadialGradient(d.x - 2, d.y - 3, 1, d.x, d.y, 8);
          g.addColorStop(0, '#FFF6C8');
          g.addColorStop(1, '#C9921E');
          x.fillStyle = g;
          x.beginPath();
          x.arc(d.x, d.y, 7.5, 0, TAU);
          x.fill();
        } else berries(x, d.x, d.y - 2, 3);
      });
      if (front) {                                             // red velvet bow
        x.fillStyle = '#B8122A';
        x.beginPath();
        x.moveTo(-3, 38); x.lineTo(-20, 66); x.lineTo(-12, 64); x.lineTo(-8, 70); x.lineTo(2, 40);
        x.moveTo(3, 38); x.lineTo(18, 66); x.lineTo(10, 64); x.lineTo(7, 70); x.lineTo(-2, 40);
        x.fill();
        x.fillStyle = '#E3263B';
        x.beginPath();
        x.ellipse(-16, 32, 17, 9, 0.35, 0, TAU);
        x.ellipse(16, 32, 17, 9, -0.35, 0, TAU);
        x.fill();
        x.fillStyle = '#8E0A1E';
        x.beginPath();
        x.ellipse(-14, 32, 8, 3.5, 0.35, 0, TAU);
        x.ellipse(14, 32, 8, 3.5, -0.35, 0, TAU);
        x.fill();
        x.fillStyle = '#D7192F';
        rrect(x, -6, 26, 12, 12, 4);
        x.fill();
      }
      return c;
    }
    return [make(false), make(true)];
  }

  function giftBox(x, bx, by, w, h, color, ribbon) {
    x.fillStyle = color;
    x.fillRect(bx, by, w, h);
    x.fillStyle = 'rgba(0,0,0,.16)';
    x.fillRect(bx + w * 0.62, by, w * 0.38, h);
    x.fillStyle = color;
    x.fillRect(bx - 5, by - 12, w + 10, 16);
    x.fillStyle = 'rgba(0,0,0,.12)';
    x.fillRect(bx - 5, by + 1, w + 10, 3);
    x.fillStyle = ribbon;
    x.fillRect(bx + w / 2 - 6, by - 12, 12, h + 12);
    x.fillStyle = '#F2F8FF';                                   // snow on the lid
    rrect(x, bx - 6, by - 15, w + 12, 6, 3);
    x.fill();
    x.fillStyle = ribbon;
    x.beginPath();
    x.ellipse(bx + w / 2 - 15, by - 19, 16, 8, 0.4, 0, TAU);
    x.ellipse(bx + w / 2 + 15, by - 19, 16, 8, -0.4, 0, TAU);
    x.fill();
    x.beginPath();
    x.arc(bx + w / 2, by - 17, 5, 0, TAU);
    x.fill();
  }

  function giftsSprite() {
    var k = 2, c = sheet(320 * k, 220 * k), x = c.getContext('2d');
    x.scale(k, k);
    x.translate(160, 214);
    x.fillStyle = 'rgba(40,70,130,.25)';
    x.beginPath();
    x.ellipse(0, -2, 150, 12, 0, 0, TAU);
    x.fill();
    // Travel suitcase with a luggage tag
    var sx = -150, sw = 88, sh = 122, sy = -sh;
    x.fillStyle = '#FFD45C';
    x.fillRect(sx + 26, sy - 24, 6, 24);
    x.fillRect(sx + sw - 32, sy - 24, 6, 24);
    x.fillRect(sx + 26, sy - 26, sw - 52, 6);
    var g = x.createLinearGradient(sx, 0, sx + sw, 0);
    g.addColorStop(0, '#2453A6');
    g.addColorStop(1, '#0E2A66');
    x.fillStyle = g;
    rrect(x, sx, sy, sw, sh, 10);
    x.fill();
    x.fillStyle = 'rgba(255,255,255,.14)';
    [0.25, 0.5, 0.75].forEach(function (f) { x.fillRect(sx + sw * f - 2, sy + 8, 4, sh - 16); });
    x.fillStyle = '#FFD45C';
    x.fillRect(sx - 2, sy + sh * 0.3, sw + 4, 6);
    x.fillRect(sx - 2, sy + sh * 0.62, sw + 4, 6);
    x.fillStyle = '#F2F8FF';
    rrect(x, sx + 4, sy - 4, sw - 8, 7, 3.5);
    x.fill();
    x.save();                                                  // tag hanging off the handle
    x.translate(sx + 30, sy - 20);
    x.rotate(0.35);
    x.strokeStyle = '#FFD45C';
    x.lineWidth = 1.5;
    x.beginPath();
    x.moveTo(0, 0);
    x.lineTo(-6, 18);
    x.stroke();
    x.fillStyle = '#D7192F';
    rrect(x, -16, 16, 20, 28, 3);
    x.fill();
    x.fillStyle = '#FFE9A0';
    x.fillRect(-12, 26, 12, 2);
    x.fillRect(-12, 31, 9, 2);
    x.restore();
    x.fillStyle = '#04123F';
    x.fillRect(sx + 12, -2, 12, 6);
    x.fillRect(sx + sw - 24, -2, 12, 6);
    giftBox(x, -48, -76, 100, 76, '#D7192F', '#FFD45C');
    giftBox(x, -30, -132, 64, 44, '#138A52', '#E3263B');
    giftBox(x, 68, -58, 74, 58, '#E9B949', '#C8102E');
    return c;
  }

  function snowmanSprite() {
    var k = 2, c = sheet(220 * k, 280 * k), x = c.getContext('2d');
    x.scale(k, k);
    x.translate(110, 272);
    x.fillStyle = 'rgba(40,70,130,.25)';
    x.beginPath();
    x.ellipse(0, -2, 64, 10, 0, 0, TAU);
    x.fill();
    x.strokeStyle = '#4A2A16';                                 // twig arms
    x.lineWidth = 4;
    x.lineCap = 'round';
    x.beginPath();
    x.moveTo(-28, -130); x.lineTo(-82, -170); x.moveTo(-64, -157); x.lineTo(-70, -178);
    x.moveTo(28, -128); x.lineTo(86, -158); x.moveTo(68, -149); x.lineTo(80, -170);
    x.stroke();
    function ball(cy, r) {
      var g = x.createRadialGradient(-r * 0.35, cy - r * 0.4, r * 0.1, 0, cy, r);
      g.addColorStop(0, '#FFFFFF');
      g.addColorStop(0.6, '#E6EFFC');
      g.addColorStop(1, '#A9C0E4');
      x.fillStyle = g;
      x.beginPath();
      x.arc(0, cy, r, 0, TAU);
      x.fill();
    }
    ball(-48, 50);
    ball(-122, 36);
    ball(-178, 26);
    x.fillStyle = '#1A1A2E';
    [-136, -120, -104].forEach(function (y) { x.beginPath(); x.arc(0, y, 3.4, 0, TAU); x.fill(); });
    x.beginPath(); x.arc(-9, -186, 3, 0, TAU); x.arc(9, -186, 3, 0, TAU); x.fill();
    [-10, -5, 0, 5, 10].forEach(function (d) { x.beginPath(); x.arc(d, -168 + Math.abs(d) * -0.3, 1.6, 0, TAU); x.fill(); });
    x.fillStyle = '#FF8A1F';                                   // carrot nose
    x.beginPath();
    x.moveTo(0, -181); x.lineTo(30, -176); x.lineTo(0, -173);
    x.closePath();
    x.fill();
    x.fillStyle = '#D7192F';                                   // scarf
    rrect(x, -30, -158, 60, 13, 6);
    x.fill();
    x.save();
    x.translate(16, -150);
    x.rotate(-0.18);
    rrect(x, 0, 0, 13, 44, 4);
    x.fill();
    x.fillStyle = '#FFF4DC';
    x.fillRect(0, 12, 13, 4);
    x.fillRect(0, 26, 13, 4);
    x.restore();
    x.fillStyle = '#FFF4DC';
    x.fillRect(-18, -158, 4, 13);
    x.fillRect(-2, -158, 4, 13);
    var hg = x.createLinearGradient(-22, 0, 22, 0);            // top hat
    hg.addColorStop(0, '#11162A');
    hg.addColorStop(0.4, '#2B3458');
    hg.addColorStop(1, '#0C1020');
    x.fillStyle = hg;
    x.fillRect(-21, -246, 42, 46);
    x.beginPath();
    x.ellipse(0, -201, 34, 7, 0, 0, TAU);
    x.fill();
    x.fillStyle = '#C8102E';
    x.fillRect(-21, -213, 42, 8);
    x.save();
    x.translate(10, -212);
    x.rotate(-0.6);
    hollyLeaf(x, 16, 5, '#0F6B3A');
    x.rotate(1.1);
    hollyLeaf(x, 14, 4.5, '#148A4A');
    x.restore();
    berries(x, 10, -212, 2);
    return c;
  }

  /* ---------- Painted backdrop and snowy land ---------- */

  function petal(x, len, wid, inner) {
    x.beginPath();
    x.moveTo(0, -inner);
    x.bezierCurveTo(wid, -inner - len * 0.3, wid * 0.7, -inner - len * 0.75, 0, -inner - len);
    x.bezierCurveTo(-wid * 0.7, -inner - len * 0.75, -wid, -inner - len * 0.3, 0, -inner);
    x.fill();
  }

  function paintBackdrop(x, L) {
    var g = x.createLinearGradient(0, 0, 0, H), r = seeded(8), i;
    g.addColorStop(0, '#040A22');
    g.addColorStop(0.35, '#0A1C48');
    g.addColorStop(0.62, '#15377A');
    g.addColorStop(0.82, '#24549A');
    g.addColorStop(1, '#4F7DC0');
    x.fillStyle = g;
    x.fillRect(0, 0, W, H);
    for (i = 0; i < 260; i++) {
      var sx = r() * W, sy = r() * H * 0.62, big = r() < 0.06;
      x.fillStyle = ['rgba(255,255,255,', 'rgba(200,225,255,', 'rgba(255,236,200,'][Math.floor(r() * 3)] + (0.25 + r() * 0.6) + ')';
      x.beginPath();
      x.arc(sx, sy, big ? 1.8 : 0.5 + r() * 1.1, 0, TAU);
      x.fill();
    }
    // Faint snowflake mandala and a warm halo behind the title
    x.save();
    x.translate(L.title.x, L.title.y);
    x.fillStyle = '#CFE2FF';
    [[12, 0.3, 0.05, 0.78, 0.08], [12, 0.24, 0.07, 0.52, 0.07], [6, 0.3, 0.1, 0.2, 0.06]].forEach(function (q, n) {
      x.globalAlpha = q[4];
      for (var m = 0; m < q[0]; m++) {
        x.save();
        x.rotate((m + n * 0.5) / q[0] * TAU);
        petal(x, 420 * q[1], 420 * q[2], 420 * q[3]);
        x.restore();
      }
    });
    x.restore();
    x.globalAlpha = 0.32;
    x.drawImage(WARM, L.title.x - 640, L.title.y - 380, 1280, 760);
    x.globalAlpha = 0.55;
    x.drawImage(COOL, W / 2 - 900, H - 380, 1800, 700);
    // Moon
    var m = L.moon;
    x.globalAlpha = 0.9;
    x.drawImage(COOL, m.x - m.r * 5, m.y - m.r * 5, m.r * 10, m.r * 10);
    x.globalAlpha = 1;
    var mg = x.createRadialGradient(m.x - m.r * 0.3, m.y - m.r * 0.3, m.r * 0.1, m.x, m.y, m.r);
    mg.addColorStop(0, '#FFFEF6');
    mg.addColorStop(0.75, '#F6F0D6');
    mg.addColorStop(1, '#E3D9B4');
    x.fillStyle = mg;
    x.beginPath();
    x.arc(m.x, m.y, m.r, 0, TAU);
    x.fill();
    x.fillStyle = 'rgba(150,140,110,.13)';
    [[-0.3, -0.2, 0.22], [0.25, 0.15, 0.16], [-0.05, 0.4, 0.12], [0.35, -0.35, 0.1]].forEach(function (c) {
      x.beginPath();
      x.arc(m.x + c[0] * m.r, m.y + c[1] * m.r, c[2] * m.r, 0, TAU);
      x.fill();
    });
  }

  function farY(px) { return 690 + Math.sin(px * 0.0042 + 0.6) * 34 + Math.sin(px * 0.013) * 10; }
  function midY(px) { return 770 + Math.sin(px * 0.0031 + 2.1) * 28 + Math.sin(px * 0.009 + 1) * 9; }
  var LEDGE = { a: W * 0.8, b: 360, drop: 250 };
  function groundY(px) {
    var u = (px - W / 2) / LEDGE.a;
    return H + LEDGE.drop - LEDGE.b * Math.sqrt(Math.max(0, 1 - u * u));
  }

  function hill(x, fn, top, bottom, rim) {
    var g = x.createLinearGradient(0, top, 0, bottom);
    g.addColorStop(0, top === 640 ? '#35598F' : '#A9C1E6');
    g.addColorStop(1, top === 640 ? '#1B3666' : '#6F8DC2');
    x.fillStyle = g;
    x.beginPath();
    x.moveTo(0, H);
    for (var px = 0; px <= W; px += 8) x.lineTo(px, fn(px));
    x.lineTo(W, H);
    x.closePath();
    x.fill();
    x.strokeStyle = rim;
    x.lineWidth = 2;
    x.beginPath();
    for (px = 0; px <= W; px += 8) { if (px) x.lineTo(px, fn(px)); else x.moveTo(px, fn(px)); }
    x.stroke();
  }

  function pine(x, cx, base, h, color, snow) {
    for (var i = 0; i < 3; i++) {
      var tb = base - i * h * 0.26, tt = tb - h * 0.5, hw = h * (0.3 - i * 0.07);
      x.fillStyle = color;
      x.beginPath();
      x.moveTo(cx, tt); x.lineTo(cx + hw, tb); x.lineTo(cx - hw, tb);
      x.closePath();
      x.fill();
      if (snow) {
        x.fillStyle = snow;
        x.beginPath();
        x.moveTo(cx, tt); x.lineTo(cx + hw * 0.32, tt + h * 0.16); x.lineTo(cx - hw * 0.32, tt + h * 0.16);
        x.closePath();
        x.fill();
      }
    }
  }

  function house(x, cx, base, w, h, church) {
    var roof = w * (church ? 1.1 : 0.42), wx, wy, i;
    x.fillStyle = '#1F3B6E';
    x.fillRect(cx - w / 2, base - h, w, h);
    x.fillStyle = 'rgba(0,0,0,.2)';
    x.fillRect(cx + w * 0.1, base - h, w * 0.4, h);
    if (!church) {
      x.fillStyle = '#18305C';
      x.fillRect(cx + w * 0.16, base - h - roof * 0.9, w * 0.12, roof * 0.7);
    }
    x.fillStyle = '#E6F0FF';
    x.beginPath();
    x.moveTo(cx - w / 2 - 6, base - h + 4); x.lineTo(cx, base - h - roof); x.lineTo(cx + w / 2 + 6, base - h + 4);
    x.closePath();
    x.fill();
    x.fillStyle = '#AFC4E8';
    x.beginPath();
    x.moveTo(cx, base - h - roof); x.lineTo(cx + w / 2 + 6, base - h + 4); x.lineTo(cx + 4, base - h + 4);
    x.closePath();
    x.fill();
    if (church) {
      x.fillStyle = '#FFE08A';
      x.fillRect(cx - 1.5, base - h - roof - 16, 3, 14);
      x.fillRect(cx - 6, base - h - roof - 11, 12, 3);
    }
    var nw = w > 44 ? 2 : 1;
    for (i = 0; i < nw; i++) {
      wx = cx + (nw === 1 ? 0 : (i ? w * 0.2 : -w * 0.2));
      wy = base - h * (church ? 0.45 : 0.55);
      x.globalAlpha = 0.55;
      x.drawImage(WARM, wx - 20, wy - 20, 40, 40);
      x.globalAlpha = 1;
      x.fillStyle = '#FFCB66';
      if (church) { rrect(x, wx - 5, wy - 9, 10, 18, 5); x.fill(); }
      else x.fillRect(wx - 4.5, wy - 5, 9, 10);
      x.fillStyle = '#1F3B6E';
      x.fillRect(wx - 0.5, wy - 5, 1, 10);
      x.fillRect(wx - 4.5, wy - 0.5, 9, 1);
    }
  }

  var HOUSES = [[430, 46, 36], [488, 34, 28], [560, 52, 40], [640, 40, 30], [1300, 44, 34], [1360, 40, 56, 1], [1430, 50, 38], [1640, 46, 36], [1706, 36, 28]];

  function paintFront(x) {
    var r = seeded(21), i, px;
    hill(x, farY, 640, 820, 'rgba(220,235,255,.35)');
    for (i = 0; i < 46; i++) {
      px = r() * W;
      if (px > 800 && px < 1160) continue;
      pine(x, px, farY(px) + 8, 30 + r() * 30, '#1A3768', 'rgba(220,235,255,.55)');
    }
    HOUSES.forEach(function (h) { house(x, h[0], farY(h[0]) + 8, h[1], h[2], h[3]); });
    hill(x, midY, 720, 900, 'rgba(240,247,255,.8)');
    [[380, 96], [612, 84], [688, 110], [1250, 92], [1590, 104], [1660, 80], [1900, 112]].forEach(function (p) {
      pine(x, p[0], midY(p[0]) + 10, p[1], '#0F2850', '#DCE8FA');
    });
    var d = x.createLinearGradient(0, 790, 0, H);
    d.addColorStop(0, '#F4F8FF');
    d.addColorStop(0.5, '#DCE7F8');
    d.addColorStop(1, '#B5C9EA');
    x.fillStyle = d;
    x.beginPath();
    x.ellipse(W / 2, H + LEDGE.drop, LEDGE.a, LEDGE.b, 0, 0, TAU);
    x.fill();
    x.strokeStyle = '#FFFFFF';
    x.lineWidth = 3;
    x.stroke();
    x.fillStyle = 'rgba(110,140,200,.14)';
    [[300, 900, 260, 22], [980, 890, 340, 18], [1640, 900, 280, 24]].forEach(function (e) {
      x.beginPath();
      x.ellipse(e[0], e[1], e[2], e[3], 0, 0, TAU);
      x.fill();
    });
    for (i = 0; i < 180; i++) {
      px = r() * W;
      var py = groundY(px) + 6 + r() * 100;
      if (py > H) continue;
      x.fillStyle = 'rgba(255,255,255,' + (0.5 + r() * 0.5) + ')';
      x.beginPath();
      x.arc(px, py, 0.6 + r() * 1.2, 0, TAU);
      x.fill();
    }
  }

  /* ---------- Section ---------- */

  function setYear(host) {
    var el = host.querySelector('[data-xn-year]');
    if (!el) return;
    var d = new Date();
    el.textContent = String(d.getFullYear() + (d.getMonth() >= 6 ? 1 : 0));
  }

  function start(host) {
    var canvas = host.querySelector('.xn-canvas'), ctx = canvas && canvas.getContext('2d');
    if (!ctx) return;
    var FLAKE = flakeSprite(), GLINT = glintSprite(), RAYS = raysSprite(), STAR = starSprite();
    var AURORA = [auroraSprite(3, '110,255,190', '120,140,255'), auroraSprite(9, '90,220,255', '210,120,255')];
    var TREE = treeSprite(), WREATH = wreathSprites(), GIFTS = giftsSprite(), SNOWMAN = snowmanSprite(), PLANE = planeSprite();
    var CANDLE_IMG = CANDLES.map(function (c) { return candleSprite(c.h, c.col); });
    var PW = 260, PH = PW * 56 / 150, TRAIL = 460;
    var plane = { x: -300, on: false, wait: 3 }, dust = [], planeSpawn = 0;
    var backdrop = null, front = null, scale = 1, ox = 0, oy = 0, viewX0 = 0, viewX1 = W, narrow = false, t = 0, L = null;
    var CAP = 1400, P = { x: new Float32Array(CAP), y: new Float32Array(CAP), vx: new Float32Array(CAP), vy: new Float32Array(CAP), life: new Float32Array(CAP), max: new Float32Array(CAP), size: new Float32Array(CAP), drag: new Float32Array(CAP), grav: new Float32Array(CAP), color: new Uint8Array(CAP) };
    var head = 0, rockets = [], flashes = [], crackles = [], nextShow = 0.4;
    var snow = [], glints = [], sparkles = [], shoot = null, nextShoot = 3.5;
    var timer = 0, raf = 0, running = false, last = 0, onScreen = true;
    var motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    var saver = !!(navigator.connection && navigator.connection.saveData);

    function isStill() { return motion.matches || saver; }

    function newFlake(any) {
      var z = Math.pow(Math.random(), 1.6);
      return { x: rand(viewX0 - 40, viewX1 + 40), y: any ? rand(-20, H) : rand(-40, -10), z: z, near: z > 0.62, r: 1.2 + z * 3.6, s: 8 + z * 14, vy: 16 + z * 52, w: rand(0.4, 1.1), p: rand(0, TAU), rot: rand(0, TAU), spin: rand(-0.8, 0.8) };
    }

    function layout() {
      var span = viewX1 - viewX0;
      return narrow ? {
        title: { x: W / 2, y: H * 0.56 },
        moon: { x: viewX0 + span * 0.14, y: 272, r: 30 },
        tree: { x: viewX0 + 76, s: 0.44 },
        wreath: { x: W / 2 - 8, s: 0.55 },
        gifts: { x: viewX1 - 92, s: 0.5 },
        snowman: null
      } : {
        title: { x: W / 2, y: H * 0.46 },
        moon: { x: 1330, y: 118, r: 44 },
        tree: { x: viewX0 + 200, s: 1 },
        wreath: { x: W / 2, s: 1 },
        gifts: { x: 1420, s: 1 },
        snowman: { x: 1800, s: 1 }
      };
    }

    function fit() {
      var box = host.getBoundingClientRect();
      if (!box.width || !box.height) return;
      var dpr = Math.min(window.devicePixelRatio || 1, 2), wasNarrow = narrow, first = !L;
      canvas.width = Math.round(box.width * dpr);
      canvas.height = Math.round(box.height * dpr);
      scale = Math.max(canvas.width / W, canvas.height / H);
      ox = (canvas.width - W * scale) / 2;
      oy = (canvas.height - H * scale) / 2;
      viewX0 = -ox / scale;
      viewX1 = W + ox / scale;
      narrow = box.width < 761;
      L = layout();
      backdrop = sheet(W * scale, H * scale);
      var b = backdrop.getContext('2d');
      b.scale(scale, scale);
      paintBackdrop(b, L);
      front = sheet(W * scale, H * scale);
      var f = front.getContext('2d');
      f.scale(scale, scale);
      paintFront(f);
      if (first || wasNarrow !== narrow) {
        var i, n = narrow ? 90 : 180;
        snow = [];
        for (i = 0; i < n; i++) snow.push(newFlake(true));
        glints = [];
        for (i = 0; i < (narrow ? 14 : 28); i++) glints.push({ x: rand(viewX0, viewX1), y: rand(20, H * 0.55), s: rand(8, 20), p: rand(0, TAU), w: rand(0.5, 1.2) });
        for (i = 0; i < (narrow ? 8 : 18); i++) {
          var gx = rand(viewX0 + 20, viewX1 - 20);
          glints.push({ x: gx, y: Math.min(H - 6, groundY(clamp(gx, 0, W)) + rand(8, 70)), s: rand(5, 10), p: rand(0, TAU), w: rand(0.8, 1.6), ground: true });
        }
      }
      if (isStill()) {
        plane.on = true;
        plane.x = narrow ? viewX0 + (viewX1 - viewX0) * 0.68 : W * 0.72;
        t = 8;
        for (var k = 0; k < 3; k++) launch(true);
        for (k = 0; k < 40; k++) update(0.04);
      }
      draw();
    }

    /* ---------- Fireworks ---------- */

    function spawn(x, y, vx, vy, life, size, color, drag, grav) {
      var n = head;
      head = (head + 1) % Math.floor(CAP * (narrow ? 0.45 : 1));
      P.x[n] = x; P.y[n] = y; P.vx[n] = vx; P.vy[n] = vy;
      P.life[n] = P.max[n] = life; P.size[n] = size; P.color[n] = color;
      P.drag[n] = drag; P.grav[n] = grav;
    }
    function burst(x, y) {
      var reach = narrow ? 170 : 240, n = narrow ? 80 : 140, kind = Math.random(), i, a, s;
      var c1 = Math.floor(rand(0, COLORS.length)), c2 = Math.random() < 0.5 ? WHITE : GOLD;
      flashes.push({ x: x, y: y, life: 0.32, color: c1 });
      if (kind < 0.22) {                       // willow: long gold fall
        for (i = 0; i < n; i++) {
          a = rand(0, TAU); s = Math.sqrt(Math.random()) * reach * 0.7;
          spawn(x, y, Math.cos(a) * s, Math.sin(a) * s, rand(1.8, 3), 1.5, GOLD, 1.6, 52);
        }
      } else if (kind < 0.42) {                // double ring
        for (i = 0; i < n; i++) {
          a = i / n * TAU;
          s = (i % 2 ? 1 : 0.55) * reach;
          spawn(x, y, Math.cos(a) * s, Math.sin(a) * s, rand(1, 1.45), 1.9, i % 2 ? c1 : c2, 2, 26);
        }
      } else if (kind < 0.58) {                // five-point star
        var rot = rand(-0.3, 0.3) - Math.PI / 2;
        for (i = 0; i < n; i++) {
          var u = i / n * 10, seg = Math.floor(u), f = u - seg;
          var r0 = seg % 2 ? 0.42 : 1, r1 = seg % 2 ? 1 : 0.42;
          var a0 = rot + seg / 10 * TAU, a1 = rot + (seg + 1) / 10 * TAU;
          var px = Math.cos(a0) * r0 * (1 - f) + Math.cos(a1) * r1 * f, py = Math.sin(a0) * r0 * (1 - f) + Math.sin(a1) * r1 * f;
          spawn(x, y, px * reach * 0.95, py * reach * 0.95, rand(1.1, 1.4), 2, i % 4 ? c1 : GOLD, 2, 14);
        }
      } else {                                 // peony, some with a glitter finish
        for (i = 0; i < n; i++) {
          a = rand(0, TAU); s = Math.pow(Math.random(), 0.42) * reach;
          spawn(x, y, Math.cos(a) * s, Math.sin(a) * s, rand(1, 1.6), 2, i % 5 ? c1 : c2, 1.9, 30);
        }
        if (kind > 0.76) crackles.push({ x: x, y: y, wait: 0.75, r: reach * 0.5 });
      }
    }
    function launch(instant) {
      var span = viewX1 - viewX0, x, y;
      if (narrow) {
        x = viewX0 + rand(0.1, 0.9) * span;
        y = rand(90, 300);
      } else {
        x = viewX0 + (Math.random() < 0.5 ? rand(0.04, 0.32) : rand(0.68, 0.96)) * span;
        y = rand(90, 380);
      }
      if (instant) { burst(x, y); return; }
      rockets.push({ x: x, y: groundY(clamp(x, 0, W)), y1: y, vy: -rand(440, 620), vx: rand(-20, 20) });
    }

    // A little shower of sparkles when someone points at an ornament.
    function sparkleAt(x, y) {
      for (var i = 0; i < 34; i++) {
        var a = rand(0, TAU), s = rand(40, 150);
        spawn(x + Math.cos(a) * 30, y + Math.sin(a) * 30, Math.cos(a) * s, Math.sin(a) * s - 40, rand(0.5, 1.1), 1.4, i % 3 ? GOLD : WHITE, 2.4, 90);
      }
    }

    function update(dt) {
      t += dt;
      var wind = 12 + Math.sin(t * 0.23) * 16, i, k;
      for (i = 0; i < snow.length; i++) {
        var f = snow[i];
        f.y += f.vy * dt;
        f.x += (wind * (0.3 + f.z) + Math.sin(t * f.w + f.p) * 16 * (0.4 + f.z)) * dt;
        f.rot += f.spin * dt;
        if (f.y > H + 24) snow[i] = newFlake(false);
        else if (f.x > viewX1 + 40) f.x = viewX0 - 40;
      }
      if (shoot) {
        shoot.life += dt;
        shoot.x += shoot.vx * dt;
        shoot.y += shoot.vy * dt;
        if (shoot.life > shoot.max) { shoot = null; nextShoot = rand(6, 13); }
      } else if ((nextShoot -= dt) <= 0) {
        var sp = viewX1 - viewX0;
        shoot = { x: rand(viewX0 + sp * 0.35, viewX1), y: rand(20, 150), vx: -rand(520, 700), vy: rand(160, 240), life: 0, max: rand(0.9, 1.3) };
      }
      updatePlane(dt);
      nextShow -= dt;
      if (nextShow <= 0 && rockets.length < 3) {
        launch(false);
        nextShow = rand(0.9, 2.1) * (narrow ? 1.5 : 1);
      }
      for (i = rockets.length - 1; i >= 0; i--) {
        var r = rockets[i];
        r.x += r.vx * dt;
        r.y += r.vy * dt;
        for (k = 0; k < 3; k++) spawn(r.x, r.y - r.vy * dt * k / 3, rand(-8, 8), rand(8, 26), rand(0.15, 0.32), 1.1, GOLD, 1, 20);
        if (r.y <= r.y1) { burst(r.x, r.y); rockets.splice(i, 1); }
      }
      for (i = crackles.length - 1; i >= 0; i--) {
        var c = crackles[i];
        c.wait -= dt;
        if (c.wait > 0) continue;
        for (k = 0; k < 36; k++) {
          var a = rand(0, TAU), d = rand(0.3, 1) * c.r;
          spawn(c.x + Math.cos(a) * d, c.y + Math.sin(a) * d, rand(-30, 30), rand(-30, 30), rand(0.2, 0.55), 1, WHITE, 3, 10);
        }
        crackles.splice(i, 1);
      }
      for (i = flashes.length - 1; i >= 0; i--) {
        flashes[i].life -= dt;
        if (flashes[i].life <= 0) flashes.splice(i, 1);
      }
      for (i = sparkles.length - 1; i >= 0; i--) { sparkleAt(sparkles[i][0], sparkles[i][1]); sparkles.splice(i, 1); }
      for (i = 0; i < CAP; i++) {
        if (P.life[i] <= 0) continue;
        P.life[i] -= dt;
        var drag = Math.exp(-P.drag[i] * dt);
        P.vx[i] *= drag;
        P.vy[i] = P.vy[i] * drag + P.grav[i] * dt;
        P.x[i] += P.vx[i] * dt;
        P.y[i] += P.vy[i] * dt;
      }
    }

    function sprite(img, x, y, r, a) {
      ctx.globalAlpha = a;
      ctx.drawImage(img, x - r, y - r, r * 2, r * 2);
    }

    /* ---------- Plane crossing from left to the top right corner ---------- */

    function planeY(x) { return 390 - x * 0.105 + Math.sin(x * 0.0032) * 18; }
    function planeAngle(x) { return Math.atan((planeY(x + 8) - planeY(x)) / 8); }
    function tailAt(px) {
      var a = planeAngle(px), lx = -PW * 0.43, ly = -PH * 0.08;
      return [px + lx * Math.cos(a) - ly * Math.sin(a), planeY(px) + lx * Math.sin(a) + ly * Math.cos(a)];
    }
    function updatePlane(dt) {
      for (var i = dust.length - 1; i >= 0; i--) {
        dust[i].life += dt;
        dust[i].y += dust[i].v * dt;
        if (dust[i].life > dust[i].max) dust.splice(i, 1);
      }
      if (!plane.on) {
        plane.wait -= dt;
        if (plane.wait <= 0) { plane.on = true; plane.x = viewX0 - PW; }
        return;
      }
      plane.x += 150 * dt;
      planeSpawn += dt * 16;
      while (planeSpawn >= 1) {
        planeSpawn--;
        var p = tailAt(plane.x);
        dust.push({ x: p[0] - rand(0, 24), y: p[1] + rand(-5, 5), v: rand(5, 18), r: rand(2.5, 6), life: 0, max: rand(0.8, 2), star: Math.random() < 0.25 });
      }
      if (plane.x > viewX1 + PW + TRAIL) { plane.on = false; plane.wait = rand(7, 12); }
    }
    function drawPlane() {
      if (plane.on) {
        var upper = [], lower = [], n = 36, i, tip = tailAt(plane.x);
        for (i = 0; i <= n; i++) {
          var u = i / n, p = tailAt(plane.x - u * TRAIL), half = 0.8 + u * 6;
          upper.push([p[0], p[1] - half]);
          lower.push([p[0], p[1] + half]);
        }
        var g = ctx.createLinearGradient(tip[0], 0, upper[n][0], 0);
        g.addColorStop(0, 'rgba(255,240,200,.95)');
        g.addColorStop(0.3, 'rgba(255,210,130,.5)');
        g.addColorStop(1, 'rgba(170,210,255,0)');
        ctx.globalAlpha = 1;
        ctx.fillStyle = g;
        ctx.beginPath();
        upper.forEach(function (q, k) { if (k) ctx.lineTo(q[0], q[1]); else ctx.moveTo(q[0], q[1]); });
        lower.reverse().forEach(function (q) { ctx.lineTo(q[0], q[1]); });
        ctx.closePath();
        ctx.fill();
      }
      dust.forEach(function (d) {
        var a = Math.sin(d.life / d.max * Math.PI) * 0.9;
        if (d.star) sprite(GLINT, d.x, d.y, d.r * 2.2, a);
        else sprite(GLOWS[GOLD], d.x, d.y, d.r, a);
      });
      if (!plane.on) return;
      ctx.save();
      ctx.translate(plane.x, planeY(plane.x));
      ctx.rotate(planeAngle(plane.x));
      ctx.globalAlpha = 1;
      ctx.drawImage(PLANE, -PW / 2, -PH / 2, PW, PH);
      drawSanta();
      sprite(GLOWS[GOLD], PW * 0.46, PH * 0.02, 22, 0.6);
      sprite(GLOWS[RED], -PW * 0.09, PH * 0.46, 6, 0.9);
      if (Math.sin(t * 7) > 0.7) sprite(GLOWS[WHITE], -PW * 0.43, -PH * 0.46, 12, 1);
      ctx.restore();
      ctx.globalAlpha = 1;
    }

    function drawSanta() {
      var u = PW / 250;
      ctx.save();
      ctx.translate(PW * 0.02, -PH * 0.28);
      ctx.scale(u, u);

      ctx.fillStyle = 'rgba(5,12,35,.28)';
      ctx.beginPath();
      ctx.ellipse(6, 12, 24, 5, 0, 0, TAU);
      ctx.fill();

      ctx.save();
      ctx.translate(-7, 0);
      ctx.rotate(-0.22 + Math.sin(t * 8) * 0.52);
      ctx.strokeStyle = '#B7192C';
      ctx.lineWidth = 9;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(0, 4);
      ctx.lineTo(-8, -5);
      ctx.lineTo(-11, -16);
      ctx.stroke();
      ctx.fillStyle = '#FFF7E8';
      ctx.beginPath();
      ctx.arc(-11, -19, 5.2, 0, TAU);
      ctx.fill();
      ctx.fillStyle = '#E7B18D';
      ctx.beginPath();
      ctx.arc(-11, -19, 2.8, 0, TAU);
      ctx.fill();
      ctx.restore();

      ctx.fillStyle = '#8D1526';
      ctx.beginPath();
      ctx.ellipse(7, 5, 18, 14, -0.08, 0, TAU);
      ctx.fill();
      var coat = ctx.createLinearGradient(-7, -4, 17, 15);
      coat.addColorStop(0, '#F0444B');
      coat.addColorStop(0.55, '#C91832');
      coat.addColorStop(1, '#8D1526');
      ctx.fillStyle = coat;
      ctx.beginPath();
      ctx.ellipse(7, 4, 15, 13, -0.08, 0, TAU);
      ctx.fill();
      ctx.fillStyle = '#FFF7E8';
      ctx.fillRect(4, -7, 5, 23);
      ctx.fillStyle = '#E8B54A';
      ctx.fillRect(2, 5, 10, 4);
      ctx.fillStyle = '#FFF3D6';
      ctx.beginPath();
      ctx.ellipse(7, -14, 11, 12, 0, 0, TAU);
      ctx.fill();
      ctx.fillStyle = '#E9AE86';
      ctx.beginPath();
      ctx.ellipse(7, -17, 8, 8, 0, 0, TAU);
      ctx.fill();
      ctx.fillStyle = '#FFF';
      ctx.beginPath();
      ctx.moveTo(0, -16);
      ctx.quadraticCurveTo(-1, -8, 2, -5);
      ctx.quadraticCurveTo(3, -1, 7, 0);
      ctx.quadraticCurveTo(12, -2, 14, -8);
      ctx.lineTo(14, -16);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#FFF';
      ctx.beginPath();
      ctx.moveTo(-2, -20);
      ctx.quadraticCurveTo(-3, -33, 8, -31);
      ctx.quadraticCurveTo(20, -31, 18, -19);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#D51D35';
      ctx.beginPath();
      ctx.moveTo(-3, -21);
      ctx.quadraticCurveTo(-1, -32, 9, -33);
      ctx.quadraticCurveTo(18, -32, 17, -25);
      ctx.lineTo(7, -21);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#FFF';
      ctx.beginPath();
      ctx.arc(18, -27, 4, 0, TAU);
      ctx.fill();
      ctx.fillStyle = '#6C2A1D';
      ctx.beginPath();
      ctx.arc(10, -18, 1, 0, TAU);
      ctx.fill();
      ctx.fillStyle = '#D77C6C';
      ctx.beginPath();
      ctx.arc(15, -14, 1.8, 0, TAU);
      ctx.fill();

      ctx.save();
      ctx.translate(17, 0);
      ctx.rotate(-0.18 + Math.sin(t * 8 + 1) * 0.08);
      ctx.strokeStyle = '#C91832';
      ctx.lineWidth = 8;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(0, 3);
      ctx.lineTo(7, 10);
      ctx.stroke();
      ctx.fillStyle = '#FFF7E8';
      ctx.beginPath();
      ctx.arc(8, 12, 4.5, 0, TAU);
      ctx.fill();
      ctx.restore();
      ctx.restore();

      var bx = PW * 0.22, by = -PH * 0.8;
      ctx.save();
      ctx.globalAlpha = 0.92;
      ctx.fillStyle = 'rgba(8,24,58,.92)';
      ctx.strokeStyle = '#FFE5A0';
      ctx.lineWidth = 1.5;
      rrect(ctx, bx, by, 132, 36, 10);
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(bx + 15, by + 34);
      ctx.lineTo(bx + 9, by + 43);
      ctx.lineTo(bx + 28, by + 35);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#FFF2C9';
      ctx.font = 'bold 18px Georgia, serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('Ho ho ho!', bx + 66, by + 18);
      ctx.restore();
    }

    /* ---------- Scene pieces ---------- */

    function drawAurora() {
      var span = viewX1 - viewX0, x0 = viewX0 - span * 0.08, w = span * 1.16, top = narrow ? 0 : 10, h = narrow ? 300 : 360;
      for (var n = 0; n < 2; n++) {
        var sh = 1 + 0.08 * Math.sin(t * 0.3 + n * 2);
        ctx.globalAlpha = (n ? 0.24 : 0.32) + 0.1 * Math.sin(t * (n ? 0.21 : 0.15) + n * 2);
        ctx.drawImage(AURORA[n], x0 + Math.sin(t * (n ? 0.045 : 0.06) + n * 3) * span * 0.06 + (n ? span * 0.12 : 0), top + h - h * sh, w, h * sh);
      }
    }

    function drawSnow(near) {
      for (var i = 0; i < snow.length; i++) {
        var f = snow[i];
        if (f.near !== near) continue;
        if (!near) { sprite(DOT, f.x, f.y, f.r, 0.45 + f.z * 0.5); continue; }
        var c = Math.cos(f.rot) * scale, s = Math.sin(f.rot) * scale;
        ctx.globalAlpha = 0.85;
        ctx.setTransform(c, s, -s, c, ox + f.x * scale, oy + f.y * scale);
        ctx.drawImage(FLAKE, -f.s / 2, -f.s / 2, f.s, f.s);
      }
      ctx.setTransform(scale, 0, 0, scale, ox, oy);
    }

    function drawTree() {
      var T = L.tree, gy = groundY(clamp(T.x, 0, W)) + 16, sy = -452, pulse = 0.85 + 0.15 * Math.sin(t * 2.2);
      ctx.save();
      ctx.translate(T.x, gy);
      ctx.scale(T.s, T.s);
      ctx.globalAlpha = 1;
      ctx.drawImage(TREE.img, -170, -466, 340, 480);
      ctx.globalCompositeOperation = 'lighter';
      TREE.bulbs.forEach(function (b, n) {
        var a = 0.5 + 0.5 * Math.sin(t * 2.6 - n * 0.55 + b.p * 0.3);
        sprite(GLOWS[b.c], b.x, b.y, 7 + a * 5, 0.45 + a * 0.55);
      });
      ctx.save();
      ctx.translate(0, sy);
      ctx.rotate(t * 0.12);
      ctx.globalAlpha = 0.5 * pulse;
      ctx.drawImage(RAYS, -110, -110, 220, 220);
      ctx.restore();
      sprite(WARM, 0, sy, 70 * pulse, 0.8);
      ctx.globalCompositeOperation = 'source-over';
      ctx.globalAlpha = 1;
      ctx.drawImage(STAR, -30, sy - 30, 60, 60);
      ctx.restore();
    }

    function drawWreath() {
      var R = L.wreath, gy = groundY(clamp(R.x, 0, W)) + 30, f0 = 0.9 + 0.06 * Math.sin(t * 7) + 0.04 * Math.sin(t * 17);
      ctx.save();
      ctx.translate(R.x, gy);
      ctx.scale(R.s, R.s);
      sprite(WARM, 0, -30, 260, 0.55 * f0);
      ctx.globalAlpha = 1;
      ctx.drawImage(WREATH[0], -190, -70, 380, 140);
      CANDLES.forEach(function (cd, n) {
        var top = 4 - cd.h, f = 0.88 + 0.08 * Math.sin(t * 9 + n * 1.7) + 0.05 * Math.sin(t * 23 + n);
        ctx.globalAlpha = 1;
        ctx.drawImage(CANDLE_IMG[n], cd.dx - 24, top - 8, 48, cd.h + 16);
        sprite(WARM, cd.dx, top - 16, 48 * f, 0.8 * f);
        ctx.globalAlpha = 1;
        flame(ctx, cd.dx, top - 5, 30 * f, Math.sin(t * 5 + n) * 1.2);
      });
      ctx.globalAlpha = 1;
      ctx.drawImage(WREATH[1], -190, -70, 380, 140);
      ctx.restore();
    }

    function drawProp(img, P, w, h, ax, ay) {
      if (!P) return;
      var gy = groundY(clamp(P.x, 0, W)) + 20;
      ctx.globalAlpha = 1;
      ctx.drawImage(img, P.x - ax * P.s, gy - ay * P.s, w * P.s, h * P.s);
    }

    function draw() {
      if (!backdrop) return;
      var i;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = 'source-over';
      ctx.drawImage(backdrop, ox, oy);
      ctx.setTransform(scale, 0, 0, scale, ox, oy);

      ctx.globalCompositeOperation = 'lighter';
      drawAurora();
      ctx.save();                                              // slow light rays behind the title
      ctx.translate(L.title.x, L.title.y);
      ctx.rotate(t * 0.025);
      ctx.globalAlpha = 0.11 + 0.035 * Math.sin(t * 0.8);
      var RR = narrow ? 520 : 780;
      ctx.drawImage(RAYS, -RR, -RR, RR * 2, RR * 2);
      ctx.restore();
      glints.forEach(function (g) {
        if (g.ground) return;
        var a = Math.pow(Math.max(0, Math.sin(t * g.w + g.p)), 8);
        if (a > 0.02) sprite(GLINT, g.x, g.y, g.s, a);
      });
      if (shoot) {
        var sa = Math.sin(shoot.life / shoot.max * Math.PI), tx = shoot.x - shoot.vx * 0.28, ty = shoot.y - shoot.vy * 0.28;
        var sg = ctx.createLinearGradient(shoot.x, shoot.y, tx, ty);
        sg.addColorStop(0, 'rgba(255,255,255,.95)');
        sg.addColorStop(1, 'rgba(160,200,255,0)');
        ctx.globalAlpha = sa;
        ctx.strokeStyle = sg;
        ctx.lineWidth = 2.2;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(shoot.x, shoot.y);
        ctx.lineTo(tx, ty);
        ctx.stroke();
        sprite(GLINT, shoot.x, shoot.y, 14, sa);
      }
      ctx.globalCompositeOperation = 'source-over';

      drawSnow(false);

      ctx.globalCompositeOperation = 'lighter';
      ctx.lineCap = 'round';
      flashes.forEach(function (f) {
        sprite(GLOWS[f.color], f.x, f.y, 300 * (1.25 - f.life), f.life / 0.32 * 0.6);
      });
      for (i = 0; i < CAP; i++) {
        if (P.life[i] <= 0) continue;
        var fade = P.life[i] / P.max[i], col = P.color[i], sz = P.size[i];
        ctx.globalAlpha = fade * fade * (2 - fade);
        ctx.strokeStyle = COLORS[col];
        ctx.lineWidth = sz;
        ctx.beginPath();
        ctx.moveTo(P.x[i], P.y[i]);
        ctx.lineTo(P.x[i] - P.vx[i] * 0.05, P.y[i] - P.vy[i] * 0.05);
        ctx.stroke();
        ctx.drawImage(GLOWS[col], P.x[i] - sz * 3.2, P.y[i] - sz * 3.2, sz * 6.4, sz * 6.4);
      }
      rockets.forEach(function (r) { sprite(GLOWS[GOLD], r.x, r.y, 9, 1); });
      ctx.globalCompositeOperation = 'source-over';

      drawPlane();

      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.globalAlpha = 1;
      ctx.drawImage(front, ox, oy);
      ctx.setTransform(scale, 0, 0, scale, ox, oy);

      drawProp(SNOWMAN, L.snowman, 220, 280, 110, 272);
      drawProp(GIFTS, L.gifts, 320, 220, 160, 214);
      drawWreath();
      drawTree();

      ctx.globalCompositeOperation = 'lighter';
      glints.forEach(function (g) {
        if (!g.ground) return;
        var a = Math.pow(Math.max(0, Math.sin(t * g.w + g.p)), 12);
        if (a > 0.02) sprite(GLINT, g.x, g.y, g.s, a);
      });
      ctx.globalCompositeOperation = 'source-over';

      drawSnow(true);
      ctx.globalAlpha = 1;
    }

    function frame(now) {
      raf = requestAnimationFrame(frame);
      var delta = now - last;
      if (delta < 22) return;
      last = now;
      update(Math.min(delta / 1000, 0.05));
      draw();
    }
    function play() {
      if (running || !backdrop || isStill() || !onScreen || document.hidden) return;
      running = true;
      last = performance.now();
      raf = requestAnimationFrame(frame);
    }
    function pause() {
      running = false;
      cancelAnimationFrame(raf);
    }
    function refit() {
      clearTimeout(timer);
      timer = setTimeout(function () { fit(); play(); }, 120);
    }

    if ('ResizeObserver' in window) new ResizeObserver(refit).observe(host);
    else window.addEventListener('resize', refit);
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (entries) {
        onScreen = entries[entries.length - 1].isIntersecting;
        if (onScreen) play(); else pause();
      }).observe(host);
    }
    document.addEventListener('visibilitychange', function () {
      if (document.hidden) pause(); else play();
    });
    var onMotion = function () { if (isStill()) { pause(); fit(); } else play(); };
    if (motion.addEventListener) motion.addEventListener('change', onMotion);

    Array.prototype.forEach.call(host.querySelectorAll('.xn-orn'), function (el) {
      function cheer() {
        if (!running) return;
        var body = el.querySelector('.xn-body') || el, b = body.getBoundingClientRect(), h = host.getBoundingClientRect();
        var dpr = canvas.width / h.width;
        sparkles.push([((b.left + b.width / 2 - h.left) * dpr - ox) / scale, ((b.top + b.height * 0.47 - h.top) * dpr - oy) / scale]);
      }
      el.addEventListener('pointerenter', cheer);
      el.addEventListener('focus', cheer);
    });

    fit();
    play();
  }

  function init() {
    var host = document.getElementById('xmas-float');
    if (!host) return;
    setYear(host);
    start(host);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();

</script>

<script src="https://www.youtube.com/iframe_api"></script>
<script src="/js/tcHomeVue/homePagemin.js"></script>
<script src="/js/tcHomeVue/instagram-section.js"></script>
<script src="/js/tcHolidays/recentsearch.js"></script>
<script src="/js/tcHolidays/holidays-main-banner.js"></script>
</html>