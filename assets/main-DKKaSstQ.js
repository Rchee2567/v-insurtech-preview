import{j as e,r as a,c as V}from"./client-CxrOw4nk.js";import{m as O,I as d,p as S,h as C,H as z,a as P,b as H,s as $,O as q,B as D}from"./OnlineExperience-CnaA0r7Z.js";import{p as F}from"./content-B-_cBUtF.js";function Z(){return e.jsxs("div",{className:"hero-visual devices-only-hero",children:[e.jsx("img",{className:"devices-only-hero-image",src:O("hero-devices.png"),alt:"ภาพประกอบหน้าจอระบบบริหารงานขายบนคอมพิวเตอร์ โน้ตบุ๊ก และมือถือ"}),e.jsx("span",{className:"visual-caption",children:"ภาพหน้าจอและตัวเลขสมมุติ"})]})}const I=Object.entries(F).map(([t,i])=>[t,i.filter(([n])=>n>=10&&(n<39||n>43))]).filter(([,t])=>t.length),A=I.reduce((t,[,i])=>t+i.length,0),G=[["basic","BASIC","ตัวแทนทั่วไป"],["professional","PROFESSIONAL","คนขายจด VAT"],["enterprise","ENTERPRISE","บริษัทโบรกเกอร์"]],T={1:["✓","ควรมี"],2:["○","เสริมตามความจำเป็น"],0:["−","ไม่รวมในแพ็กเกจพื้นฐาน"]};function Q(){return e.jsx("section",{id:"accounting-functions",className:"accounting-functions","aria-labelledby":"accounting-functions-heading",children:e.jsxs("div",{className:"wrap-content",children:[e.jsxs("header",{className:"accounting-functions-heading",children:[e.jsx("span",{className:"eyebrow",children:"ACCOUNTING & BUSINESS FUNCTIONS"}),e.jsxs("h2",{id:"accounting-functions-heading",children:["หมวดหมู่และรายการฟังก์ชัน",e.jsx("span",{children:"ระบบบัญชีธุรกิจประกันภัย"})]}),e.jsx("p",{children:"เปรียบเทียบรายการฟังก์ชันสำหรับผู้ใช้งานทั้ง 3 ประเภทได้ในตารางเดียว"}),e.jsxs("span",{className:"accounting-function-count",children:[e.jsx(d,{name:"grid"}),I.length," หมวดหมู่ · ",A," ฟังก์ชัน"]})]}),e.jsx("div",{className:"accounting-table-legend","aria-label":"คำอธิบายสัญลักษณ์",children:Object.entries(T).map(([t,[i,n]])=>e.jsxs("span",{children:[e.jsx("i",{className:`accounting-mark accounting-mark-${t}`,"aria-hidden":"true",children:i}),n]},t))}),e.jsx("p",{className:"accounting-table-hint",children:"เลื่อนตารางแนวนอนเพื่อดูครบทุกแพ็กเกจ"}),e.jsx("div",{className:"accounting-table-scroll",tabIndex:0,role:"region","aria-label":"ตารางเปรียบเทียบฟังก์ชันระบบบัญชี",children:e.jsxs("table",{className:"accounting-table",children:[e.jsxs("caption",{className:"accounting-table-caption",children:["เปรียบเทียบ ",A," ฟังก์ชัน แบ่งเป็น ",I.length," หมวดหมู่"]}),e.jsxs("colgroup",{children:[e.jsx("col",{className:"accounting-name-column"}),G.map(([t])=>e.jsx("col",{},t))]}),e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsxs("th",{scope:"col",className:"accounting-table-title",children:[e.jsx("small",{children:"หมวดหมู่ฟังก์ชันและรายการใช้งาน"}),e.jsx("strong",{children:"รายการฟังก์ชัน"})]}),G.map(([t,i,n])=>e.jsx("th",{scope:"col",children:e.jsxs("div",{className:`accounting-plan accounting-plan-${t}`,children:[e.jsx("small",{children:i}),e.jsx("strong",{children:n}),e.jsx("span",{children:"ค่าบริการ: ยังไม่ระบุ"})]})},t))]})}),I.map(([t,i])=>e.jsxs("tbody",{children:[e.jsx("tr",{className:"accounting-function-category",children:e.jsxs("th",{colSpan:4,scope:"rowgroup",children:[t,e.jsxs("span",{children:[i.length," รายการ"]})]})}),i.map(([n,r,s])=>e.jsxs("tr",{"data-function-id":n,children:[e.jsxs("th",{scope:"row",children:[e.jsx("span",{className:"accounting-function-number",children:n}),e.jsx("span",{children:r})]}),[...s].map((x,u)=>e.jsx("td",{children:e.jsx("span",{role:"img",className:`accounting-mark accounting-mark-${x}`,"aria-label":T[x][1],children:T[x][0]})},u))]},n))]},t))]})}),e.jsx("p",{className:"accounting-functions-note",children:"รายการและสัญลักษณ์อ้างอิงจากตาราง 57 ฟังก์ชันเดิม เป็นข้อเสนอการจัดฟังก์ชัน ขอบเขตและสิทธิ์การใช้งานจริงยืนยันตามบริการที่ตกลง"})]})})}const _=`<svg aria-hidden="true" viewBox="0 0 160 150" fill="none" xmlns="http://www.w3.org/2000/svg" >
              <defs>
                <linearGradient id="header-offline-srvBody1" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stop-color="#1e293b" />
                  <stop offset="100%" stop-color="#0f172a" />
                </linearGradient>
                <linearGradient id="header-offline-shieldGrad" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stop-color="#38bdf8" />
                  <stop offset="100%" stop-color="#1d4ed8" />
                </linearGradient>
              </defs>
              
              <rect x="20" y="32" width="42" height="92" rx="6" fill="url(#header-offline-srvBody1)" stroke="#475569" stroke-width="1.5" />
              <rect x="27" y="44" width="28" height="5" rx="2" fill="#334155" />
              <rect x="27" y="54" width="28" height="5" rx="2" fill="#334155" />
              <rect x="27" y="64" width="28" height="5" rx="2" fill="#334155" />
              <circle cx="31" cy="80" r="2.2" fill="#38bdf8" class="led-1" />
              <circle cx="39" cy="80" r="2.2" fill="#22c55e" class="led-2" />

              
              <rect x="52" y="18" width="54" height="110" rx="8" fill="url(#header-offline-srvBody1)" stroke="#60a5fa" stroke-width="1.8" />
              <rect x="61" y="32" width="36" height="7" rx="2.5" fill="#1e3a8a" />
              <rect x="61" y="45" width="36" height="7" rx="2.5" fill="#1e3a8a" />
              <rect x="61" y="58" width="36" height="7" rx="2.5" fill="#1e3a8a" />
              <rect x="61" y="71" width="36" height="7" rx="2.5" fill="#1e3a8a" />
              
              <circle cx="66" cy="92" r="2.6" fill="#38bdf8" class="led-2" />
              <circle cx="76" cy="92" r="2.6" fill="#38bdf8" class="led-1" />
              <circle cx="86" cy="92" r="2.6" fill="#22c55e" class="led-3" />
              <rect x="61" y="106" width="36" height="10" rx="3" fill="#0f172a" stroke="#334155" stroke-width="1" />

              
              <g transform="translate(88, 66)">
                <path d="M28 4L52 14V34C52 50 41 63 28 69C15 63 4 50 4 34V14L28 4Z" fill="url(#header-offline-shieldGrad)" stroke="#bae6fd" stroke-width="2" />
                <path d="M28 11L45 18V33C45 45 37 55 28 60C19 55 11 45 11 33V18L28 11Z" fill="#0f172a" fill-opacity="0.25" />
                
                <rect x="19" y="32" width="18" height="15" rx="3" fill="#ffffff" />
                <path d="M22.5 32V27C22.5 23.96 24.96 21.5 28 21.5C31.04 21.5 33.5 23.96 33.5 27V32" stroke="#ffffff" stroke-width="3" stroke-linecap="round" />
                <circle cx="28" cy="39" r="2" fill="#1d4ed8" />
              </g>
            </svg>`,W=`<svg aria-hidden="true" viewBox="0 0 160 150" fill="none" xmlns="http://www.w3.org/2000/svg" >
              <defs>
                <linearGradient id="header-online-cloudGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stop-color="#ffffff" />
                  <stop offset="100%" stop-color="#bae6fd" />
                </linearGradient>
                <linearGradient id="header-online-dbGrad" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stop-color="#1d4ed8" />
                  <stop offset="50%" stop-color="#38bdf8" />
                  <stop offset="100%" stop-color="#1e40af" />
                </linearGradient>
              </defs>
              
              <path d="M44 68H120C132.15 68 142 58.6 142 47C142 36.2 133.5 27.3 122.6 26.2C118.4 13.8 106.7 5 93 5C76.6 5 63.1 17.6 61.7 33.6C60.2 33.2 58.6 33 57 33C43.2 33 32 43.8 32 57C32 63.1 37.4 68 44 68Z" fill="url(#header-online-cloudGrad)" />
              
              <path d="M72 74V92M72 74L66 80M72 74L78 80" stroke="#e0f2fe" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" />
              <path d="M98 92V74M98 92L92 86M98 92L104 86" stroke="#bae6fd" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" />
              
              <g transform="translate(54, 96)">
                <path d="M0 10V36C0 41.5 14.3 46 32 46C49.7 46 64 41.5 64 36V10H0Z" fill="url(#header-online-dbGrad)" />
                <ellipse cx="32" cy="10" rx="32" ry="10" fill="#7dd3fc" stroke="#e0f2fe" stroke-width="1.5" />
                <path d="M0 23C0 28.5 14.3 33 32 33C49.7 33 64 28.5 64 23" stroke="#bae6fd" stroke-width="1.5" fill="none" opacity="0.7" />
              </g>
            </svg>`,K=`<svg aria-hidden="true" viewBox="0 0 165 150" fill="none" xmlns="http://www.w3.org/2000/svg" >
              <defs>
                <linearGradient id="header-hybrid-hybSrv" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stop-color="#1e1b4b" />
                  <stop offset="100%" stop-color="#0f172a" />
                </linearGradient>
                <linearGradient id="header-hybrid-syncArc1" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stop-color="#38bdf8" />
                  <stop offset="100%" stop-color="#c084fc" />
                </linearGradient>
              </defs>
              
              <g class="spin-slow" style="transform-origin: 84px 76px;">
                <path d="M46 42A48 48 0 0 1 128 52" stroke="url(#header-hybrid-syncArc1)" stroke-width="5" stroke-linecap="round" />
                <polygon points="131,56 121,49 133,44" fill="#c084fc" />
                <path d="M120 112A48 48 0 0 1 42 104" stroke="url(#header-hybrid-syncArc1)" stroke-width="5" stroke-linecap="round" />
                <polygon points="39,100 49,107 37,112" fill="#38bdf8" />
              </g>

              
              <rect x="18" y="42" width="44" height="72" rx="6" fill="url(#header-hybrid-hybSrv)" stroke="#a78bfa" stroke-width="1.6" />
              <rect x="25" y="54" width="30" height="5" rx="2" fill="#4c1d95" />
              <rect x="25" y="64" width="30" height="5" rx="2" fill="#4c1d95" />
              <rect x="25" y="74" width="30" height="5" rx="2" fill="#4c1d95" />
              <circle cx="30" cy="94" r="2.4" fill="#38bdf8" class="led-1" />
              <circle cx="39" cy="94" r="2.4" fill="#c084fc" class="led-2" />

              
              <path d="M84 106H142C150.8 106 158 99.1 158 90.5C158 82.6 151.8 76 143.8 75.2C140.7 66.2 132.1 59.8 122 59.8C110 59.8 100.1 69 99 80.7C97.9 80.4 96.7 80.3 95.5 80.3C85.4 80.3 77.2 88.2 77.2 97.9C77.2 102.4 80.3 106 84 106Z" fill="#ffffff" fill-opacity="0.96" />
            </svg>`,Y=`<svg aria-hidden="true" viewBox="0 0 800 370"  xmlns="http://www.w3.org/2000/svg">
              <defs>
                <radialGradient id="domeGlow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stop-color="#3b82f6" stop-opacity="0.22" />
                  <stop offset="80%" stop-color="#1d4ed8" stop-opacity="0.06" />
                  <stop offset="100%" stop-color="#1d4ed8" stop-opacity="0" />
                </radialGradient>
                <filter id="glowBlue" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="3.5" result="blur" />
                  <feComposite in="SourceGraphic" in2="blur" operator="over" />
                </filter>
              </defs>

              
              <g stroke="#1e293b" stroke-width="1" opacity="0.6">
                <line x1="0" y1="74" x2="800" y2="74" />
                <line x1="0" y1="148" x2="800" y2="148" />
                <line x1="0" y1="222" x2="800" y2="222" />
                <line x1="0" y1="296" x2="800" y2="296" />
                <line x1="160" y1="0" x2="160" y2="370" />
                <line x1="320" y1="0" x2="320" y2="370" />
                <line x1="480" y1="0" x2="480" y2="370" />
                <line x1="640" y1="0" x2="640" y2="370" />
              </g>

              
              <g id="offlineDomeGroup">
                <ellipse cx="325" cy="195" rx="265" ry="152" fill="url(#domeGlow)" />
                <ellipse id="offlineDomeRipple" cx="325" cy="195" rx="265" ry="152" fill="none" stroke="#38bdf8" stroke-width="2" opacity="0" />
                <ellipse id="offlineDomeBorder" cx="325" cy="195" rx="265" ry="152" fill="none" stroke="#38bdf8" stroke-width="2.5" stroke-dasharray="10 6" opacity="0.85" />
                <rect x="215" y="32" width="220" height="24" rx="12" fill="#0f2942" stroke="#38bdf8" stroke-width="1.2" />
                <text x="325" y="48" text-anchor="middle" fill="#bae6fd" font-size="11.5" font-weight="600">🛡 เครือข่ายภายในองค์กร (Local LAN)</text>
              </g>

              
              <g id="offlineInternetGroup" transform="translate(650, 140)">
                
                <line id="offlineExtLine" x1="-60" y1="50" x2="18" y2="50" stroke="#64748b" stroke-width="2.5" stroke-dasharray="6 6" />
                
                <circle id="offlineGlobeBg" cx="62" cy="50" r="40" fill="#1e293b" stroke="#64748b" stroke-width="2.5" />
                <ellipse cx="62" cy="50" rx="18" ry="38" fill="none" stroke="#94a3b8" stroke-width="1.5" />
                <line x1="24" y1="50" x2="100" y2="50" stroke="#94a3b8" stroke-width="1.5" />
                <line x1="32" y1="32" x2="92" y2="32" stroke="#94a3b8" stroke-width="1.2" />
                <line x1="32" y1="68" x2="92" y2="68" stroke="#94a3b8" stroke-width="1.2" />
                <text x="62" y="112" text-anchor="middle" fill="#94a3b8" font-size="12" font-weight="500">อินเทอร์เน็ตภายนอก</text>
                <text id="offlineNetStateLabel" x="62" y="130" text-anchor="middle" fill="#64748b" font-size="11">(ไม่จำเป็นต้องเชื่อมต่อ)</text>

                
                <g id="offlineOutageMark" class="hidden">
                  <circle cx="62" cy="50" r="42" fill="#ef4444" fill-opacity="0.22" stroke="#ef4444" stroke-width="3" />
                  <line x1="42" y1="30" x2="82" y2="70" stroke="#ef4444" stroke-width="5" stroke-linecap="round" />
                  <line x1="82" y1="30" x2="42" y2="70" stroke="#ef4444" stroke-width="5" stroke-linecap="round" />
                  <rect x="6" y="-22" width="112" height="24" rx="12" fill="#dc2626" />
                  <text x="62" y="-6" text-anchor="middle" fill="#ffffff" font-size="11" font-weight="600">⚠ อินเทอร์เน็ตล่ม!</text>
                </g>
              </g>

              
              <g id="offlineLanLines">
                
                <path id="lanPath1" d="M 160 120 L 250 120 L 250 185 L 355 185" fill="none" stroke="#38bdf8" stroke-width="3" class="flow-line" />
                
                <path id="lanPath2" d="M 160 205 L 355 205" fill="none" stroke="#38bdf8" stroke-width="3" class="flow-line" />
                
                <path id="lanPath3" d="M 160 285 L 250 285 L 250 225 L 355 225" fill="none" stroke="#38bdf8" stroke-width="3" class="flow-line" />
              </g>

              
              <g filter="url(#glowBlue)">
                <circle r="5" fill="#7dd3fc" class="offline-packet">
                  <animateMotion dur="2s" repeatCount="indefinite" path="M 160 120 L 250 120 L 250 185 L 355 185" />
                </circle>
                <circle r="5" fill="#38bdf8" class="offline-packet">
                  <animateMotion dur="1.7s" repeatCount="indefinite" path="M 355 205 L 160 205" />
                </circle>
                <circle r="5" fill="#7dd3fc" class="offline-packet">
                  <animateMotion dur="2.2s" repeatCount="indefinite" path="M 160 285 L 250 285 L 250 225 L 355 225" />
                </circle>
              </g>

              
              
              <g transform="translate(102, 92)">
                <rect x="0" y="0" width="58" height="40" rx="6" fill="#1e293b" stroke="#60a5fa" stroke-width="2" />
                <rect x="6" y="6" width="46" height="26" rx="3" fill="#0f172a" />
                <rect x="11" y="12" width="22" height="3" rx="1.5" fill="#38bdf8" />
                <rect x="11" y="19" width="34" height="3" rx="1.5" fill="#475569" />
                <rect x="22" y="40" width="14" height="6" fill="#475569" />
                <rect x="14" y="46" width="30" height="3" rx="1.5" fill="#64748b" />
                <text x="29" y="63" text-anchor="middle" fill="#cbd5e1" font-size="10.5">ฝ่ายรับประกัน</text>
              </g>
              
              <g transform="translate(102, 178)">
                <rect x="0" y="0" width="58" height="40" rx="6" fill="#1e293b" stroke="#60a5fa" stroke-width="2" />
                <rect x="6" y="6" width="46" height="26" rx="3" fill="#0f172a" />
                <rect x="11" y="12" width="28" height="3" rx="1.5" fill="#38bdf8" />
                <rect x="11" y="19" width="20" height="3" rx="1.5" fill="#475569" />
                <rect x="22" y="40" width="14" height="6" fill="#475569" />
                <rect x="14" y="46" width="30" height="3" rx="1.5" fill="#64748b" />
                <text x="29" y="63" text-anchor="middle" fill="#cbd5e1" font-size="10.5">ฝ่ายสินไหม</text>
              </g>
              
              <g transform="translate(102, 260)">
                <rect x="0" y="0" width="58" height="40" rx="6" fill="#1e293b" stroke="#60a5fa" stroke-width="2" />
                <rect x="6" y="6" width="46" height="26" rx="3" fill="#0f172a" />
                <rect x="11" y="12" width="32" height="3" rx="1.5" fill="#38bdf8" />
                <rect x="11" y="19" width="24" height="3" rx="1.5" fill="#475569" />
                <rect x="22" y="40" width="14" height="6" fill="#475569" />
                <rect x="14" y="46" width="30" height="3" rx="1.5" fill="#64748b" />
                <text x="29" y="63" text-anchor="middle" fill="#cbd5e1" font-size="10.5">ฝ่ายบัญชี</text>
              </g>

              
              <g transform="translate(360, 118)">
                <rect x="0" y="0" width="96" height="154" rx="12" fill="#0f172a" stroke="#38bdf8" stroke-width="2.2" />
                
                <rect x="12" y="16" width="72" height="18" rx="4" fill="#1e293b" stroke="#334155" />
                <circle cx="22" cy="25" r="3" fill="#22c55e" class="led-1" />
                <circle cx="32" cy="25" r="3" fill="#38bdf8" class="led-2" />
                <rect x="44" y="23" width="32" height="4" rx="2" fill="#334155" />

                <rect x="12" y="44" width="72" height="18" rx="4" fill="#1e293b" stroke="#334155" />
                <circle cx="22" cy="53" r="3" fill="#22c55e" class="led-2" />
                <circle cx="32" cy="53" r="3" fill="#38bdf8" class="led-3" />
                <rect x="44" y="51" width="32" height="4" rx="2" fill="#334155" />

                <rect x="12" y="72" width="72" height="18" rx="4" fill="#1e293b" stroke="#334155" />
                <circle cx="22" cy="81" r="3" fill="#38bdf8" class="led-1" />
                <circle cx="32" cy="81" r="3" fill="#22c55e" class="led-3" />
                <rect x="44" y="79" width="32" height="4" rx="2" fill="#334155" />

                <rect x="12" y="100" width="72" height="18" rx="4" fill="#1e293b" stroke="#334155" />
                <circle cx="22" cy="109" r="3" fill="#22c55e" class="led-3" />
                <rect x="44" y="107" width="32" height="4" rx="2" fill="#334155" />

                <text x="48" y="140" text-anchor="middle" fill="#e2e8f0" font-size="11.5" font-weight="600">Local Server</text>

                
                <g transform="translate(72, -16)">
                  <path d="M24 2L44 10V26C44 39 35 49 24 54C13 49 4 39 4 26V10L24 2Z" fill="#2563eb" stroke="#93c5fd" stroke-width="2" />
                  <rect x="17" y="24" width="14" height="12" rx="2.5" fill="#ffffff" />
                  <path d="M20 24V20C20 17.8 21.8 16 24 16C26.2 16 28 17.8 28 20V24" stroke="#ffffff" stroke-width="2.5" stroke-linecap="round" />
                </g>
              </g>
            </svg>`,J=`<svg aria-hidden="true" viewBox="0 0 800 370"  xmlns="http://www.w3.org/2000/svg">
              <defs>
                <linearGradient id="stageCloudGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stop-color="#ffffff" />
                  <stop offset="100%" stop-color="#bae6fd" />
                </linearGradient>
                <filter id="glowCyan" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="3.5" result="blur" />
                  <feComposite in="SourceGraphic" in2="blur" operator="over" />
                </filter>
              </defs>

              
              <circle cx="400" cy="100" r="68" fill="none" stroke="#22d3ee" stroke-width="1.8" class="cloud-wave-1" />
              <circle cx="400" cy="100" r="68" fill="none" stroke="#38bdf8" stroke-width="1.8" class="cloud-wave-2" />

              
              <g id="onlineStreams">
                <path d="M 350 140 Q 250 185 165 245" fill="none" stroke="#22d3ee" stroke-width="3" class="flow-line" />
                <path d="M 400 155 L 400 245" fill="none" stroke="#22d3ee" stroke-width="3" class="flow-line" />
                <path d="M 450 140 Q 550 185 635 245" fill="none" stroke="#22d3ee" stroke-width="3" class="flow-line" />
              </g>

              
              <g filter="url(#glowCyan)">
                <circle r="5" fill="#67e8f9">
                  <animateMotion dur="1.8s" repeatCount="indefinite" path="M 350 140 Q 250 185 165 245" />
                </circle>
                <circle r="4.5" fill="#ffffff">
                  <animateMotion dur="2.1s" repeatCount="indefinite" path="M 165 245 Q 250 185 350 140" />
                </circle>
                <circle r="5" fill="#67e8f9">
                  <animateMotion dur="1.5s" repeatCount="indefinite" path="M 400 155 L 400 245" />
                </circle>
                <circle r="4.5" fill="#ffffff">
                  <animateMotion dur="1.9s" repeatCount="indefinite" path="M 400 245 L 400 155" />
                </circle>
                <circle r="5" fill="#67e8f9">
                  <animateMotion dur="1.8s" repeatCount="indefinite" path="M 450 140 Q 550 185 635 245" />
                </circle>
                <circle r="4.5" fill="#ffffff">
                  <animateMotion dur="2.2s" repeatCount="indefinite" path="M 635 245 Q 550 185 450 140" />
                </circle>
              </g>

              
              <g class="float-slow">
                <path d="M335 120H468C485 120 499 107 499 90.5C499 75.3 487 62.8 471.5 61.3C465.5 43.8 449 31 429.5 31C406.3 31 387.2 48.8 385.2 71.5C383 71 380.8 70.7 378.5 70.7C359 70.7 343.2 86 343.2 104.5C343.2 113.1 339.5 120 335 120Z" fill="url(#stageCloudGrad)" />
                
                <g transform="translate(384, 72)">
                  <path d="M0 7V28C0 32 10 35 22 35C34 35 44 32 44 28V7H0Z" fill="#0284c7" />
                  <ellipse cx="22" cy="7" rx="22" ry="7" fill="#38bdf8" stroke="#e0f2fe" stroke-width="1.2" />
                  <path d="M0 17C0 21 10 24 22 24C34 24 44 21 44 17" stroke="#bae6fd" stroke-width="1.2" fill="none" />
                </g>

                
                <g id="onlineUpdateGear" class="hidden" transform="translate(465, 36)">
                  <circle cx="18" cy="18" r="18" fill="#10b981" stroke="#a7f3d0" stroke-width="2" />
                  <g class="spin-fast" style="transform-origin: 18px 18px;">
                    <circle cx="18" cy="18" r="6" fill="none" stroke="#ffffff" stroke-width="3" />
                    <path d="M18 7V11M18 25V29M7 18H11M25 18H29M10.5 10.5L13.5 13.5M22.5 22.5L25.5 25.5M25.5 10.5L22.5 13.5M13.5 22.5L10.5 25.5" stroke="#ffffff" stroke-width="2.5" stroke-linecap="round" />
                  </g>
                </g>
              </g>
              <text x="400" y="144" text-anchor="middle" fill="#67e8f9" font-size="12" font-weight="600">Cloud Server (ตัวอย่าง)</text>

              
              <g transform="translate(115, 248)">
                <rect x="10" y="0" width="80" height="52" rx="6" fill="#1e293b" stroke="#22d3ee" stroke-width="2" />
                <rect x="16" y="6" width="68" height="40" rx="3" fill="#0f172a" />
                <rect x="22" y="14" width="36" height="4" rx="2" fill="#22d3ee" />
                <rect x="22" y="23" width="52" height="4" rx="2" fill="#334155" />
                <rect x="22" y="32" width="40" height="4" rx="2" fill="#334155" />
                <path d="M2 52H98L92 60H8L2 52Z" fill="#64748b" />
                <text x="50" y="80" text-anchor="middle" fill="#e2e8f0" font-size="12" font-weight="600">สำนักงานใหญ่</text>
                <text x="50" y="96" text-anchor="middle" fill="#94a3b8" font-size="10.5">Laptop / PC</text>
                
                <g class="online-updated-badge hidden" transform="translate(56, -14)">
                  <rect x="0" y="0" width="76" height="22" rx="11" fill="#10b981" />
                  <text x="38" y="15" text-anchor="middle" fill="#ffffff" font-size="10.5" font-weight="600">Updated ✓</text>
                </g>
              </g>

              
              <g transform="translate(362, 248)">
                <rect x="0" y="0" width="76" height="58" rx="8" fill="#1e293b" stroke="#22d3ee" stroke-width="2" />
                <rect x="7" y="6" width="62" height="46" rx="3" fill="#0f172a" />
                <rect x="14" y="14" width="32" height="4" rx="2" fill="#38bdf8" />
                <rect x="14" y="24" width="46" height="4" rx="2" fill="#334155" />
                <rect x="14" y="34" width="38" height="4" rx="2" fill="#334155" />
                <text x="38" y="80" text-anchor="middle" fill="#e2e8f0" font-size="12" font-weight="600">ตัวแทนภาคสนาม</text>
                <text x="38" y="96" text-anchor="middle" fill="#94a3b8" font-size="10.5">Tablet / iPad</text>
                
                <g class="online-updated-badge hidden" transform="translate(36, -14)">
                  <rect x="0" y="0" width="76" height="22" rx="11" fill="#10b981" />
                  <text x="38" y="15" text-anchor="middle" fill="#ffffff" font-size="10.5" font-weight="600">Updated ✓</text>
                </g>
              </g>

              
              <g transform="translate(612, 244)">
                <rect x="8" y="0" width="40" height="64" rx="8" fill="#1e293b" stroke="#22d3ee" stroke-width="2" />
                <rect x="13" y="7" width="30" height="46" rx="3" fill="#0f172a" />
                <rect x="17" y="15" width="20" height="4" rx="2" fill="#22d3ee" />
                <rect x="17" y="24" width="22" height="4" rx="2" fill="#334155" />
                <rect x="17" y="33" width="16" height="4" rx="2" fill="#334155" />
                <circle cx="28" cy="58" r="2" fill="#64748b" />
                <text x="28" y="84" text-anchor="middle" fill="#e2e8f0" font-size="12" font-weight="600">ผู้บริหาร / มือถือ</text>
                <text x="28" y="100" text-anchor="middle" fill="#94a3b8" font-size="10.5">Smartphone</text>
                
                <g class="online-updated-badge hidden" transform="translate(18, -12)">
                  <rect x="0" y="0" width="76" height="22" rx="11" fill="#10b981" />
                  <text x="38" y="15" text-anchor="middle" fill="#ffffff" font-size="10.5" font-weight="600">Updated ✓</text>
                </g>
              </g>
            </svg>`,X=`<svg aria-hidden="true" viewBox="0 0 800 370"  xmlns="http://www.w3.org/2000/svg">
              <defs>
                <filter id="glowPurple" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="3.5" result="blur" />
                  <feComposite in="SourceGraphic" in2="blur" operator="over" />
                </filter>
              </defs>

              
              <g>
                <rect x="24" y="34" width="290" height="302" rx="18" fill="#1e293b" fill-opacity="0.45" stroke="#6366f1" stroke-width="2" stroke-dasharray="8 5" />
                <rect x="74" y="22" width="190" height="24" rx="12" fill="#312e81" stroke="#818cf8" stroke-width="1.2" />
                <text x="169" y="38" text-anchor="middle" fill="#e0e7ff" font-size="11" font-weight="600">🏢 โซนภายในองค์กร (Local)</text>

                
                <path d="M 110 135 L 185 170" fill="none" stroke="#38bdf8" stroke-width="2.5" class="flow-line" />
                <path d="M 110 245 L 185 210" fill="none" stroke="#38bdf8" stroke-width="2.5" class="flow-line" />
                <circle r="4" fill="#7dd3fc">
                  <animateMotion dur="1.5s" repeatCount="indefinite" path="M 110 135 L 185 170" />
                </circle>
                <circle r="4" fill="#7dd3fc">
                  <animateMotion dur="1.7s" repeatCount="indefinite" path="M 110 245 L 185 210" />
                </circle>

                
                <g transform="translate(52, 108)">
                  <rect x="0" y="0" width="54" height="36" rx="5" fill="#0f172a" stroke="#818cf8" stroke-width="1.8" />
                  <rect x="6" y="6" width="42" height="22" rx="2" fill="#1e293b" />
                  <rect x="18" y="36" width="18" height="5" fill="#475569" />
                  <text x="27" y="56" text-anchor="middle" fill="#cbd5e1" font-size="10">PC ออฟฟิศ 1</text>
                </g>
                
                <g transform="translate(52, 222)">
                  <rect x="0" y="0" width="54" height="36" rx="5" fill="#0f172a" stroke="#818cf8" stroke-width="1.8" />
                  <rect x="6" y="6" width="42" height="22" rx="2" fill="#1e293b" />
                  <rect x="18" y="36" width="18" height="5" fill="#475569" />
                  <text x="27" y="56" text-anchor="middle" fill="#cbd5e1" font-size="10">PC ออฟฟิศ 2</text>
                </g>

                
                <g transform="translate(190, 128)">
                  <rect x="0" y="0" width="84" height="122" rx="10" fill="#0f172a" stroke="#818cf8" stroke-width="2" />
                  <rect x="12" y="16" width="60" height="14" rx="3" fill="#1e1b4b" />
                  <circle cx="20" cy="23" r="2.5" fill="#22c55e" class="led-1" />
                  <rect x="12" y="38" width="60" height="14" rx="3" fill="#1e1b4b" />
                  <circle cx="20" cy="45" r="2.5" fill="#38bdf8" class="led-2" />
                  <rect x="12" y="60" width="60" height="14" rx="3" fill="#1e1b4b" />
                  <circle cx="20" cy="67" r="2.5" fill="#a78bfa" class="led-3" />
                  <text x="42" y="102" text-anchor="middle" fill="#e0e7ff" font-size="10.5" font-weight="600">Local Server</text>
                </g>
              </g>

              
              <g id="hybridBridgeGroup">
                <line id="hybridBridgeLineTop" x1="274" y1="175" x2="526" y2="175" stroke="#c084fc" stroke-width="3.5" class="flow-line" />
                <line id="hybridBridgeLineBot" x1="526" y1="205" x2="274" y2="205" stroke="#38bdf8" stroke-width="3.5" class="flow-line" />

                
                <g id="hybridSyncPackets" filter="url(#glowPurple)">
                  <circle r="5.5" fill="#e879f9">
                    <animateMotion dur="1.4s" repeatCount="indefinite" path="M 274 175 L 526 175" />
                  </circle>
                  <circle r="5.5" fill="#38bdf8">
                    <animateMotion dur="1.6s" repeatCount="indefinite" path="M 526 205 L 274 205" />
                  </circle>
                </g>

                
                <g transform="translate(366, 156)">
                  <circle id="hybridSyncCircle" cx="34" cy="34" r="30" fill="#1e1b4b" stroke="#c084fc" stroke-width="2.5" />
                  <g id="hybridSyncIcon" class="spin-slow" style="transform-origin: 34px 34px;">
                    <path d="M22 26A14 14 0 0 1 46 26" fill="none" stroke="#38bdf8" stroke-width="3" stroke-linecap="round" />
                    <polygon points="48,28 42,24 47,21" fill="#38bdf8" />
                    <path d="M46 42A14 14 0 0 1 22 42" fill="none" stroke="#e879f9" stroke-width="3" stroke-linecap="round" />
                    <polygon points="20,40 26,44 21,47" fill="#e879f9" />
                  </g>
                </g>

                
                <g id="hybridBridgeBadge" transform="translate(322, 232)">
                  <rect id="hybridBridgeBadgeBg" x="0" y="0" width="156" height="26" rx="13" fill="#4c1d95" stroke="#c084fc" stroke-width="1.2" />
                  <text id="hybridBridgeBadgeText" x="78" y="17" text-anchor="middle" fill="#ffffff" font-size="11" font-weight="600">🔄 Real-time Sync</text>
                </g>
              </g>

              
              <g>
                <rect x="486" y="34" width="290" height="302" rx="18" fill="#1e293b" fill-opacity="0.45" stroke="#a855f7" stroke-width="2" stroke-dasharray="8 5" />
                <rect x="536" y="22" width="190" height="24" rx="12" fill="#581c87" stroke="#d8b4fe" stroke-width="1.2" />
                <text x="631" y="38" text-anchor="middle" fill="#f3e8ff" font-size="11" font-weight="600">☁️ โซนออนไลน์ (Cloud)</text>

                
                <g transform="translate(520, 140)" class="float-slow">
                  <path d="M10 66H92C102 66 110 58 110 48C110 39 103 31.5 94 30.5C90.5 20 80.5 12 69 12C55 12 43.5 22.8 42.2 36.5C41 36.2 39.5 36 38 36C26 36 16.5 45.2 16.5 56.5C16.5 61.5 13 66 10 66Z" fill="#f8fafc" />
                  <text x="60" y="52" text-anchor="middle" fill="#4c1d95" font-size="11.5" font-weight="700">CLOUD</text>
                </g>

                
                <path id="hybridCloudLine1" d="M 630 175 L 690 135" fill="none" stroke="#c084fc" stroke-width="2.5" class="flow-line" />
                <path id="hybridCloudLine2" d="M 630 205 L 690 245" fill="none" stroke="#c084fc" stroke-width="2.5" class="flow-line" />

                
                <g transform="translate(696, 102)">
                  <rect x="6" y="0" width="34" height="54" rx="6" fill="#0f172a" stroke="#c084fc" stroke-width="1.8" />
                  <rect x="11" y="6" width="24" height="38" rx="2" fill="#1e293b" />
                  <text x="23" y="70" text-anchor="middle" fill="#e9d5ff" font-size="10">มือถือตัวแทน</text>
                </g>
                
                <g transform="translate(690, 224)">
                  <rect x="0" y="0" width="54" height="40" rx="6" fill="#0f172a" stroke="#c084fc" stroke-width="1.8" />
                  <rect x="5" y="5" width="44" height="30" rx="2" fill="#1e293b" />
                  <text x="27" y="56" text-anchor="middle" fill="#e9d5ff" font-size="10">สาขา / ภายนอก</text>
                </g>
              </g>
            </svg>`,ee={offline:_,online:W,hybrid:K},te={offline:Y,online:J,hybrid:X},E={offline:["ระบบออฟไลน์","จำลองการรับส่งข้อมูลผ่านเซิร์ฟเวอร์ภายในองค์กร เฉพาะฟังก์ชันที่รองรับการทำงานออฟไลน์"],online:["ระบบออนไลน์","จำลองการเชื่อมต่ออุปกรณ์ที่รองรับกับ Cloud และการส่งอัปเดตจากส่วนกลาง"],hybrid:["ระบบผสมผสาน","จำลอง Local + Cloud การพักคิวเมื่อเน็ตขัดข้อง และการซิงค์เมื่อกลับมาเชื่อมต่อ"]};function ne(){const[t,i]=a.useState(()=>matchMedia("(prefers-reduced-motion: reduce)").matches);return a.useEffect(()=>{const n=matchMedia("(prefers-reduced-motion: reduce)"),r=()=>i(n.matches);return n.addEventListener("change",r),()=>n.removeEventListener("change",r)},[]),t}function ie({type:t,label:i}){return e.jsx("div",{className:"install-header-vector",role:"img","aria-label":i,dangerouslySetInnerHTML:{__html:ee[t]}})}function se({type:t,outage:i,updateState:n,mode:r,progress:s,paused:x,reduced:u}){const g=a.useRef(null);return a.useEffect(()=>{const y=g.current,b=y.querySelector("svg"),c=h=>y.querySelector(`#${h}`),m=(h,j,v)=>c(h)?.setAttribute(j,String(v)),w=(h,j)=>{const v=c(h);v&&(v.textContent=j)};if(t==="offline"){c("offlineOutageMark").classList.toggle("hidden",!i),m("offlineDomeBorder","stroke",i?"#10b981":"#38bdf8"),m("offlineDomeRipple","opacity",i?".9":"0"),c("offlineDomeRipple").classList.toggle("shield-ripple",i),w("offlineNetStateLabel",i?"(ขาดการเชื่อมต่อ)":"(ฟังก์ชันภายในที่รองรับ)"),m("offlineNetStateLabel","fill",i?"#f87171":"#94a3b8");for(const h of["lanPath1","lanPath2","lanPath3"])m(h,"stroke",i?"#10b981":"#38bdf8");y.querySelectorAll(".offline-packet").forEach(h=>h.setAttribute("fill",i?"#34d399":"#7dd3fc"))}if(t==="online"&&(c("onlineUpdateGear").classList.toggle("hidden",n!=="updating"),y.querySelectorAll(".online-updated-badge").forEach(h=>{h.classList.toggle("hidden",n!=="complete"),h.classList.toggle("pop-in",n==="complete")})),t==="hybrid"){const h=r==="failover",j=r==="resync"&&s<100;for(const v of["hybridBridgeLineTop","hybridBridgeLineBot"])c(v).setAttribute("class",h?"flow-line flow-paused":j?"flow-line-fast":"flow-line");c("hybridSyncPackets").style.display=h?"none":"inline",c("hybridSyncIcon").setAttribute("class",h?"spin-slow spin-paused":j?"spin-fast":"spin-slow"),m("hybridSyncCircle","stroke",h?"#f59e0b":j?"#22d3ee":"#c084fc"),m("hybridBridgeBadgeBg","fill",h?"#92400e":j?"#0e7490":r==="resync"?"#065f46":"#4c1d95"),w("hybridBridgeBadgeText",h?"พักคิว / รอซิงค์":j?`กำลังซิงค์ ${s}%`:r==="resync"?"✓ ซิงค์สำเร็จ 100%":"Local + Cloud Sync")}x||u?b.pauseAnimations():b.unpauseAnimations()},[t,i,n,r,s,x,u]),e.jsx("div",{ref:g,className:`install-stage-vector install-stage-${t}`,role:"img",tabIndex:0,"aria-label":`ภาพเคลื่อนไหวจำลอง${E[t][0]}`,dangerouslySetInnerHTML:{__html:te[t]}})}function le({initialType:t,onClose:i}){const[n,r]=a.useState(t),[s,x]=a.useState(!1),[u,g]=a.useState("idle"),[y,b]=a.useState("normal"),[c,m]=a.useState(0),[w,h]=a.useState(!1),[j,v]=a.useState(0),M=ne(),l=a.useRef(null),f=a.useRef(document.activeElement);a.useEffect(()=>{const o=l.current,N=document.body.style.overflow;return o.showModal(),document.body.style.overflow="hidden",()=>{o.open&&o.close(),document.body.style.overflow=N,f.current?.isConnected&&f.current.focus({preventScroll:!0})}},[]),a.useEffect(()=>{if(n!=="online"||u!=="updating"||w)return;const o=setTimeout(()=>g("complete"),1e3);return()=>clearTimeout(o)},[n,u,w]),a.useEffect(()=>{if(n!=="hybrid"||y!=="resync"||w)return;const o=setInterval(()=>m(N=>{const R=Math.min(100,N+10);return R===100&&clearInterval(o),R}),180);return()=>clearInterval(o)},[n,y,w,j]);function k(o){r(o),x(!1),g("idle"),b("normal"),m(0),v(N=>N+1)}function p(o){b(o),m(0),v(N=>N+1)}const L=n==="offline"?s?"จำลองเน็ตขัดข้อง: ฟังก์ชันภายในที่รองรับยังทำงานผ่าน Local LAN":"รับส่งข้อมูลภายใน Local LAN ตามปกติ":n==="online"?u==="updating"?"กำลังจำลองส่งอัปเดตจาก Cloud…":u==="complete"?"อัปเดตสำเร็จในอุปกรณ์จำลอง":"อุปกรณ์จำลองเชื่อมต่อกับ Cloud":y==="failover"?"จำลองเน็ตขัดข้อง: ทำงานภายในและพักคิวรอซิงค์":y==="resync"?c<100?`กำลังซิงค์ข้อมูลจำลอง ${c}%`:"ซิงค์สำเร็จ 100% ในตัวอย่างจำลอง":"โหมดปกติ: จำลองการเชื่อมต่อ Local และ Cloud";return e.jsxs("dialog",{ref:l,className:"install-simulator","aria-label":"จำลองการทำงานของระบบติดตั้ง","data-paused":w,"data-reduced-motion":M,onCancel:i,onClick:o=>{o.target===o.currentTarget&&i()},children:[e.jsxs("div",{className:"install-sim-toolbar",children:[e.jsx("div",{className:"install-sim-switch",role:"group","aria-label":"เลือกรูปแบบการติดตั้ง",children:Object.entries(E).map(([o,[N]])=>e.jsx("button",{type:"button","aria-pressed":n===o,onClick:()=>k(o),children:N},o))}),e.jsxs("div",{className:"install-sim-tools",children:[e.jsx("button",{onClick:()=>h(o=>!o),children:w?"เล่นแอนิเมชันต่อ":"พักแอนิเมชัน"}),e.jsxs("button",{onClick:()=>k(n),children:[e.jsx(d,{name:"refresh"}),"เล่นซ้ำ"]}),e.jsx("button",{"aria-label":"ปิดหน้าต่างแอนิเมชัน",onClick:i,children:e.jsx(d,{name:"close"})})]})]}),e.jsxs("div",{className:"install-sim-content",children:[e.jsx("span",{className:"install-sim-demo",children:"INTERACTIVE 2D DEMO · ภาพจำลองการทำงาน"}),e.jsx("h2",{children:E[n][0]}),e.jsx("p",{className:"install-sim-description",children:E[n][1]}),e.jsx("p",{role:"status",className:"install-sim-status",children:L}),e.jsx(se,{type:n,outage:s,updateState:u,mode:y,progress:c,paused:w,reduced:M},`${n}-${j}`),e.jsx("p",{className:"install-sim-pan-hint",children:"เลื่อนภาพแนวนอนเพื่อดูแผนภาพทั้งหมด"}),e.jsxs("div",{className:"install-sim-controls",children:[n==="offline"&&e.jsxs(e.Fragment,{children:[e.jsx("p",{children:"ลองตัดการเชื่อมต่อภายนอก แล้วดูเส้นทางรับส่งข้อมูลภายในองค์กร"}),e.jsx("button",{"aria-pressed":s,onClick:()=>x(o=>!o),children:s?"กู้คืนอินเทอร์เน็ต":"จำลองอินเทอร์เน็ตขัดข้อง"})]}),n==="online"&&e.jsxs(e.Fragment,{children:[e.jsx("p",{children:"จำลองการส่งอัปเดตจากส่วนกลางไปยังอุปกรณ์ที่เชื่อมต่อ"}),e.jsx("button",{disabled:u==="updating",onClick:()=>g("updating"),children:"จำลองอัปเดตจาก Cloud"})]}),n==="hybrid"&&e.jsxs(e.Fragment,{children:[e.jsx("p",{children:"เลือกสถานการณ์เพื่อดูการรับส่งข้อมูลระหว่าง Local และ Cloud"}),e.jsx("div",{className:"install-sim-modes",children:[["normal","โหมดปกติ"],["failover","เน็ตล่ม / พักคิว"],["resync","เน็ตกลับมา / ซิงค์ใหม่"]].map(([o,N])=>e.jsx("button",{"aria-pressed":y===o,onClick:()=>p(o),children:N},o))}),y==="resync"&&e.jsxs("div",{className:"install-sim-progress",role:"progressbar","aria-label":"ความคืบหน้าการซิงค์จำลอง","aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":c,children:[e.jsx("span",{style:{width:`${c}%`}}),e.jsxs("strong",{children:[c,"%"]})]})]})]}),e.jsxs("p",{className:"install-sim-note",children:["ภาพและสถานะเป็นการจำลองเพื่ออธิบายแนวทางติดตั้ง ความสามารถจริงและรูปแบบการซิงค์ขึ้นอยู่กับฟังก์ชันและบริการที่เลือก",M&&" · ใช้โหมดลดการเคลื่อนไหวตามการตั้งค่าอุปกรณ์"]})]})]})}const re=[{id:"offline",label:"Offline",title:"ระบบออฟไลน์",subtitle:"ติดตั้งและจัดเก็บข้อมูลภายในองค์กรของคุณ",image:"offline-server",alt:"เซิร์ฟเวอร์ภายในองค์กรพร้อมโล่และกุญแจ",features:["ติดตั้งบนเซิร์ฟเวอร์ของผู้ใช้บริการ","จัดเก็บข้อมูลภายในองค์กรโดยตรง","ใช้งานได้แม้อินเทอร์เน็ตขัดข้อง เฉพาะฟังก์ชันที่รองรับ","ควบคุมข้อมูลและความปลอดภัยได้เอง"],fit:"องค์กรที่ต้องการควบคุมข้อมูลเอง และมีโครงสร้าง IT ภายใน",icon:"server"},{id:"online",label:"Online",title:"ระบบออนไลน์",subtitle:"ใช้งานผ่าน Cloud จากหลายสถานที่",image:"online-cloud",alt:"คลาวด์และฐานข้อมูลพร้อมลูกศรรับส่งข้อมูล",features:["กำหนดสิทธิ์และจัดการข้อมูลบน Cloud","เข้าถึงข้อมูลจากอุปกรณ์ที่รองรับ","สะดวกในการดูแลและอัปเดตระบบ","ลดภาระการดูแลด้าน Server และ IT"],fit:"ธุรกิจที่ต้องการความสะดวก รวดเร็ว และลดภาระการดูแลระบบ",icon:"cloud"},{id:"hybrid",label:"Hybrid",title:"ระบบผสมผสาน",subtitle:"รวมจุดแข็งของ Offline และ Online ไว้ในระบบเดียว",image:"hybrid-server-cloud",alt:"เซิร์ฟเวอร์เชื่อมต่อคลาวด์ด้วยลูกศรซิงก์ข้อมูล",features:["ผสานการทำงาน Offline และ Online","จัดเก็บข้อมูลภายในและเชื่อมต่อออนไลน์","รองรับความต่อเนื่องในการทำงาน","ยืดหยุ่นและเหมาะกับองค์กรที่เติบโต"],fit:"องค์กรที่ต้องการทั้งความปลอดภัยและการเข้าถึงที่ยืดหยุ่น",icon:"hybrid"}],ae=[["shield","ปลอดภัย","ข้อมูลเป็นของคุณ"],["settings","ยืดหยุ่น","ตามรูปแบบธุรกิจ"],["growth","รองรับ","การเติบโต"],["refresh","ดูแลและอัปเดต","อย่างต่อเนื่อง"]];function ce({onRequest:t}){const i=a.useRef(null),[n,r]=a.useState(null);return a.useEffect(()=>{const s=i.current,x=new IntersectionObserver(([u])=>{u.isIntersecting&&(s.classList.add("is-in-view"),x.disconnect())},{threshold:.08});return x.observe(s),()=>x.disconnect()},[]),e.jsxs("section",{ref:i,id:"installation",className:"installation-v2","aria-labelledby":"installation-heading",children:[e.jsxs("div",{className:"install-container",children:[e.jsxs("header",{className:"install-heading",children:[e.jsx("span",{className:"install-eyebrow",children:"FLEXIBLE INSTALLATION"}),e.jsxs("h2",{id:"installation-heading",children:["เลือกรูปแบบการติดตั้ง ",e.jsx("em",{children:"ได้ตามความต้องการ"})]}),e.jsx("p",{children:"3 ทางเลือกที่ยืดหยุ่น ปลอดภัย และรองรับการเติบโตของธุรกิจประกันภัย"}),e.jsx("span",{className:"install-underline"})]}),e.jsx("div",{className:"install-cards",children:re.map(s=>e.jsxs("article",{className:`install-card install-${s.id}`,"data-installation":s.id,children:[e.jsxs("div",{className:"install-card-header",children:[e.jsxs("div",{className:"install-card-copy",children:[e.jsx("span",{className:"install-badge",children:s.label.toUpperCase()}),e.jsx("h3",{children:s.title}),e.jsx("p",{children:s.subtitle})]}),e.jsx(ie,{type:s.id,label:s.alt})]}),e.jsxs("div",{className:"install-card-body",children:[e.jsxs("button",{className:"install-animation-button","aria-label":`ดูแอนิเมชัน ${s.label}`,onClick:()=>r(s.id),children:[e.jsx(d,{name:"presentation"}),"ดูแอนิเมชันการทำงาน",e.jsx(d,{name:"arrowRight"})]}),e.jsx("ul",{children:s.features.map(x=>e.jsxs("li",{children:[e.jsx("span",{className:"install-check",children:e.jsx(d,{name:"check"})}),e.jsx("span",{children:x})]},x))}),e.jsxs("button",{className:"install-fit","aria-label":`สอบถามการติดตั้ง ${s.label}`,onClick:()=>t({installation:s.label,interest:"installation"}),children:[e.jsx(d,{name:s.icon}),e.jsxs("span",{children:[e.jsx("strong",{children:"เหมาะสำหรับ"}),e.jsx("span",{children:s.fit})]})]})]})]},s.id))}),e.jsxs("div",{className:"install-bottom",children:[e.jsxs("div",{className:"install-strengths",children:[e.jsxs("div",{className:"install-strength-brand",children:[e.jsx(d,{name:"target"}),e.jsxs("span",{children:["จุดเด่นของการติดตั้ง",e.jsx("strong",{children:"V InsurTech"})]})]}),ae.map(([s,x,u])=>e.jsxs("div",{className:"install-strength",children:[e.jsx(d,{name:s}),e.jsxs("span",{children:[e.jsx("strong",{children:x}),e.jsx("span",{children:u})]})]},s))]}),e.jsxs("button",{className:"install-cta",onClick:()=>t({interest:"installation"}),children:[e.jsx(d,{name:"calendar"}),e.jsxs("span",{children:["ปรึกษาและเลือก",e.jsx("strong",{children:"รูปแบบที่เหมาะกับธุรกิจของคุณ"})]}),e.jsx(d,{name:"arrowRight"})]})]})]}),n&&e.jsx(le,{initialType:n,onClose:()=>r(null)})]})}function oe({preference:t,config:i}){const[n,r]=a.useState({fullName:"",company:"",phone:"",email:"",interest:"demo",installation:"",products:["v-insurtech"]}),[s,x]=a.useState({}),[u,g]=a.useState(""),[y,b]=a.useState(""),[c,m]=a.useState(!1),w=a.useRef(null),[h,j]=a.useState("");a.useEffect(()=>{j(""),b(""),g("")},[n]),a.useEffect(()=>{r(l=>({...l,...t.interest?{interest:t.interest}:{},...t.installation?{installation:t.installation}:{},...t.product?{products:[t.product]}:{}}))},[t]);const v=l=>({id:"request-"+l,name:l,value:n[l],onChange:f=>r(k=>({...k,[l]:f.target.value})),"aria-invalid":!!s[l],"aria-describedby":s[l]?"error-"+l:void 0});async function M(l){l.preventDefault();const f={};for(const p of["fullName","company","phone","email"])n[p].trim()||(f[p]="กรุณากรอกข้อมูลนี้");if((n.phone&&!/^\+?[\d\s()-]+$/.test(n.phone)||n.phone&&![9,10,11,12,13,14,15].includes(n.phone.replace(/\D/g,"").length))&&(f.phone="กรุณาตรวจสอบเบอร์โทรศัพท์"),n.email&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(n.email)&&(f.email="กรุณาตรวจสอบอีเมล"),n.products.some(p=>S.some(L=>L.id===p))||(f.products="กรุณาเลือกผลิตภัณฑ์อย่างน้อยหนึ่งรายการ"),x(f),Object.keys(f).length){g("กรุณาตรวจสอบข้อมูลที่ทำเครื่องหมายไว้"),requestAnimationFrame(()=>w.current.querySelector('[aria-invalid="true"]')?.focus());return}const k=`คำขอ ${n.interest==="trial"?"ทดลองใช้":n.interest==="demo"?"นัดสาธิตระบบ":n.interest==="installation"?"สอบถามการติดตั้ง":"สอบถามข้อมูล"} V InsurTech
ชื่อ: ${n.fullName.trim()}
บริษัท/หน่วยงาน: ${n.company.trim()}
โทรศัพท์: ${n.phone.trim()}
อีเมล: ${n.email.trim()}
ผลิตภัณฑ์: ${S.filter(p=>n.products.includes(p.id)).map(p=>p.name).join(", ")}
การติดตั้ง: ${n.installation||"ยังไม่แน่ใจ"}`;if(b(k),!i.formEndpoint&&i.requestChannel==="line"&&i.lineAccountId){const p="https://line.me/R/oaMessage/"+encodeURIComponent(i.lineAccountId)+"/?"+encodeURIComponent(k);j(p),g("เตรียมข้อความแล้ว กรุณากดส่งในแชต LINE เพื่อยืนยันคำขอ"),window.open(p,"_blank","noopener,noreferrer");return}if(!i.formEndpoint){g("ยังไม่ได้ส่งคำขอ คุณสามารถบันทึกคำขอเพื่อนำส่งผ่านช่องทางติดต่อของเรา");return}m(!0),g("กำลังส่งข้อมูล…");try{const p=new URL(i.formEndpoint);if(p.protocol!=="https:")throw new Error;if(!(await fetch(p,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(n)})).ok)throw new Error;g("ส่งข้อมูลนัดสาธิตเรียบร้อยแล้ว"),b("")}catch{g("ส่งข้อมูลไม่สำเร็จ กรุณาลองอีกครั้ง หรือติดต่อเราผ่านช่องทางด้านล่าง")}finally{m(!1)}}return e.jsxs("form",{id:"contact-form",className:"lead-form",noValidate:!0,onSubmit:M,ref:w,children:[e.jsxs("div",{className:"form-heading",children:[e.jsx("span",{className:"eyebrow",children:"LET’S TALK"}),e.jsx("h3",{children:"นัดสาธิตและปรึกษาการใช้งาน"}),e.jsx("p",{children:"บอกความต้องการของคุณ เพื่อเลือกระบบที่เหมาะกับธุรกิจ"})]}),e.jsx("div",{className:"form-two",children:[["fullName","ชื่อ–นามสกุล","ชื่อและนามสกุล","text","name"],["company","บริษัท/หน่วยงาน","ชื่อบริษัทหรือหน่วยงาน","text","organization"],["phone","เบอร์โทรศัพท์","เบอร์ติดต่อกลับ","tel","tel"],["email","อีเมล","name@company.com","email","email"]].map(([l,f,k,p,L])=>e.jsxs("div",{className:"form-field",children:[e.jsxs("label",{htmlFor:"request-"+l,children:[f,e.jsx("span",{"aria-hidden":"true",children:" *"})]}),e.jsx("input",{...v(l),placeholder:k,type:p,autoComplete:L,required:!0}),s[l]&&e.jsx("small",{className:"field-error",id:"error-"+l,children:s[l]})]},l))}),e.jsxs("fieldset",{children:[e.jsxs("legend",{children:["ผลิตภัณฑ์ที่สนใจ ",e.jsx("span",{children:"*"})]}),e.jsx("div",{className:"checkbox-grid",children:S.map(l=>e.jsxs("label",{children:[e.jsx("input",{type:"checkbox",checked:n.products.includes(l.id),"aria-invalid":!!s.products,onChange:f=>r(k=>({...k,products:f.target.checked?[...k.products,l.id]:k.products.filter(p=>p!==l.id)}))}),l.name]},l.id))}),s.products&&e.jsx("small",{className:"field-error",children:s.products})]}),e.jsxs("fieldset",{children:[e.jsx("legend",{children:"รูปแบบการติดตั้งที่สนใจ"}),e.jsx("div",{className:"radio-row",children:["Offline","Online","Hybrid"].map(l=>e.jsxs("label",{children:[e.jsx("input",{type:"radio",name:"installation",value:l,checked:n.installation===l,onChange:()=>r(f=>({...f,installation:l}))}),l]},l))})]}),e.jsxs("div",{className:"form-field",children:[e.jsx("label",{htmlFor:"request-interest",children:"ความสนใจของคุณ"}),e.jsxs("select",{id:"request-interest",value:n.interest,onChange:l=>r(f=>({...f,interest:l.target.value})),children:[e.jsx("option",{value:"demo",children:"นัดสาธิตระบบ"}),e.jsx("option",{value:"trial",children:"ทดลองใช้"}),e.jsx("option",{value:"installation",children:"สอบถามการติดตั้ง"}),e.jsx("option",{value:"consult",children:"สอบถามข้อมูลเพิ่มเติม"})]})]}),e.jsxs("button",{className:"red-button form-submit",disabled:c,type:"submit",children:[e.jsx(d,{name:"calendar"}),c?"กำลังส่ง…":"ส่งข้อมูลนัดสาธิต"]}),e.jsx("p",{className:"privacy-note",children:i.requestChannel==="line"?"เมื่อกดปุ่ม ระบบจะเตรียมข้อความไปยัง LINE OA โดยคุณเป็นผู้กดส่งในแชต ข้อมูลใช้เพื่อติดต่อเกี่ยวกับบริการที่สนใจ":"ใช้ข้อมูลนี้เพื่อติดต่อเกี่ยวกับผลิตภัณฑ์และบริการที่คุณสนใจ"}),e.jsx("div",{id:"request-status",role:Object.keys(s).length?"alert":"status",className:u?"request-status":"",children:u}),h&&e.jsxs("a",{className:"red-button line-draft-link",href:h,target:"_blank",rel:"noreferrer",children:[e.jsx(d,{name:"line"}),"เปิดแชต LINE เพื่อส่งคำขอ"]}),y&&e.jsxs("div",{className:"request-summary",children:[e.jsx("label",{htmlFor:"request-summary",children:"ข้อมูลคำขอสำหรับบันทึก"}),e.jsx("textarea",{id:"request-summary",readOnly:!0,value:y,rows:7}),e.jsx("button",{type:"button",className:"outline-button",onClick:()=>{const l=URL.createObjectURL(new Blob([y],{type:"text/plain;charset=utf-8"})),f=document.createElement("a");f.href=l,f.download="V-InsurTech-request.txt",f.click(),setTimeout(()=>URL.revokeObjectURL(l),1e3)},children:"บันทึกคำขอเป็นไฟล์"})]})]})}function B({eyebrow:t,title:i,accent:n,description:r}){return e.jsxs("div",{className:"section-heading",children:[e.jsx("span",{className:"eyebrow",children:t}),e.jsxs("h2",{children:[i,n&&e.jsxs(e.Fragment,{children:[" ",e.jsx("em",{children:n})]})]}),r&&e.jsx("p",{children:r}),e.jsx("span",{className:"heading-line"})]})}function U({product:t}){const i={insurance:["product-01-insurtech.webp","ภาพประกอบระบบบริหารธุรกิจประกันภัย พร้อมแดชบอร์ด โล่ และรถยนต์"],accounting:["product-02-accounting.webp","ภาพประกอบระบบบัญชีและภาษีธุรกิจประกันภัย พร้อมกราฟและเอกสารบัญชี"],inspection:["product-03-vehicle-inspection.webp","ภาพประกอบระบบบริหารสถานตรวจสภาพรถเอกชน พร้อมรถยนต์และแท็บเล็ตบันทึกผลตรวจ"],online:["product-04-online-insurance.webp","ภาพประกอบเว็บไซต์ขายประกันภัยออนไลน์บนคอมพิวเตอร์และโทรศัพท์มือถือ"]},[n,r]=i[t.kind];return e.jsxs("div",{className:"product-visual product-reference-visual",children:[e.jsx("div",{className:"product-artwork-frame",children:e.jsx("img",{src:O(`products/${n}`),alt:r,loading:"lazy",width:"1448",height:"1086"})}),e.jsx("span",{className:"product-visual-label",children:"ภาพประกอบจำลอง"})]})}function de({onRequest:t}){return e.jsxs("section",{id:"home",className:"marketing-hero",children:[e.jsxs("div",{className:"hero-grid wrap-content",children:[e.jsxs("div",{className:"hero-copy",children:[e.jsxs("span",{className:"hero-eyebrow",children:[e.jsx("i",{})," COMPLETE INSURANCE BUSINESS PLATFORM"]}),e.jsxs("h1",{children:["ยกระดับธุรกิจประกันภัย",e.jsx("br",{}),e.jsxs("span",{children:["ด้วยระบบบริหารงาน",e.jsx("br",{className:"desktop-break"}),"ครบวงจร"]})]}),e.jsx("div",{className:"hero-highlight",children:"ทั้งหมดที่คุณตรวจสอบได้ทุกขั้นตอน"}),e.jsx("p",{className:"hero-description",children:"รวมทุกการทำงานไว้ในระบบเดียว ทั้งงานขาย บริการลูกค้า การเงิน บัญชี และภาษีตามมาตรฐาน"}),e.jsx("ul",{className:"hero-benefits",children:["ลดต้นทุนการบริหาร","เพิ่มยอดขาย","ลดงานซ้ำซ้อน","ควบคุมข้อมูลได้","มีทีมงานดูแลตลอดการใช้งาน"].map(i=>e.jsxs("li",{children:[e.jsx("span",{children:e.jsx(d,{name:"check"})}),i]},i))}),e.jsxs("div",{className:"hero-actions",children:[e.jsxs("button",{className:"red-button",onClick:()=>t({interest:"demo"}),children:[e.jsx(d,{name:"calendar"}),"นัดสาธิตระบบฟรี"]}),e.jsx("button",{className:"white-button",onClick:()=>t({interest:"trial"}),children:"ทดลองใช้ฟรี"})]})]}),e.jsx(Z,{})]}),e.jsx("div",{className:"hero-wave"})]})}function he(){return e.jsx("section",{id:"products",className:"products-section section-space",children:e.jsxs("div",{className:"wrap-content",children:[e.jsx(B,{eyebrow:"OUR PRODUCTS",title:"ผลิตภัณฑ์สำหรับ",accent:"ธุรกิจของคุณ",description:"เลือกใช้เฉพาะระบบที่ต้องการ ข้อมูลเชื่อมต่อใช้งานร่วมกันได้"}),e.jsx("div",{className:"products-grid",children:S.map(t=>e.jsxs("article",{className:"product-card",children:[e.jsx(U,{product:t}),e.jsxs("div",{className:"product-card-body",children:[e.jsx("span",{className:"product-eyebrow",children:t.eyebrow}),e.jsx("h3",{children:t.name}),e.jsx("p",{children:t.description}),e.jsx("ul",{children:t.features.map(i=>e.jsxs("li",{children:[e.jsx(d,{name:"check"}),i]},i))}),e.jsx("a",{className:"red-button",href:P(t),children:"ดูรายละเอียด"})]})]},t.id))}),e.jsx("p",{className:"section-footnote",children:"ขอบเขตการเชื่อมต่อและฟังก์ชันของแต่ละผลิตภัณฑ์ ยืนยันตามบริการที่เลือก"})]})})}function fe(){return e.jsx("section",{id:"why",className:"why-section section-space",children:e.jsxs("div",{className:"wrap-content",children:[e.jsx(B,{eyebrow:"WHY V INSURTECH",title:"ทำไมธุรกิจต้องมี",accent:"ระบบของตัวเอง"}),e.jsx("div",{className:"benefits-grid",children:H.map(([t,i,n],r)=>e.jsxs("article",{className:"benefit-card",children:[e.jsx("div",{className:"benefit-icon "+(r%2?"teal":""),children:e.jsx(d,{name:t})}),e.jsxs("div",{children:[e.jsx("h3",{children:i}),e.jsx("p",{children:n})]})]},i))})]})})}function xe(){return e.jsx("section",{className:"services-section section-space",children:e.jsxs("div",{className:"wrap-content",children:[e.jsx(B,{eyebrow:"OUR SERVICES",title:"ดูแลครบตั้งแต่เริ่มต้น",accent:"จนใช้งานจริง"}),e.jsx("div",{className:"services-grid",children:$.map(([t,i,n],r)=>e.jsxs("article",{className:"service-step",children:[e.jsxs("div",{className:"service-art",children:[e.jsx(d,{name:t}),e.jsx("span",{children:r+1})]}),e.jsx("h3",{children:i}),e.jsx("p",{children:n})]},i))})]})})}function ue({preference:t,config:i}){return e.jsx("section",{id:"contact",className:"contact-section section-space",children:e.jsxs("div",{className:"wrap-content contact-grid",children:[e.jsxs("div",{className:"contact-pitch",children:[e.jsx("span",{className:"eyebrow",children:"LET’S GROW TOGETHER"}),e.jsxs("h2",{children:["สนใจใช้งานระบบ",e.jsx("br",{}),e.jsx("em",{children:"นัดสาธิตและทดลองใช้ฟรี"})]}),e.jsxs("p",{children:["เริ่มจากพูดคุยถึงวิธีทำงานของคุณ",e.jsx("br",{}),"แล้วเลือกระบบที่ตอบโจทย์ธุรกิจไปด้วยกัน"]}),e.jsxs("div",{className:"contact-photo",children:[e.jsx("img",{src:O("support.jpg"),alt:"ภาพประกอบการให้คำปรึกษาและทำงานร่วมกัน",loading:"lazy"}),e.jsxs("span",{children:["พร้อมให้คำปรึกษา",e.jsx("br",{}),e.jsx("b",{children:"ตั้งแต่เริ่มต้นจนใช้งานจริง"})]})]}),e.jsxs("div",{className:"contact-direct",children:[i.phone&&e.jsxs("a",{href:"tel:"+i.phone.replace(/[^+\d]/g,""),children:[e.jsx(d,{name:"phone"}),i.phone]}),i.lineUrl&&e.jsxs("a",{href:i.lineUrl,target:"_blank",rel:"noreferrer",children:[e.jsx(d,{name:"line"}),"พูดคุยผ่าน LINE OA"]})]})]}),e.jsx(oe,{preference:t,config:i})]})})}function me({config:t}){return e.jsxs("footer",{className:"marketing-footer",children:[e.jsxs("div",{className:"wrap-content footer-grid",children:[e.jsxs("div",{children:[e.jsx(D,{footer:!0}),e.jsxs("p",{children:["ระบบบริหารธุรกิจประกันภัยครบวงจร",e.jsx("br",{}),"เชื่อมงานขาย งานติดตาม การเงิน บัญชี",e.jsx("br",{}),"และภาษี ให้คุณตรวจสอบได้ทุกขั้นตอน"]})]}),e.jsxs("div",{className:"footer-contact",children:[e.jsx("h3",{children:"ติดต่อเรา"}),t.phone&&e.jsxs("a",{href:"tel:"+t.phone.replace(/[^+\d]/g,""),children:[e.jsx(d,{name:"phone"}),t.phone]}),t.email&&e.jsxs("a",{href:"mailto:"+t.email,children:[e.jsx(d,{name:"mail"}),t.email]}),t.lineUrl&&e.jsxs("a",{href:t.lineUrl,target:"_blank",rel:"noreferrer",children:[e.jsx(d,{name:"line"}),"LINE Official Account"]}),e.jsx("a",{href:C("#contact"),children:"นัดสาธิตและสอบถามข้อมูล"})]}),e.jsxs("div",{className:"footer-line",children:[e.jsxs("div",{children:[e.jsx(d,{name:"line"}),e.jsx("h3",{children:"LINE Official Account"}),e.jsx("p",{children:"พูดคุยกับเราได้ที่ LINE OA"}),t.lineUrl?e.jsx("a",{href:t.lineUrl,target:"_blank",rel:"noreferrer",children:"เพิ่มเพื่อน LINE OA"}):e.jsx("span",{children:"ช่องทางติดต่อจะประกาศที่นี่"})]}),t.lineQrImage&&e.jsx("img",{src:C(t.lineQrImage),alt:"QR Code เพิ่มเพื่อน LINE OA"})]})]}),e.jsxs("div",{className:"footer-bottom wrap-content",children:[e.jsxs("span",{children:["© ",new Date().getFullYear()," V InsurTech. All rights reserved."]}),e.jsx("span",{children:"INSURANCE BUSINESS SOLUTIONS"})]})]})}function pe({product:t,onRequest:i,config:n}){return e.jsxs(e.Fragment,{children:[e.jsx("section",{className:"detail-hero section-space",children:e.jsxs("div",{className:"wrap-content detail-grid",children:[e.jsxs("div",{children:[e.jsx("a",{className:"breadcrumb",href:C("#products"),children:"ผลิตภัณฑ์ของเรา"}),e.jsx("span",{className:"eyebrow",children:t.eyebrow}),e.jsx("h1",{children:t.name}),e.jsx("p",{children:t.description}),e.jsxs("button",{className:"red-button",onClick:()=>i({interest:"demo",product:t.id}),children:[e.jsx(d,{name:"calendar"}),"นัดสาธิตผลิตภัณฑ์นี้"]})]}),e.jsx(U,{product:t})]})}),t.id==="online-insurance"&&e.jsx(q,{config:n,onRequest:i}),t.id==="insurance-accounting"?e.jsx(Q,{}):e.jsxs("section",{className:"section-space wrap-content",children:[e.jsx(B,{eyebrow:"WORK BETTER, TOGETHER",title:"ฟังก์ชันสำหรับ",accent:"การทำงานของคุณ"}),e.jsx("div",{className:"detail-features",children:t.features.map((r,s)=>e.jsxs("article",{children:[e.jsx(d,{name:["shield","grid","search","growth"][s]}),e.jsx("h3",{children:r})]},r))}),t.id==="v-insurtech"&&e.jsxs("div",{className:"compare-callout",children:[e.jsxs("div",{children:[e.jsx("h3",{children:"สำรวจ 57 ฟังก์ชันของระบบบริหารงานขาย"}),e.jsx("p",{children:"เปรียบเทียบรายการใช้งานตามรูปแบบธุรกิจของคุณ"})]}),e.jsx("a",{className:"outline-button",href:C("packages.html"),children:"เปรียบเทียบแพ็กเกจ"})]}),e.jsx("p",{className:"section-footnote",children:"ฟังก์ชัน การเชื่อมต่อ และรูปแบบติดตั้ง ยืนยันตามขอบเขตบริการที่ตกลง"})]})]})}function ge(){return e.jsx("section",{className:"about-page section-space",children:e.jsxs("div",{className:"wrap-content",children:[e.jsx("span",{className:"eyebrow",children:"ABOUT US"}),e.jsx("h1",{children:"เกี่ยวกับ V InsurTech"}),e.jsx("p",{className:"about-lead",children:"จากงานหลายขั้นตอน สู่การบริหารธุรกิจประกันภัยในระบบเดียว"}),e.jsxs("div",{className:"about-grid",children:[e.jsx("img",{src:O("support.jpg"),alt:"ภาพประกอบการวางระบบร่วมกับทีมงาน"}),e.jsxs("div",{children:[e.jsxs("h2",{children:["เข้าใจการทำงาน",e.jsx("br",{}),e.jsx("em",{children:"ก่อนวางระบบให้ธุรกิจ"})]}),e.jsx("p",{children:"V InsurTech มุ่งรวมงานขาย การดูแลลูกค้า งานติดตาม การเงิน บัญชี และภาษี ให้ธุรกิจประกันภัยบริหารข้อมูลและตรวจสอบการทำงานได้อย่างเป็นระบบ"}),e.jsx("p",{children:"แนวทางบริการเริ่มจากการสาธิตและให้คำปรึกษา เลือกรูปแบบติดตั้ง ตั้งค่าระบบ อบรมการใช้งาน และดูแลหลังการขายตามขอบเขตที่ตกลง"}),e.jsx("p",{children:"รายละเอียดประวัติและทีมผู้พัฒนาจะเพิ่มเติมเมื่อได้รับข้อมูลที่ยืนยันแล้ว"}),e.jsx("a",{className:"red-button",href:C("#contact"),children:"ติดต่อเรา"})]})]})]})})}function ye(){const t=location.pathname.match(/\/products\/([^/]+)/),i=S.find(c=>c.id===t?.[1]),n=/\/about(?:\/index\.html|\/)?$/.test(location.pathname),r=i?"product":n?"about":"home",s=new URLSearchParams(location.search),[x,u]=a.useState(()=>({interest:["demo","trial","consult","installation"].includes(s.get("interest"))?s.get("interest"):"demo",product:S.some(c=>c.id===s.get("product"))?s.get("product"):void 0,installation:["Offline","Online","Hybrid"].includes(s.get("installation"))?s.get("installation"):void 0})),[g,y]=a.useState({});a.useEffect(()=>{let c=!0;return fetch(C("site-config.json")).then(m=>m.ok?m.json():{}).then(m=>{c&&y(m)}).catch(()=>{}),document.title=i?i.name+" | V InsurTech":n?"เกี่ยวกับเรา | V InsurTech":"V InsurTech | ระบบบริหารธุรกิจประกันภัยครบวงจร",document.fonts.ready.then(()=>{c&&location.hash&&document.getElementById(location.hash.slice(1))?.scrollIntoView({behavior:"instant"})}),()=>{c=!1}},[i,n]);function b(c){if(r!=="home"){const m=new URLSearchParams({...i?{product:i.id}:{},...c});location.href=C("")+"?"+m+"#contact";return}u({...c}),location.hash="contact",requestAnimationFrame(()=>{document.getElementById("contact")?.scrollIntoView({behavior:matchMedia("(prefers-reduced-motion:reduce)").matches?"instant":"smooth"})})}return e.jsxs("div",{className:"marketing",children:[e.jsx(z,{page:r,onRequest:b}),e.jsx("main",{children:r==="home"?e.jsxs(e.Fragment,{children:[e.jsx(de,{onRequest:b}),e.jsx(he,{}),e.jsx(fe,{}),e.jsx(ce,{onRequest:b}),e.jsx(xe,{}),e.jsx(ue,{preference:x,config:g})]}):i?e.jsx(pe,{product:i,onRequest:b,config:g}):e.jsx(ge,{})}),e.jsx(me,{config:g})]})}V.createRoot(document.getElementById("root")).render(e.jsx(a.StrictMode,{children:e.jsx(ye,{})}));
