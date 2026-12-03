import{j as e,r,c as X}from"./color-system-qttWAzzr.js";import{m as H,I as N,s as O,p as R,h as I,H as J,a as Y,b as ee,O as te,B as ne}from"./OnlineExperience-Bt3NuCgZ.js";import{p as ie}from"./content-B-_cBUtF.js";function se(){return e.jsxs("div",{className:"hero-visual devices-only-hero",children:[e.jsx("img",{className:"devices-only-hero-image",src:H("hero-devices.png"),alt:"ภาพประกอบหน้าจอระบบบริหารงานขายบนคอมพิวเตอร์ โน้ตบุ๊ก และมือถือ"}),e.jsx("span",{className:"visual-caption",children:"ภาพหน้าจอและตัวเลขสมมุติ"})]})}const V=Object.entries(ie).map(([n,i])=>[n,i.filter(([t])=>t>=10&&(t<39||t>43))]).filter(([,n])=>n.length),_=V.reduce((n,[,i])=>n+i.length,0),K=[["basic","BASIC","ตัวแทนทั่วไป"],["professional","PROFESSIONAL","คนขายจด VAT"],["enterprise","ENTERPRISE","บริษัทโบรกเกอร์"]],D={1:["✓","ควรมี"],2:["○","เสริมตามความจำเป็น"],0:["−","ไม่รวมในแพ็กเกจพื้นฐาน"]};function le(){return e.jsx("section",{id:"accounting-functions",className:"accounting-functions","aria-labelledby":"accounting-functions-heading",children:e.jsxs("div",{className:"wrap-content",children:[e.jsxs("header",{className:"accounting-functions-heading",children:[e.jsx("span",{className:"eyebrow",children:"ACCOUNTING & BUSINESS FUNCTIONS"}),e.jsxs("h2",{id:"accounting-functions-heading",children:["หมวดหมู่และรายการฟังก์ชัน",e.jsx("span",{children:"ระบบบัญชีธุรกิจประกันภัย"})]}),e.jsx("p",{children:"เปรียบเทียบรายการฟังก์ชันสำหรับผู้ใช้งานทั้ง 3 ประเภทได้ในตารางเดียว"}),e.jsxs("span",{className:"accounting-function-count",children:[e.jsx(N,{name:"grid"}),V.length," หมวดหมู่ · ",_," ฟังก์ชัน"]})]}),e.jsx("div",{className:"accounting-table-legend","aria-label":"คำอธิบายสัญลักษณ์",children:Object.entries(D).map(([n,[i,t]])=>e.jsxs("span",{children:[e.jsx("i",{className:`accounting-mark accounting-mark-${n}`,"aria-hidden":"true",children:i}),t]},n))}),e.jsx("p",{className:"accounting-table-hint",children:"เลื่อนตารางแนวนอนเพื่อดูครบทุกแพ็กเกจ"}),e.jsx("div",{className:"accounting-table-scroll",tabIndex:0,role:"region","aria-label":"ตารางเปรียบเทียบฟังก์ชันระบบบัญชี",children:e.jsxs("table",{className:"accounting-table",children:[e.jsxs("caption",{className:"accounting-table-caption",children:["เปรียบเทียบ ",_," ฟังก์ชัน แบ่งเป็น ",V.length," หมวดหมู่"]}),e.jsxs("colgroup",{children:[e.jsx("col",{className:"accounting-name-column"}),K.map(([n])=>e.jsx("col",{},n))]}),e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsxs("th",{scope:"col",className:"accounting-table-title",children:[e.jsx("small",{children:"หมวดหมู่ฟังก์ชันและรายการใช้งาน"}),e.jsx("strong",{children:"รายการฟังก์ชัน"})]}),K.map(([n,i,t])=>e.jsx("th",{scope:"col",children:e.jsxs("div",{className:`accounting-plan accounting-plan-${n}`,children:[e.jsx("small",{children:i}),e.jsx("strong",{children:t}),e.jsx("span",{children:"ค่าบริการ: ยังไม่ระบุ"})]})},n))]})}),V.map(([n,i])=>e.jsxs("tbody",{children:[e.jsx("tr",{className:"accounting-function-category",children:e.jsxs("th",{colSpan:4,scope:"rowgroup",children:[n,e.jsxs("span",{children:[i.length," รายการ"]})]})}),i.map(([t,c,l])=>e.jsxs("tr",{"data-function-id":t,children:[e.jsxs("th",{scope:"row",children:[e.jsx("span",{className:"accounting-function-number",children:t}),e.jsx("span",{children:c})]}),[...l].map((u,h)=>e.jsx("td",{children:e.jsx("span",{role:"img",className:`accounting-mark accounting-mark-${u}`,"aria-label":D[u][1],children:D[u][0]})},h))]},t))]},n))]})}),e.jsx("p",{className:"accounting-functions-note",children:"รายการและสัญลักษณ์อ้างอิงจากตาราง 57 ฟังก์ชันเดิม เป็นข้อเสนอการจัดฟังก์ชัน ขอบเขตและสิทธิ์การใช้งานจริงยืนยันตามบริการที่ตกลง"})]})})}const re=`<svg aria-hidden="true" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
                <rect x="8" y="10" width="32" height="22" rx="2.5" />
                <path d="M15 24l5-5 5 3 8-7" />
                <path d="M24 32v7" />
                <path d="M18 39l6-7 6 7" />
              </svg>`,ae=`<svg aria-hidden="true" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
                <path d="M10 12h28a3 3 0 0 1 3 3v16a3 3 0 0 1-3 3H20l-9 6v-6h-1a3 3 0 0 1-3-3V15a3 3 0 0 1 3-3z" />
                <line x1="16" y1="20" x2="32" y2="20" />
                <line x1="16" y1="26" x2="26" y2="26" />
              </svg>`,ce=`<svg aria-hidden="true" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
                <circle cx="24" cy="24" r="7.5" />
                <path d="M24 8v4M24 36v4M8 24h4M36 24h4M12.7 12.7l2.8 2.8M32.5 32.5l2.8 2.8M35.3 12.7l-2.8 2.8M15.5 32.5l-2.8 2.8" />
              </svg>`,oe=`<svg aria-hidden="true" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
                <circle cx="19" cy="17" r="5" />
                <path d="M10 36v-2a7 7 0 0 1 7-7h4a7 7 0 0 1 7 7v2" />
                <circle cx="31.5" cy="18.5" r="4" />
                <path d="M32 27.5a6.5 6.5 0 0 1 6 6.5v2" />
              </svg>`,de=`<svg aria-hidden="true" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
                <path d="M12 26v-3a12 12 0 0 1 24 0v3" />
                <rect x="9" y="25" width="5" height="10" rx="2" />
                <rect x="34" y="25" width="5" height="10" rx="2" />
                <path d="M36 35v2a4 4 0 0 1-4 4h-6" />
              </svg>`,he=`<svg aria-hidden="true" viewBox="0 0 640 320"  xmlns="http://www.w3.org/2000/svg">
              
              <g stroke="#1e3a5f" stroke-width="0.8" opacity="0.45">
                <line x1="0" y1="80" x2="640" y2="80" />
                <line x1="0" y1="160" x2="640" y2="160" />
                <line x1="0" y1="240" x2="640" y2="240" />
                <line x1="160" y1="0" x2="160" y2="320" />
                <line x1="320" y1="0" x2="320" y2="320" />
                <line x1="480" y1="0" x2="480" y2="320" />
              </g>

              
              <rect x="40" y="282" width="560" height="10" rx="5" fill="#1e293b" />

              
              <rect x="292" y="252" width="56" height="24" fill="#334155" />
              <rect x="256" y="274" width="128" height="9" rx="4.5" fill="#475569" />

              
              <rect x="108" y="34" width="424" height="222" rx="14" fill="#0f172a" stroke="#38bdf8" stroke-width="2" />
              
              <rect x="118" y="44" width="404" height="202" rx="8" fill="#132238" />

              
              <rect x="118" y="44" width="404" height="28" rx="8" fill="#0f1d30" />
              <circle cx="134" cy="58" r="4" fill="#ef4444" />
              <circle cx="147" cy="58" r="4" fill="#f59e0b" />
              <circle cx="160" cy="58" r="4" fill="#10b981" />
              <text id="s1ScreenTitle" x="180" y="62" fill="#e2e8f0" font-size="10.5" font-weight="600">ภาพรวม Dashboard</text>

              
              <rect x="126" y="80" width="76" height="156" rx="6" fill="#0c1726" />
              <rect id="s1Tab1" x="132" y="88" width="64" height="22" rx="5" fill="#1557a8" />
              <text x="164" y="102" text-anchor="middle" fill="#ffffff" font-size="8.5" font-weight="600">Dashboard</text>

              <rect id="s1Tab2" x="132" y="116" width="64" height="22" rx="5" fill="#1e293b" />
              <text x="164" y="130" text-anchor="middle" fill="#cbd5e1" font-size="8.5">ข้อมูลลูกค้า</text>

              <rect id="s1Tab3" x="132" y="144" width="64" height="22" rx="5" fill="#1e293b" />
              <text x="164" y="158" text-anchor="middle" fill="#cbd5e1" font-size="8.5">รายงานอัตโนมัติ</text>

              
              <rect x="212" y="80" width="94" height="44" rx="6" fill="#0f2540" stroke="#1e3a5f" />
              <text id="s1Kpi1Label" x="222" y="96" fill="#94a3b8" font-size="8.5">กรมธรรม์ทั้งหมด</text>
              <text id="s1Kpi1Val" x="222" y="115" fill="#38bdf8" font-size="15" font-weight="700">12,480</text>

              <rect x="314" y="80" width="94" height="44" rx="6" fill="#0f2540" stroke="#1e3a5f" />
              <text id="s1Kpi2Label" x="324" y="96" fill="#94a3b8" font-size="8.5">อัตราเติบโต</text>
              <text id="s1Kpi2Val" x="324" y="115" fill="#2dd4bf" font-size="15" font-weight="700">+28.4%</text>

              <rect x="416" y="80" width="96" height="44" rx="6" fill="#0f2540" stroke="#1e3a5f" />
              <text id="s1Kpi3Label" x="426" y="96" fill="#94a3b8" font-size="8.5">สถานะระบบ</text>
              <text id="s1Kpi3Val" x="426" y="115" fill="#34d399" font-size="13" font-weight="700">Online (ตัวอย่าง)</text>

              
              <rect x="212" y="132" width="300" height="104" rx="8" fill="#0c1726" stroke="#1e3a5f" />
              
              <g id="s1ViewDashboard">
                <rect x="234" y="180" width="24" height="44" rx="4" fill="#1d4ed8" class="bar-grow" />
                <rect x="272" y="164" width="24" height="60" rx="4" fill="#2563eb" class="bar-grow" />
                <rect x="310" y="172" width="24" height="52" rx="4" fill="#0284c7" class="bar-grow" />
                <rect x="348" y="150" width="24" height="74" rx="4" fill="#00b4a2" class="bar-grow" />
                <rect x="386" y="142" width="24" height="82" rx="4" fill="#14b8a6" class="bar-grow" />
                <rect x="424" y="156" width="24" height="68" rx="4" fill="#38bdf8" class="bar-grow" />
                <rect x="462" y="138" width="24" height="86" rx="4" fill="#2dd4bf" class="bar-grow" />
                <polyline points="246,176 284,160 322,168 360,146 398,138 436,152 474,136" fill="none" stroke="#facc15" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" />
              </g>

              
              <g id="s1ViewCrm" class="hidden">
                <rect x="226" y="144" width="272" height="22" rx="5" fill="#152b47" />
                <circle cx="240" cy="155" r="6" fill="#38bdf8" />
                <rect x="254" y="152" width="110" height="6" rx="3" fill="#cbd5e1" />
                <rect x="438" y="149" width="48" height="12" rx="6" fill="#10b981" />
                <text x="462" y="158" text-anchor="middle" fill="#fff" font-size="7.5" font-weight="600">Active</text>

                <rect x="226" y="172" width="272" height="22" rx="5" fill="#152b47" />
                <circle cx="240" cy="183" r="6" fill="#2dd4bf" />
                <rect x="254" y="180" width="135" height="6" rx="3" fill="#cbd5e1" />
                <rect x="438" y="177" width="48" height="12" rx="6" fill="#0ea5e9" />
                <text x="462" y="186" text-anchor="middle" fill="#fff" font-size="7.5" font-weight="600">Renewed</text>

                <rect x="226" y="200" width="272" height="22" rx="5" fill="#152b47" />
                <circle cx="240" cy="211" r="6" fill="#818cf8" />
                <rect x="254" y="208" width="95" height="6" rx="3" fill="#cbd5e1" />
                <rect x="438" y="205" width="48" height="12" rx="6" fill="#10b981" />
                <text x="462" y="214" text-anchor="middle" fill="#fff" font-size="7.5" font-weight="600">VIP</text>
              </g>

              
              <g id="s1ViewReport" class="hidden">
                <circle cx="285" cy="184" r="34" fill="none" stroke="#1e293b" stroke-width="12" />
                <circle cx="285" cy="184" r="34" fill="none" stroke="#00b4a2" stroke-width="12" stroke-dasharray="135 220" stroke-linecap="round" />
                <circle cx="285" cy="184" r="34" fill="none" stroke="#38bdf8" stroke-width="12" stroke-dasharray="60 220" stroke-dashoffset="-140" stroke-linecap="round" />
                <text x="285" y="188" text-anchor="middle" fill="#ffffff" font-size="11" font-weight="700">94%</text>

                <rect x="352" y="150" width="142" height="18" rx="5" fill="#152b47" />
                <text x="364" y="162" fill="#e2e8f0" font-size="9">📄 รายงานยอดขายรายเดือน.pdf</text>
                <rect x="352" y="176" width="142" height="18" rx="5" fill="#152b47" />
                <text x="364" y="188" fill="#2dd4bf" font-size="9">📊 สรุปค่าคอมมิชชัน.xlsx</text>
                <rect x="352" y="202" width="142" height="18" rx="5" fill="#065f46" />
                <text x="423" y="214" text-anchor="middle" fill="#ffffff" font-size="9" font-weight="600">✓ ส่งออกรายงานอัตโนมัติ</text>
              </g>

              
              <g class="float-y" transform="translate(490, 56)">
                <rect x="0" y="0" width="126" height="46" rx="10" fill="#ffffff" shadow="true" />
                <circle cx="20" cy="23" r="10" fill="#e0f2fe" />
                <text x="20" y="27" text-anchor="middle" fill="#0284c7" font-size="11" font-weight="700">✓</text>
                <text x="37" y="20" fill="#0d2444" font-size="9.5" font-weight="700">Live Demo</text>
                <text x="37" y="34" fill="#64748b" font-size="8.5">ทดลองใช้ข้อมูลจริง</text>
              </g>

              
              <g class="demo-cursor" transform="translate(245, 165)">
                <polygon points="0,0 0,18 5,14 9,21 12,19 8,12 14,12" fill="#ffffff" stroke="#0d2444" stroke-width="1.2" />
              </g>
            </svg>`,fe=`<svg aria-hidden="true" viewBox="0 0 640 320"  xmlns="http://www.w3.org/2000/svg">
              
              <g transform="translate(36, 76)">
                <circle cx="42" cy="42" r="34" fill="#0e7490" stroke="#2dd4bf" stroke-width="2.5" />
                <circle cx="42" cy="34" r="12" fill="#e0f2fe" />
                <path d="M22 64c3-11 11-16 20-16s17 5 20 16" fill="#e0f2fe" />
                <text x="42" y="96" text-anchor="middle" fill="#99f6e4" font-size="11" font-weight="600">ที่ปรึกษาระบบ</text>
              </g>

              
              <g transform="translate(36, 198)">
                <circle cx="42" cy="36" r="28" fill="#1e3a8a" stroke="#60a5fa" stroke-width="2" />
                <circle cx="42" cy="30" r="10" fill="#dbeafe" />
                <path d="M26 54c3-9 9-13 16-13s13 4 16 13" fill="#dbeafe" />
                <text x="42" y="82" text-anchor="middle" fill="#bfdbfe" font-size="11" font-weight="600">ลูกค้า / ธุรกิจ</text>
              </g>

              
              <g class="float-y" transform="translate(128, 72)">
                <rect x="0" y="0" width="136" height="44" rx="10" fill="#14b8a6" />
                <text x="12" y="19" fill="#ffffff" font-size="9.5" font-weight="600">วิเคราะห์ขนาดธุรกิจ</text>
                <text id="s2BubbleText" x="12" y="34" fill="#ccfbf1" font-size="8.5">โปรไฟล์: ธุรกิจเริ่มต้น</text>
              </g>
              <g transform="translate(128, 198)">
                <rect x="0" y="0" width="136" height="38" rx="10" fill="#1e293b" stroke="#38bdf8" stroke-width="1.2" />
                <text x="12" y="17" fill="#e2e8f0" font-size="9">ต้องการระบบที่คุ้มค่า</text>
                <text x="12" y="30" fill="#94a3b8" font-size="8.5">และใช้งานได้รวดเร็ว</text>
              </g>

              
              <path id="s2Path1" d="M 264 150 C 315 150, 325 78, 382 78" fill="none" stroke="#334155" stroke-width="2.5" class="flow-line" />
              <path id="s2Path2" d="M 264 150 L 382 160" fill="none" stroke="#2dd4bf" stroke-width="3" class="flow-line" />
              <path id="s2Path3" d="M 264 150 C 315 150, 325 242, 382 242" fill="none" stroke="#334155" stroke-width="2.5" class="flow-line" />

              
              <circle id="s2ActiveDot" r="5" fill="#2dd4bf">
                <animateMotion id="s2DotAnim" dur="1.3s" repeatCount="indefinite" path="M 264 150 L 382 160" />
              </circle>

              
              
              <g id="s2Pkg-online" transform="translate(388, 42)">
                <rect id="s2PkgBg-online" x="0" y="0" width="214" height="68" rx="12" fill="#0f2537" stroke="#334155" stroke-width="2" />
                <text x="16" y="28" fill="#ffffff" font-size="13" font-weight="700">☁️ Online (Cloud)</text>
                <text x="16" y="48" fill="#94a3b8" font-size="10">เริ่มไว ลดภาระ IT เหมาะกับธุรกิจเริ่มต้น</text>
                <g id="s2Rec-online" class="hidden" transform="translate(120, -11)">
                  <rect x="0" y="0" width="88" height="22" rx="11" fill="#00b4a2" />
                  <text x="44" y="14.5" text-anchor="middle" fill="#ffffff" font-size="9.5" font-weight="700">✓ แนะนำสำหรับคุณ</text>
                </g>
              </g>

              
              <g id="s2Pkg-hybrid" transform="translate(388, 126)">
                <rect id="s2PkgBg-hybrid" x="0" y="0" width="214" height="68" rx="12" fill="#0f2537" stroke="#334155" stroke-width="2" />
                <text x="16" y="28" fill="#ffffff" font-size="13" font-weight="700">🔄 Hybrid (ผสมผสาน)</text>
                <text x="16" y="48" fill="#94a3b8" font-size="10">ยืดหยุ่น ซิงค์อัตโนมัติ รองรับการเติบโต</text>
                <g id="s2Rec-hybrid" class="hidden" transform="translate(120, -11)">
                  <rect x="0" y="0" width="88" height="22" rx="11" fill="#00b4a2" />
                  <text x="44" y="14.5" text-anchor="middle" fill="#ffffff" font-size="9.5" font-weight="700">✓ แนะนำสำหรับคุณ</text>
                </g>
              </g>

              
              <g id="s2Pkg-offline" transform="translate(388, 210)">
                <rect id="s2PkgBg-offline" x="0" y="0" width="214" height="68" rx="12" fill="#0f2537" stroke="#334155" stroke-width="2" />
                <text x="16" y="28" fill="#ffffff" font-size="13" font-weight="700">🛡️ Offline (On-Premise)</text>
                <text x="16" y="48" fill="#94a3b8" font-size="10">ตัวอย่างจัดเก็บข้อมูลภายในองค์กร</text>
                <g id="s2Rec-offline" class="hidden" transform="translate(120, -11)">
                  <rect x="0" y="0" width="88" height="22" rx="11" fill="#00b4a2" />
                  <text x="44" y="14.5" text-anchor="middle" fill="#ffffff" font-size="9.5" font-weight="700">✓ แนะนำสำหรับคุณ</text>
                </g>
              </g>
            </svg>`,xe=`<svg aria-hidden="true" viewBox="0 0 640 320"  xmlns="http://www.w3.org/2000/svg">
              
              <g transform="translate(54, 70)">
                
                <g class="gear-cw" style="transform-origin: 54px 54px;">
                  <circle cx="54" cy="54" r="30" fill="none" stroke="#38bdf8" stroke-width="10" stroke-dasharray="11 8" />
                  <circle cx="54" cy="54" r="14" fill="#0f172a" stroke="#38bdf8" stroke-width="3" />
                </g>
                
                <g class="gear-ccw" style="transform-origin: 104px 96px;">
                  <circle cx="104" cy="96" r="20" fill="none" stroke="#2dd4bf" stroke-width="8" stroke-dasharray="9 7" />
                  <circle cx="104" cy="96" r="9" fill="#0f172a" stroke="#2dd4bf" stroke-width="2.5" />
                </g>
                <text x="72" y="150" text-anchor="middle" fill="#93c5fd" font-size="11" font-weight="600">System Engine</text>
              </g>

              
              <line x1="186" y1="138" x2="262" y2="138" stroke="#38bdf8" stroke-width="3" class="flow-line" />
              <circle r="4.5" fill="#7dd3fc">
                <animateMotion dur="1.1s" repeatCount="indefinite" path="M 186 138 L 262 138" />
              </circle>

              
              <g transform="translate(268, 72)">
                
                <g id="s3NodeOffline">
                  <rect x="0" y="0" width="110" height="130" rx="12" fill="#0f172a" stroke="#38bdf8" stroke-width="2.2" />
                  <rect x="14" y="18" width="82" height="16" rx="4" fill="#1e293b" />
                  <circle cx="24" cy="26" r="3" fill="#22c55e" />
                  <rect x="14" y="44" width="82" height="16" rx="4" fill="#1e293b" />
                  <circle cx="24" cy="52" r="3" fill="#38bdf8" />
                  <rect x="14" y="70" width="82" height="16" rx="4" fill="#1e293b" />
                  <circle cx="24" cy="78" r="3" fill="#22c55e" />
                  <text x="55" y="114" text-anchor="middle" fill="#e2e8f0" font-size="10.5" font-weight="600">On-Premise Server</text>
                </g>

                
                <g id="s3NodeCloud" class="hidden">
                  <rect x="0" y="0" width="110" height="130" rx="12" fill="#0f2942" stroke="#2dd4bf" stroke-width="2.2" />
                  <path d="M24 78H86C93 78 98 73 98 66C98 60 93 55 87 54C84 46 77 40 68 40C58 40 50 48 49 57C48 56.8 47 56.6 46 56.6C37 56.6 30 63.2 30 71.5C30 75 27 78 24 78Z" fill="#e0f2fe" />
                  <text x="55" y="114" text-anchor="middle" fill="#99f6e4" font-size="10.5" font-weight="600">Cloud Cluster</text>
                </g>

                
                <g id="s3ShieldDone" class="hidden" transform="translate(82, -16)">
                  <circle cx="20" cy="20" r="19" fill="#10b981" stroke="#a7f3d0" stroke-width="2.5" />
                  <path d="M12 20l5 5 11-11" fill="none" stroke="#ffffff" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" />
                </g>
              </g>

              
              <g transform="translate(414, 74)">
                <rect x="0" y="0" width="186" height="126" rx="12" fill="#0c1726" stroke="#1e3a5f" stroke-width="1.5" />
                <text x="14" y="22" fill="#94a3b8" font-size="10" font-weight="600">การตั้งค่าระบบ (Config)</text>

                
                <text x="14" y="49" fill="#e2e8f0" font-size="10.5">1. ฐานข้อมูลหลัก</text>
                <rect id="s3TogBg1" x="134" y="36" width="38" height="20" rx="10" fill="#334155" />
                <circle id="s3TogKnob1" cx="144" cy="46" r="7" fill="#ffffff" />

                
                <text x="14" y="79" fill="#e2e8f0" font-size="10.5">2. สิทธิ์ผู้ใช้งาน</text>
                <rect id="s3TogBg2" x="134" y="66" width="38" height="20" rx="10" fill="#334155" />
                <circle id="s3TogKnob2" cx="144" cy="76" r="7" fill="#ffffff" />

                
                <text x="14" y="109" fill="#e2e8f0" font-size="10.5">3. ระบบความปลอดภัย</text>
                <rect id="s3TogBg3" x="134" y="96" width="38" height="20" rx="10" fill="#334155" />
                <circle id="s3TogKnob3" cx="144" cy="106" r="7" fill="#ffffff" />
              </g>

              
              <g transform="translate(64, 246)">
                <text x="0" y="-8" fill="#cbd5e1" font-size="11" font-weight="600">ความคืบหน้าการติดตั้งและตั้งค่า</text>
                <text id="s3PctText" x="512" y="-8" text-anchor="end" fill="#38bdf8" font-size="12" font-weight="700">0%</text>
                <rect x="0" y="0" width="512" height="14" rx="7" fill="#1e293b" />
                <rect id="s3ProgressBar" x="0" y="0" width="0" height="14" rx="7" fill="#00b4a2" />
              </g>
            </svg>`,ge=`<svg aria-hidden="true" viewBox="0 0 640 320"  xmlns="http://www.w3.org/2000/svg">
              
              <g transform="translate(42, 46)">
                <rect x="0" y="0" width="214" height="134" rx="10" fill="#0f172a" stroke="#2dd4bf" stroke-width="2.2" />
                <rect x="10" y="10" width="194" height="114" rx="6" fill="#132a3e" />
                <text id="s4BoardTitle" x="22" y="30" fill="#5eead4" font-size="11" font-weight="700">รอบอบรมผู้บริหาร</text>
                
                <rect x="22" y="42" width="80" height="32" rx="4" fill="#1e3a5f" />
                <rect x="112" y="42" width="80" height="32" rx="4" fill="#1e3a5f" />
                <rect x="22" y="82" width="170" height="28" rx="4" fill="#0f2537" />
                <polyline id="s4BoardChart" points="30,104 65,92 100,98 140,86 182,90" fill="none" stroke="#2dd4bf" stroke-width="2.5" stroke-linecap="round" />
                
                <line x1="107" y1="134" x2="107" y2="174" stroke="#475569" stroke-width="4" />
                <line x1="72" y1="174" x2="142" y2="174" stroke="#475569" stroke-width="4" stroke-linecap="round" />
              </g>

              
              <g>
                <path d="M 256 112 Q 320 96 376 155" fill="none" stroke="#2dd4bf" stroke-width="2" class="flow-line" opacity="0.65" />
                <path d="M 256 112 Q 360 80 462 155" fill="none" stroke="#38bdf8" stroke-width="2" class="flow-line" opacity="0.65" />
                <path d="M 256 112 Q 400 66 548 155" fill="none" stroke="#2dd4bf" stroke-width="2" class="flow-line" opacity="0.65" />

                <circle r="4.5" fill="#5eead4">
                  <animateMotion dur="1.5s" repeatCount="indefinite" path="M 256 112 Q 320 96 376 155" />
                </circle>
                <circle r="4.5" fill="#7dd3fc">
                  <animateMotion dur="1.7s" repeatCount="indefinite" path="M 256 112 Q 360 80 462 155" />
                </circle>
                <circle r="4.5" fill="#5eead4">
                  <animateMotion dur="1.9s" repeatCount="indefinite" path="M 256 112 Q 400 66 548 155" />
                </circle>
              </g>

              
              
              <g transform="translate(346, 152)">
                <g id="s4Bulb1" opacity="0.2">
                  <circle cx="30" cy="-22" r="14" fill="#facc15" opacity="0.25" />
                  <text x="30" y="-17" text-anchor="middle" font-size="16">💡</text>
                </g>
                <circle cx="30" cy="22" r="16" fill="#38bdf8" />
                <path d="M8 62c4-14 12-20 22-20s18 6 22 20" fill="#0284c7" />
                <text id="s4Role1" x="30" y="82" text-anchor="middle" fill="#e2e8f0" font-size="10.5">ผู้บริหาร</text>
              </g>

              
              <g transform="translate(432, 152)">
                <g id="s4Bulb2" opacity="0.2">
                  <circle cx="30" cy="-22" r="14" fill="#facc15" opacity="0.25" />
                  <text x="30" y="-17" text-anchor="middle" font-size="16">💡</text>
                </g>
                <circle cx="30" cy="22" r="16" fill="#2dd4bf" />
                <path d="M8 62c4-14 12-20 22-20s18 6 22 20" fill="#0d9488" />
                <text id="s4Role2" x="30" y="82" text-anchor="middle" fill="#e2e8f0" font-size="10.5">หัวหน้าทีม</text>
              </g>

              
              <g transform="translate(518, 152)">
                <g id="s4Bulb3" opacity="0.2">
                  <circle cx="30" cy="-22" r="14" fill="#facc15" opacity="0.25" />
                  <text x="30" y="-17" text-anchor="middle" font-size="16">💡</text>
                </g>
                <circle cx="30" cy="22" r="16" fill="#818cf8" />
                <path d="M8 62c4-14 12-20 22-20s18 6 22 20" fill="#4f46e5" />
                <text id="s4Role3" x="30" y="82" text-anchor="middle" fill="#e2e8f0" font-size="10.5">ผู้ปฏิบัติงาน</text>
              </g>

              
              <g id="s4ReadyBanner" class="hidden" transform="translate(210, 260)">
                <rect x="0" y="0" width="220" height="36" rx="18" fill="#10b981" />
                <text x="110" y="22.5" text-anchor="middle" fill="#ffffff" font-size="12.5" font-weight="700">⭐ อบรมตัวอย่างเสร็จสิ้น</text>
              </g>
            </svg>`,ue=`<svg aria-hidden="true" viewBox="0 0 640 320"  xmlns="http://www.w3.org/2000/svg">
              
              <g transform="translate(64, 96)">
                <circle cx="52" cy="52" r="46" fill="none" stroke="#38bdf8" stroke-width="2" class="audio-wave-1" />
                <circle cx="52" cy="52" r="46" fill="none" stroke="#2dd4bf" stroke-width="2" class="audio-wave-2" />
                <circle cx="52" cy="52" r="40" fill="#1557a8" stroke="#60a5fa" stroke-width="2.5" />
                
                <circle cx="52" cy="44" r="14" fill="#e0f2fe" />
                <path d="M32 78c4-12 11-18 20-18s16 6 20 18" fill="#e0f2fe" />
                <path d="M35 44a17 17 0 0 1 34 0" fill="none" stroke="#0f172a" stroke-width="3.5" />
                <rect x="31" y="41" width="6" height="11" rx="3" fill="#0f172a" />
                <rect x="67" y="41" width="6" height="11" rx="3" fill="#0f172a" />
                <text x="52" y="116" text-anchor="middle" fill="#93c5fd" font-size="11.5" font-weight="600">ทีมดูแลหลังการขาย</text>
              </g>

              
              <line id="s5LinkLine" x1="168" y1="148" x2="386" y2="148" stroke="#38bdf8" stroke-width="3" class="flow-line" />

              
              <g id="s5PacketAlert" class="hidden" transform="translate(260, 128)">
                <rect x="0" y="0" width="96" height="28" rx="14" fill="#f97316" />
                <text x="48" y="18" text-anchor="middle" fill="#ffffff" font-size="10" font-weight="700">⚠ แจ้งปัญหา</text>
              </g>
              <g id="s5PacketFix" class="hidden" transform="translate(260, 128)">
                <rect x="0" y="0" width="104" height="28" rx="14" fill="#10b981" />
                <text x="52" y="18" text-anchor="middle" fill="#ffffff" font-size="10" font-weight="700">🔧 แก้ไขเรียบร้อย</text>
              </g>
              <g id="s5PacketUpdate" class="hidden" transform="translate(248, 128)">
                <rect x="0" y="0" width="120" height="28" rx="14" fill="#00b4a2" />
                <text x="60" y="18" text-anchor="middle" fill="#ffffff" font-size="10" font-weight="700">✨ Update v2.5</text>
              </g>

              
              <g transform="translate(394, 68)">
                <rect x="0" y="0" width="204" height="164" rx="14" fill="#0f172a" stroke="#38bdf8" stroke-width="2" />
                <rect x="12" y="14" width="180" height="26" rx="6" fill="#1e293b" />
                <text x="22" y="31" fill="#e2e8f0" font-size="10.5" font-weight="600">ระบบลูกค้า</text>
                <text id="s5VersionTag" x="182" y="31" text-anchor="end" fill="#38bdf8" font-size="10" font-weight="700">v2.4</text>

                
                <rect id="s5StatusBg" x="12" y="52" width="180" height="36" rx="8" fill="#064e3b" stroke="#10b981" stroke-width="1.5" />
                <text id="s5StatusText" x="102" y="74" text-anchor="middle" fill="#a7f3d0" font-size="11.5" font-weight="700">✓ สถานะจำลอง: ปกติ</text>

                
                <text x="12" y="114" fill="#94a3b8" font-size="9.5">ความสมบูรณ์ของระบบ (Health)</text>
                <rect x="12" y="124" width="180" height="10" rx="5" fill="#1e293b" />
                <rect id="s5HealthBar" x="12" y="124" width="180" height="10" rx="5" fill="#10b981" />

                
                <g id="s5Sparkles" class="hidden">
                  <text x="-12" y="10" font-size="18" class="star-twinkle">✨</text>
                  <text x="192" y="16" font-size="16" class="star-twinkle">✨</text>
                </g>
              </g>
            </svg>`,ye=[re,ae,ce,oe,de],me=[he,fe,xe,ge,ue],G={starter:{pkg:"online",label:"ธุรกิจเริ่มต้น",path:"M 264 150 C 315 150, 325 78, 382 78",pathId:"s2Path1",text:"ตัวอย่าง: ระบบ Online (Cloud)"},growing:{pkg:"hybrid",label:"ธุรกิจกำลังเติบโต",path:"M 264 150 L 382 160",pathId:"s2Path2",text:"ตัวอย่าง: ระบบ Hybrid (ผสมผสาน)"},enterprise:{pkg:"offline",label:"องค์กรขนาดใหญ่",path:"M 264 150 C 315 150, 325 242, 382 242",pathId:"s2Path3",text:"ตัวอย่าง: ระบบ Offline (On-Premise)"}};function pe({step:n,screen:i,profile:t,installMode:c,trainingGroup:l,action:u,progress:h,paused:p,reduced:k}){const C=r.useRef(null);return r.useEffect(()=>{const f=C.current,w=f.querySelector("svg"),b=o=>f.querySelector(`#${o}`),d=(o,s,a)=>b(o)?.setAttribute(s,String(a)),m=(o,s)=>{const a=b(o);a&&(a.textContent=s)},j=(o,s,a=!1)=>{const B=b(o);B&&(B.classList.toggle("hidden",!s),B.classList.toggle("pop-in",s&&a))};if(n===1){for(const[s,a]of["dashboard","crm","report"].entries())j(["s1ViewDashboard","s1ViewCrm","s1ViewReport"][s],i===a),d(`s1Tab${s+1}`,"fill",i===a?"#1557a8":"#1e293b");const o={dashboard:["ภาพรวม Dashboard","12,480","+28.4%"],crm:["จัดการข้อมูลลูกค้า (CRM)","8,920 ราย","96.2%"],report:["รายงานอัตโนมัติ (Reports)","48 รายงาน","Auto PDF"]}[i];for(const[s,a]of["s1ScreenTitle","s1Kpi1Val","s1Kpi2Val"].entries())m(a,o[s])}if(n===2){const o=G[t];m("s2BubbleText",`โปรไฟล์: ${o.label}`);for(const s of["s2Path1","s2Path2","s2Path3"])d(s,"stroke",s===o.pathId?"#2dd4bf":"#334155"),d(s,"stroke-width",s===o.pathId?3:2);d("s2DotAnim","path",o.path);for(const s of["online","hybrid","offline"])d(`s2PkgBg-${s}`,"stroke",s===o.pkg?"#2dd4bf":"#334155"),d(`s2PkgBg-${s}`,"fill",s===o.pkg?"#11384a":"#0f2537"),j(`s2Rec-${s}`,s===o.pkg,!0)}if(n===3&&(j("s3NodeOffline",c==="offline"),j("s3NodeCloud",c==="cloud"),d("s3ProgressBar","width",h/100*512),m("s3PctText",`${h}%`),j("s3ShieldDone",h===100,!0),[30,65,90].forEach((o,s)=>{d(`s3TogBg${s+1}`,"fill",h>=o?"#00b4a2":"#334155"),d(`s3TogKnob${s+1}`,"cx",h>=o?162:144)})),n===4){m("s4BoardTitle",l==="exec"?"อบรมผู้บริหาร (Executive View)":"อบรมทีมงาน (Hands-on Workshop)");for(let o=1;o<=3;o++)d(`s4Bulb${o}`,"opacity",h>=o*25?1:.18);j("s4ReadyBanner",h===100,!0)}if(n===5){const o=u==="support"&&h<100,s=u==="update",a=s&&h<100;j("s5PacketAlert",o&&h<50,!0),j("s5PacketFix",o&&h>=50,!0),j("s5PacketUpdate",a,!0),j("s5Sparkles",s&&h===100),d("s5StatusBg","fill",o?"#7c2d12":"#064e3b"),d("s5StatusBg","stroke",o?"#f97316":"#10b981"),m("s5StatusText",o?"⚠ จำลองปัญหาการใช้งาน":a?"⏳ กำลังอัปเดตจำลอง":s?"✓ อัปเดตจำลองสำเร็จ":"✓ สถานะจำลอง: ปกติ"),m("s5VersionTag",s&&h===100?"v2.5":"v2.4"),d("s5HealthBar","width",o?95:a?120:180),d("s5HealthBar","fill",o?"#f97316":"#10b981"),d("s5LinkLine","stroke",o&&h<50?"#f97316":a?"#00b4a2":"#10b981")}p||k?w.pauseAnimations():w.unpauseAnimations()},[n,i,t,c,l,u,h,p,k]),e.jsx("div",{ref:C,className:"services-stage-vector",role:"img","aria-label":`ภาพจำลอง${O[n-1][1]}`,tabIndex:0,dangerouslySetInnerHTML:{__html:me[n-1]}})}function we({initialStep:n,onClose:i}){const[t,c]=r.useState(n),[l,u]=r.useState("dashboard"),[h,p]=r.useState("starter"),[k,C]=r.useState("offline"),[f,w]=r.useState("exec"),[b,d]=r.useState("idle"),[m,j]=r.useState(0),[o,s]=r.useState(0),[a,B]=r.useState(!1),[v,L]=r.useState(()=>matchMedia("(prefers-reduced-motion: reduce)").matches),x=r.useRef(null),M=r.useRef(document.activeElement);r.useEffect(()=>{const g=x.current,S=document.body.style.overflow;return g.showModal(),document.body.style.overflow="hidden",()=>{g.open&&g.close(),document.body.style.overflow=S,M.current?.isConnected&&M.current.focus({preventScroll:!0})}},[]),r.useEffect(()=>{const g=matchMedia("(prefers-reduced-motion: reduce)"),S=()=>L(g.matches);return g.addEventListener("change",S),()=>g.removeEventListener("change",S)},[]),r.useEffect(()=>{if(a||t<3||t===5&&b==="idle")return;const S=setInterval(()=>j(W=>{const q=Math.min(W+5,100);return q===100&&clearInterval(S),q}),(t===3?1700:t===4?2100:b==="support"?2200:1400)/20);return()=>clearInterval(S)},[t,b,o,a]);function z(){j(0),s(g=>g+1)}function T(g){c(g),u("dashboard"),p("starter"),C("offline"),w("exec"),d("idle"),z()}function P(g){T((t-1+g+5)%5+1)}const y=t===1?`กำลังสาธิต: ${{dashboard:"ภาพรวม Dashboard",crm:"จัดการข้อมูลลูกค้า",report:"รายงานอัตโนมัติ"}[l]}`:t===2?G[h].text:t===3?m<100?`กำลังติดตั้งจำลอง (${k==="cloud"?"Cloud":"Offline"}) ${m}%`:"ติดตั้งและตั้งค่าจำลองสำเร็จ 100%":t===4?m<100?"กำลังถ่ายทอดความรู้ในตัวอย่างจำลอง…":"อบรมจำลองเสร็จ พร้อมทดลองใช้งาน":b==="idle"?"เลือกจำลองการแจ้งปัญหาหรืออัปเดตระบบ":b==="support"?m<50?"จำลองรับแจ้งปัญหาและตรวจสอบ…":m<100?"จำลองส่งการแก้ไขกลับไปยังระบบ…":"แก้ไขปัญหาจำลองสำเร็จ":m<100?"กำลังส่งแพ็กเกจอัปเดตจำลอง…":"อัปเดตระบบจำลอง v2.5 สำเร็จ",F=t===1?[["dashboard","ภาพรวม Dashboard"],["crm","จัดการข้อมูลลูกค้า"],["report","รายงานอัตโนมัติ"]]:t===2?Object.entries(G).map(([g,S])=>[g,S.label]):t===3?[["offline","โหมดติดตั้ง Offline"],["cloud","โหมดติดตั้ง Cloud"]]:t===4?[["exec","อบรมผู้บริหาร"],["team","อบรมทีมงาน"]]:[["support","จำลองแจ้งปัญหา"],["update","จำลองอัปเดตระบบ"]],E=t===1?l:t===2?h:t===3?k:t===4?f:b;function A(g){t===1&&u(g),t===2&&p(g),t===3&&(C(g),z()),t===4&&(w(g),z()),t===5&&(d(g),z())}return e.jsxs("dialog",{ref:x,className:"services-simulator","aria-label":"แอนิเมชันบริการ 5 ขั้นตอน","data-paused":a,"data-reduced-motion":v,onCancel:i,onClick:g=>{g.target===g.currentTarget&&i()},children:[e.jsxs("header",{className:"services-sim-header",children:[e.jsxs("div",{className:"services-sim-title",children:[e.jsx("span",{children:t}),e.jsxs("div",{children:[e.jsx("h2",{children:O[t-1][1]}),e.jsx("p",{children:O[t-1][2]})]})]}),e.jsxs("div",{className:"services-sim-tools",children:[e.jsx("button",{"aria-label":"ขั้นตอนก่อนหน้า",onClick:()=>P(-1),children:"◀"}),e.jsx("button",{"aria-label":"ขั้นตอนถัดไป",onClick:()=>P(1),children:"▶"}),e.jsx("button",{"aria-label":"ปิดหน้าต่างบริการ",onClick:i,children:e.jsx(N,{name:"close"})})]})]}),e.jsxs("div",{className:"services-sim-body",children:[e.jsxs("div",{className:"services-sim-navigation",role:"group","aria-label":"เลือกขั้นตอนบริการ",children:[O.map(([,g],S)=>e.jsx("button",{"aria-label":`ขั้นตอน ${S+1} ${g}`,"aria-pressed":t===S+1,onClick:()=>T(S+1),children:S+1},g)),e.jsxs("div",{className:"services-sim-playback",children:[e.jsx("button",{onClick:()=>B(g=>!g),children:a?"เล่นแอนิเมชันต่อ":"พักแอนิเมชัน"}),e.jsx("button",{onClick:()=>T(t),children:"เล่นซ้ำ"})]})]}),e.jsx("p",{className:"services-sim-demo",children:"INTERACTIVE 2D DEMO · ภาพและตัวเลขจำลอง"}),e.jsx(pe,{step:t,screen:l,profile:h,installMode:k,trainingGroup:f,action:b,progress:m,paused:a,reduced:v},`${t}-${o}`),e.jsx("p",{className:"services-sim-pan",children:"เลื่อนภาพแนวนอนเพื่อดูรายละเอียดทั้งหมด"}),e.jsxs("div",{className:"services-sim-controls",children:[F.map(([g,S])=>e.jsx("button",{"aria-pressed":E===g,onClick:()=>A(g),children:S},g)),t===3&&e.jsx("button",{onClick:z,children:"เริ่มจำลองติดตั้งใหม่"})]}),e.jsx("p",{role:"status",className:"services-sim-status",children:y}),(t===3||t===4||t===5&&b!=="idle")&&e.jsxs("div",{className:"services-sim-progress",role:"progressbar","aria-label":"ความคืบหน้าตัวอย่างจำลอง","aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":m,children:[e.jsx("span",{style:{width:`${m}%`}}),e.jsxs("strong",{children:[m,"%"]})]}),e.jsxs("p",{className:"services-sim-note",children:["ตัวอย่างเพื่ออธิบายขั้นตอนบริการ ไม่ใช่การติดตั้ง อบรม หรือส่งคำขอ Support จริง รูปแบบระบบและขอบเขตบริการยืนยันตามที่ตกลง",v&&" · ใช้โหมดลดการเคลื่อนไหวตามอุปกรณ์"]})]})]})}function be(){const[n,i]=r.useState(null);return e.jsxs("section",{id:"services",className:"services-section services-interactive section-space","aria-labelledby":"services-heading",children:[e.jsxs("div",{className:"wrap-content",children:[e.jsxs("div",{className:"section-heading",children:[e.jsx("span",{className:"eyebrow",children:"OUR SERVICES"}),e.jsxs("h2",{id:"services-heading",children:["ดูแลครบตั้งแต่เริ่มต้น ",e.jsx("em",{children:"จนใช้งานจริง"})]}),e.jsx("p",{children:"กดแต่ละขั้นตอนเพื่อดูตัวอย่างการทำงาน ตั้งแต่สาธิตจนถึงดูแลหลังการขาย"}),e.jsx("span",{className:"heading-line"})]}),e.jsx("div",{className:"services-grid",children:O.map(([,t,c],l)=>e.jsxs("button",{className:"service-step","aria-label":`ดูแอนิเมชัน ${t}`,onClick:()=>i(l+1),children:[e.jsxs("div",{className:"service-art",children:[e.jsx("div",{className:"service-step-vector","aria-hidden":"true",dangerouslySetInnerHTML:{__html:ye[l]}}),e.jsx("span",{children:l+1})]}),e.jsx("span",{className:"service-step-title",children:t}),e.jsx("span",{className:"service-step-description",children:c}),e.jsx("span",{className:"service-animation-label",children:"ดูแอนิเมชัน ▸"})]},t))})]}),n&&e.jsx(we,{initialStep:n,onClose:()=>i(null)})]})}const Q=JSON.parse('[{"num":"01","title":"รับลูกค้า","desc":"รับข้อมูลและวิเคราะห์ความต้องการลูกค้าเบื้องต้น","icon":"<svg aria-hidden=\\"true\\" viewBox=\\"0 0 40 40\\" fill=\\"none\\">\\n            <circle cx=\\"20\\" cy=\\"14\\" r=\\"5\\" fill=\\"#0B3B75\\" />\\n            <path d=\\"M12 28c0-4.4 3.6-8 8-8s8 3.6 8 8\\" fill=\\"#0B3B75\\" />\\n            <circle cx=\\"10.5\\" cy=\\"16.5\\" r=\\"3.5\\" fill=\\"#1E66B3\\" />\\n            <path d=\\"M5 27.5c0-3 2.5-5.5 5.5-5.5 1.1 0 2.1.3 3 .9\\" stroke=\\"#1E66B3\\" stroke-width=\\"2.5\\" stroke-linecap=\\"round\\" />\\n            <circle cx=\\"29.5\\" cy=\\"16.5\\" r=\\"3.5\\" fill=\\"#1E66B3\\" />\\n            <path d=\\"M35 27.5c0-3-2.5-5.5-5.5-5.5-1.1 0-2.1.3-3 .9\\" stroke=\\"#1E66B3\\" stroke-width=\\"2.5\\" stroke-linecap=\\"round\\" />\\n          </svg>","hub":"<svg aria-hidden=\\"true\\" viewBox=\\"0 0 120 120\\"  fill=\\"none\\">\\n            \\n            <g class=\\"anim-slide-l\\">\\n              <circle cx=\\"30\\" cy=\\"54\\" r=\\"10\\" fill=\\"#60A5FA\\" />\\n              <path d=\\"M15 84c0-9 6.5-15 15-15s15 6 15 15\\" fill=\\"#1E66B3\\" />\\n            </g>\\n            <g class=\\"anim-slide-r\\">\\n              <circle cx=\\"90\\" cy=\\"54\\" r=\\"10\\" fill=\\"#60A5FA\\" />\\n              <path d=\\"M75 84c0-9 6.5-15 15-15s15 6 15 15\\" fill=\\"#1E66B3\\" />\\n            </g>\\n            \\n            <circle cx=\\"60\\" cy=\\"46\\" r=\\"13\\" fill=\\"#FFFFFF\\" />\\n            <path d=\\"M40 86c0-11 9-19 20-19s20 8 20 19\\" fill=\\"#E2E8F0\\" />\\n            \\n            <g class=\\"anim-pop-loop\\">\\n              <circle cx=\\"88\\" cy=\\"30\\" r=\\"13\\" fill=\\"#F2C94C\\" stroke=\\"#0B3B75\\" stroke-width=\\"2.5\\" />\\n              <path d=\\"M82 30l4 4 8-8\\" stroke=\\"#0B3B75\\" stroke-width=\\"3\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" />\\n            </g>\\n          </svg>"},{"num":"02","title":"ออกใบเสนอราคา","desc":"จัดทำข้อเสนอราคาและเปรียบเทียบเงื่อนไขประกัน","icon":"<svg aria-hidden=\\"true\\" viewBox=\\"0 0 40 40\\" fill=\\"none\\">\\n            <rect x=\\"8\\" y=\\"6\\" width=\\"20\\" height=\\"26\\" rx=\\"3\\" stroke=\\"#0B3B75\\" stroke-width=\\"2.5\\" fill=\\"#FFFFFF\\" />\\n            <line x1=\\"13\\" y1=\\"13\\" x2=\\"23\\" y2=\\"13\\" stroke=\\"#1E66B3\\" stroke-width=\\"2.2\\" stroke-linecap=\\"round\\" />\\n            <line x1=\\"13\\" y1=\\"19\\" x2=\\"21\\" y2=\\"19\\" stroke=\\"#1E66B3\\" stroke-width=\\"2.2\\" stroke-linecap=\\"round\\" />\\n            <circle cx=\\"28\\" cy=\\"27\\" r=\\"7\\" fill=\\"#0B3B75\\" stroke=\\"#F2C94C\\" stroke-width=\\"1.8\\" />\\n            <text x=\\"28\\" y=\\"30.5\\" text-anchor=\\"middle\\" fill=\\"#F2C94C\\" font-size=\\"9.5\\" font-weight=\\"800\\">฿</text>\\n          </svg>","hub":"<svg aria-hidden=\\"true\\" viewBox=\\"0 0 120 120\\"  fill=\\"none\\">\\n            <rect x=\\"26\\" y=\\"18\\" width=\\"58\\" height=\\"76\\" rx=\\"8\\" fill=\\"#FFFFFF\\" stroke=\\"#60A5FA\\" stroke-width=\\"2.5\\" />\\n            <line x1=\\"38\\" y1=\\"36\\" x2=\\"72\\" y2=\\"36\\" stroke=\\"#0B3B75\\" stroke-width=\\"4\\" stroke-linecap=\\"round\\" class=\\"anim-draw-line\\" />\\n            <line x1=\\"38\\" y1=\\"50\\" x2=\\"68\\" y2=\\"50\\" stroke=\\"#1E66B3\\" stroke-width=\\"3.5\\" stroke-linecap=\\"round\\" class=\\"anim-draw-line\\" />\\n            <line x1=\\"38\\" y1=\\"64\\" x2=\\"60\\" y2=\\"64\\" stroke=\\"#1E66B3\\" stroke-width=\\"3.5\\" stroke-linecap=\\"round\\" class=\\"anim-draw-line\\" />\\n            <line x1=\\"38\\" y1=\\"78\\" x2=\\"54\\" y2=\\"78\\" stroke=\\"#94A3B8\\" stroke-width=\\"3.5\\" stroke-linecap=\\"round\\" class=\\"anim-draw-line\\" />\\n            \\n            <g class=\\"anim-stamp\\">\\n              <circle cx=\\"84\\" cy=\\"78\\" r=\\"20\\" fill=\\"#F2C94C\\" stroke=\\"#0B3B75\\" stroke-width=\\"3\\" />\\n              <text x=\\"84\\" y=\\"86\\" text-anchor=\\"middle\\" fill=\\"#0B3B75\\" font-size=\\"22\\" font-weight=\\"800\\">฿</text>\\n            </g>\\n          </svg>"},{"num":"03","title":"รับชำระเงิน","desc":"รับชำระค่าเบี้ยประกันผ่านช่องทางที่สะดวก","icon":"<svg aria-hidden=\\"true\\" viewBox=\\"0 0 40 40\\" fill=\\"none\\">\\n            <circle cx=\\"24\\" cy=\\"13\\" r=\\"7.5\\" fill=\\"#F2C94C\\" stroke=\\"#0B3B75\\" stroke-width=\\"2\\" />\\n            <text x=\\"24\\" y=\\"16.5\\" text-anchor=\\"middle\\" fill=\\"#0B3B75\\" font-size=\\"10\\" font-weight=\\"800\\">฿</text>\\n            <path d=\\"M7 24h10l6 2.5h9a2.5 2.5 0 0 1 0 5H18l-5-2H7V24z\\" fill=\\"#0B3B75\\" />\\n          </svg>","hub":"<svg aria-hidden=\\"true\\" viewBox=\\"0 0 120 120\\"  fill=\\"none\\">\\n            \\n            <g class=\\"anim-coin-drop\\">\\n              <circle cx=\\"64\\" cy=\\"40\\" r=\\"21\\" fill=\\"#F2C94C\\" stroke=\\"#FFFFFF\\" stroke-width=\\"2.5\\" />\\n              <text x=\\"64\\" y=\\"48\\" text-anchor=\\"middle\\" fill=\\"#0B3B75\\" font-size=\\"24\\" font-weight=\\"800\\">฿</text>\\n            </g>\\n            \\n            <text x=\\"28\\" y=\\"34\\" fill=\\"#F2C94C\\" font-size=\\"16\\" class=\\"anim-sparkle\\">✦</text>\\n            <text x=\\"92\\" y=\\"44\\" fill=\\"#F2C94C\\" font-size=\\"14\\" class=\\"anim-sparkle\\">✦</text>\\n            \\n            <path d=\\"M18 76h24l16 6h34a7 7 0 0 1 0 14H46l-14-5H18V76z\\" fill=\\"#FFFFFF\\" />\\n            <rect x=\\"14\\" y=\\"73\\" width=\\"10\\" height=\\"22\\" rx=\\"3\\" fill=\\"#60A5FA\\" />\\n          </svg>"},{"num":"04","title":"ออกใบเสร็จ","desc":"ออกหลักฐานการรับชำระเงินอย่างถูกต้องรวดเร็ว","icon":"<svg aria-hidden=\\"true\\" viewBox=\\"0 0 40 40\\" fill=\\"none\\">\\n            <path d=\\"M10 7h20v26l-3.3-2.5-3.3 2.5-3.4-2.5-3.3 2.5-3.3-2.5L10 33V7z\\" fill=\\"#FFFFFF\\" stroke=\\"#0B3B75\\" stroke-width=\\"2.4\\" stroke-linejoin=\\"round\\" />\\n            <text x=\\"20\\" y=\\"23\\" text-anchor=\\"middle\\" fill=\\"#0B3B75\\" font-size=\\"13\\" font-weight=\\"800\\">฿</text>\\n          </svg>","hub":"<svg aria-hidden=\\"true\\" viewBox=\\"0 0 120 120\\"  fill=\\"none\\">\\n            \\n            <rect x=\\"22\\" y=\\"18\\" width=\\"76\\" height=\\"14\\" rx=\\"7\\" fill=\\"#1E66B3\\" stroke=\\"#60A5FA\\" stroke-width=\\"2\\" />\\n            \\n            <g class=\\"anim-receipt\\">\\n              <path d=\\"M32 26h56v68l-7-5-7 5-7-5-7 5-7-5-7 5-7-5-7 5V26z\\" fill=\\"#FFFFFF\\" />\\n              <text x=\\"60\\" y=\\"56\\" text-anchor=\\"middle\\" fill=\\"#0B3B75\\" font-size=\\"24\\" font-weight=\\"800\\">฿</text>\\n              <line x1=\\"42\\" y1=\\"70\\" x2=\\"78\\" y2=\\"70\\" stroke=\\"#94A3B8\\" stroke-width=\\"3\\" stroke-linecap=\\"round\\" />\\n              <line x1=\\"46\\" y1=\\"80\\" x2=\\"74\\" y2=\\"80\\" stroke=\\"#CBD5E1\\" stroke-width=\\"3\\" stroke-linecap=\\"round\\" />\\n            </g>\\n            \\n            <g class=\\"anim-pop-loop\\">\\n              <circle cx=\\"88\\" cy=\\"84\\" r=\\"14\\" fill=\\"#F2C94C\\" stroke=\\"#0B3B75\\" stroke-width=\\"2.5\\" />\\n              <path d=\\"M82 84l4 4 8-8\\" stroke=\\"#0B3B75\\" stroke-width=\\"3\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" />\\n            </g>\\n          </svg>"},{"num":"05","title":"ระบบบัญชี","desc":"บันทึกบัญชีรายรับ-รายจ่ายและตรวจสอบยอดอัตโนมัติ","icon":"<svg aria-hidden=\\"true\\" viewBox=\\"0 0 40 40\\" fill=\\"none\\">\\n            <rect x=\\"9\\" y=\\"6\\" width=\\"22\\" height=\\"28\\" rx=\\"4\\" fill=\\"#0B3B75\\" />\\n            <rect x=\\"13\\" y=\\"10\\" width=\\"14\\" height=\\"6\\" rx=\\"1.5\\" fill=\\"#F2C94C\\" />\\n            <rect x=\\"13\\" y=\\"19\\" width=\\"3.5\\" height=\\"3.5\\" rx=\\"1\\" fill=\\"#FFFFFF\\" />\\n            <rect x=\\"18.2\\" y=\\"19\\" width=\\"3.5\\" height=\\"3.5\\" rx=\\"1\\" fill=\\"#FFFFFF\\" />\\n            <rect x=\\"23.5\\" y=\\"19\\" width=\\"3.5\\" height=\\"3.5\\" rx=\\"1\\" fill=\\"#FFFFFF\\" />\\n            <rect x=\\"13\\" y=\\"25\\" width=\\"3.5\\" height=\\"3.5\\" rx=\\"1\\" fill=\\"#FFFFFF\\" />\\n            <rect x=\\"18.2\\" y=\\"25\\" width=\\"3.5\\" height=\\"3.5\\" rx=\\"1\\" fill=\\"#FFFFFF\\" />\\n            <rect x=\\"23.5\\" y=\\"25\\" width=\\"3.5\\" height=\\"3.5\\" rx=\\"1\\" fill=\\"#F2C94C\\" />\\n          </svg>","hub":"<svg aria-hidden=\\"true\\" viewBox=\\"0 0 120 120\\"  fill=\\"none\\">\\n            <rect x=\\"28\\" y=\\"16\\" width=\\"64\\" height=\\"86\\" rx=\\"10\\" fill=\\"#1E66B3\\" stroke=\\"#F2C94C\\" stroke-width=\\"2.5\\" />\\n            <rect x=\\"38\\" y=\\"26\\" width=\\"44\\" height=\\"18\\" rx=\\"4\\" fill=\\"#07264D\\" />\\n            <text x=\\"76\\" y=\\"39\\" text-anchor=\\"end\\" fill=\\"#F2C94C\\" font-size=\\"13\\" font-weight=\\"700\\">100.00</text>\\n            \\n            <rect x=\\"38\\" y=\\"52\\" width=\\"12\\" height=\\"12\\" rx=\\"3\\" class=\\"key-b1\\" />\\n            <rect x=\\"54\\" y=\\"52\\" width=\\"12\\" height=\\"12\\" rx=\\"3\\" class=\\"key-b2\\" />\\n            <rect x=\\"70\\" y=\\"52\\" width=\\"12\\" height=\\"12\\" rx=\\"3\\" class=\\"key-b3\\" />\\n            <rect x=\\"38\\" y=\\"70\\" width=\\"12\\" height=\\"12\\" rx=\\"3\\" class=\\"key-b4\\" />\\n            <rect x=\\"54\\" y=\\"70\\" width=\\"12\\" height=\\"12\\" rx=\\"3\\" class=\\"key-b1\\" />\\n            <rect x=\\"70\\" y=\\"70\\" width=\\"12\\" height=\\"22\\" rx=\\"3\\" fill=\\"#F2C94C\\" />\\n            <rect x=\\"38\\" y=\\"86\\" width=\\"28\\" height=\\"6\\" rx=\\"3\\" fill=\\"#60A5FA\\" />\\n          </svg>"},{"num":"06","title":"ระบบการเงิน","desc":"บริหารจัดการกระแสเงินสดและรายการรับ-จ่าย","icon":"<svg aria-hidden=\\"true\\" viewBox=\\"0 0 40 40\\" fill=\\"none\\">\\n            <ellipse cx=\\"15\\" cy=\\"14\\" rx=\\"7\\" ry=\\"3\\" fill=\\"#1E66B3\\" stroke=\\"#0B3B75\\" stroke-width=\\"1.8\\" />\\n            <path d=\\"M8 14v13c0 1.7 3.1 3 7 3s7-1.3 7-3V14\\" stroke=\\"#0B3B75\\" stroke-width=\\"1.8\\" fill=\\"#FFFFFF\\" />\\n            <circle cx=\\"27\\" cy=\\"24\\" r=\\"7.5\\" fill=\\"#F2C94C\\" stroke=\\"#0B3B75\\" stroke-width=\\"2\\" />\\n            <text x=\\"27\\" y=\\"27.5\\" text-anchor=\\"middle\\" fill=\\"#0B3B75\\" font-size=\\"10\\" font-weight=\\"800\\">฿</text>\\n          </svg>","hub":"<svg aria-hidden=\\"true\\" viewBox=\\"0 0 120 120\\"  fill=\\"none\\">\\n            \\n            <g class=\\"anim-spin-slow\\">\\n              <circle cx=\\"60\\" cy=\\"60\\" r=\\"46\\" stroke=\\"#F2C94C\\" stroke-width=\\"2.5\\" stroke-dasharray=\\"16 12\\" opacity=\\"0.7\\" />\\n            </g>\\n            \\n            <g class=\\"anim-stack-1\\">\\n              <ellipse cx=\\"42\\" cy=\\"82\\" rx=\\"18\\" ry=\\"6\\" fill=\\"#D9A514\\" />\\n              <ellipse cx=\\"42\\" cy=\\"72\\" rx=\\"18\\" ry=\\"6\\" fill=\\"#F2C94C\\" />\\n              <ellipse cx=\\"42\\" cy=\\"62\\" rx=\\"18\\" ry=\\"6\\" fill=\\"#D9A514\\" />\\n              <ellipse cx=\\"42\\" cy=\\"52\\" rx=\\"18\\" ry=\\"6\\" fill=\\"#F2C94C\\" stroke=\\"#FFFFFF\\" stroke-width=\\"1.5\\" />\\n            </g>\\n            \\n            <g class=\\"anim-stack-2\\">\\n              <circle cx=\\"78\\" cy=\\"68\\" r=\\"20\\" fill=\\"#F2C94C\\" stroke=\\"#0B3B75\\" stroke-width=\\"2.5\\" />\\n              <text x=\\"78\\" y=\\"76\\" text-anchor=\\"middle\\" fill=\\"#0B3B75\\" font-size=\\"22\\" font-weight=\\"800\\">฿</text>\\n            </g>\\n          </svg>"},{"num":"07","title":"ระบบการเก็บเอกสาร","desc":"จัดเก็บกรมธรรม์ ใบเสร็จ และหลักฐานอย่างเป็นระบบ","icon":"<svg aria-hidden=\\"true\\" viewBox=\\"0 0 40 40\\" fill=\\"none\\">\\n            <path d=\\"M6 14a3 3 0 0 1 3-3h7l3 3h12a3 3 0 0 1 3 3v13a3 3 0 0 1-3 3H9a3 3 0 0 1-3-3V14z\\" fill=\\"#F2C94C\\" stroke=\\"#0B3B75\\" stroke-width=\\"2.2\\" />\\n            <rect x=\\"12\\" y=\\"16\\" width=\\"16\\" height=\\"4\\" rx=\\"1\\" fill=\\"#FFFFFF\\" />\\n          </svg>","hub":"<svg aria-hidden=\\"true\\" viewBox=\\"0 0 120 120\\"  fill=\\"none\\">\\n            \\n            <path d=\\"M18 42a6 6 0 0 1 6-6h22l8 8h42a6 6 0 0 1 6 6v42a6 6 0 0 1-6 6H24a6 6 0 0 1-6-6V42z\\" fill=\\"#D9A514\\" />\\n            \\n            <g class=\\"anim-doc-in\\">\\n              <rect x=\\"30\\" y=\\"24\\" width=\\"60\\" height=\\"46\\" rx=\\"5\\" fill=\\"#FFFFFF\\" stroke=\\"#60A5FA\\" stroke-width=\\"2\\" />\\n              <line x1=\\"40\\" y1=\\"38\\" x2=\\"80\\" y2=\\"38\\" stroke=\\"#0B3B75\\" stroke-width=\\"3\\" stroke-linecap=\\"round\\" />\\n              <line x1=\\"40\\" y1=\\"48\\" x2=\\"72\\" y2=\\"48\\" stroke=\\"#1E66B3\\" stroke-width=\\"3\\" stroke-linecap=\\"round\\" />\\n            </g>\\n            \\n            <path d=\\"M16 54h88l-5 40a6 6 0 0 1-6 5H27a6 6 0 0 1-6-5l-5-40z\\" fill=\\"#F2C94C\\" stroke=\\"#0B3B75\\" stroke-width=\\"2\\" />\\n            \\n            <path d=\\"M60 64l11 4.5v8.5c0 6.5-4.7 11.5-11 13.5-6.3-2-11-7-11-13.5v-8.5L60 64z\\" fill=\\"#0B3B75\\" />\\n            <path d=\\"M55.5 76.5l3 3 6-6\\" stroke=\\"#F2C94C\\" stroke-width=\\"2.5\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" />\\n          </svg>"},{"num":"08","title":"ระบบรายงาน","desc":"สรุปผลประกอบการและแดชบอร์ดสำหรับผู้บริหาร","icon":"<svg aria-hidden=\\"true\\" viewBox=\\"0 0 40 40\\" fill=\\"none\\">\\n            <rect x=\\"6\\" y=\\"21\\" width=\\"5\\" height=\\"11\\" rx=\\"1.5\\" fill=\\"#1E66B3\\" />\\n            <rect x=\\"13\\" y=\\"15\\" width=\\"5\\" height=\\"17\\" rx=\\"1.5\\" fill=\\"#0B3B75\\" />\\n            <rect x=\\"20\\" y=\\"10\\" width=\\"5\\" height=\\"22\\" rx=\\"1.5\\" fill=\\"#1E66B3\\" />\\n            <circle cx=\\"31\\" cy=\\"24\\" r=\\"6.5\\" fill=\\"#0B3B75\\" />\\n            <path d=\\"M31 24V17.5A6.5 6.5 0 0 1 37.5 24H31z\\" fill=\\"#F2C94C\\" />\\n          </svg>","hub":"<svg aria-hidden=\\"true\\" viewBox=\\"0 0 120 120\\"  fill=\\"none\\">\\n            \\n            <rect x=\\"18\\" y=\\"64\\" width=\\"14\\" height=\\"34\\" rx=\\"4\\" fill=\\"#60A5FA\\" class=\\"anim-bar-1\\" />\\n            <rect x=\\"38\\" y=\\"46\\" width=\\"14\\" height=\\"52\\" rx=\\"4\\" fill=\\"#FFFFFF\\" class=\\"anim-bar-2\\" />\\n            <rect x=\\"58\\" y=\\"30\\" width=\\"14\\" height=\\"68\\" rx=\\"4\\" fill=\\"#F2C94C\\" class=\\"anim-bar-3\\" />\\n            \\n            <circle cx=\\"92\\" cy=\\"74\\" r=\\"20\\" fill=\\"#1E66B3\\" stroke=\\"#FFFFFF\\" stroke-width=\\"2\\" />\\n            <path d=\\"M92 74V54A20 20 0 0 1 112 74H92z\\" fill=\\"#F2C94C\\" class=\\"anim-pie-slice\\" />\\n          </svg>"},{"num":"09","title":"ระบบภาษีธุรกิจ","desc":"จัดเตรียมข้อมูลภาษีซื้อ–ภาษีขายตามฟังก์ชันที่รองรับ","icon":"<svg aria-hidden=\\"true\\" viewBox=\\"0 0 40 40\\" fill=\\"none\\">\\n            <rect x=\\"7\\" y=\\"7\\" width=\\"22\\" height=\\"26\\" rx=\\"3\\" fill=\\"#FFFFFF\\" stroke=\\"#0B3B75\\" stroke-width=\\"2.4\\" />\\n            <text x=\\"18\\" y=\\"18\\" text-anchor=\\"middle\\" fill=\\"#0B3B75\\" font-size=\\"8.5\\" font-weight=\\"800\\">TAX</text>\\n            <line x1=\\"11\\" y1=\\"24\\" x2=\\"21\\" y2=\\"24\\" stroke=\\"#1E66B3\\" stroke-width=\\"2.2\\" stroke-linecap=\\"round\\" />\\n            <circle cx=\\"29\\" cy=\\"27\\" r=\\"7\\" fill=\\"#0B3B75\\" stroke=\\"#F2C94C\\" stroke-width=\\"1.8\\" />\\n            <text x=\\"29\\" y=\\"30.5\\" text-anchor=\\"middle\\" fill=\\"#F2C94C\\" font-size=\\"9\\" font-weight=\\"800\\">%</text>\\n          </svg>","hub":"<svg aria-hidden=\\"true\\" viewBox=\\"0 0 120 120\\"  fill=\\"none\\">\\n            <rect x=\\"22\\" y=\\"18\\" width=\\"64\\" height=\\"80\\" rx=\\"8\\" fill=\\"#FFFFFF\\" stroke=\\"#60A5FA\\" stroke-width=\\"2.5\\" />\\n            <text x=\\"54\\" y=\\"46\\" text-anchor=\\"middle\\" fill=\\"#0B3B75\\" font-size=\\"20\\" font-weight=\\"800\\">TAX</text>\\n            <line x1=\\"34\\" y1=\\"62\\" x2=\\"74\\" y2=\\"62\\" stroke=\\"#1E66B3\\" stroke-width=\\"4\\" stroke-linecap=\\"round\\" class=\\"anim-draw-line\\" />\\n            <line x1=\\"34\\" y1=\\"76\\" x2=\\"62\\" y2=\\"76\\" stroke=\\"#94A3B8\\" stroke-width=\\"4\\" stroke-linecap=\\"round\\" class=\\"anim-draw-line\\" />\\n            \\n            <g class=\\"anim-tax-badge\\">\\n              <circle cx=\\"88\\" cy=\\"76\\" r=\\"20\\" fill=\\"#F2C94C\\" stroke=\\"#0B3B75\\" stroke-width=\\"3\\" />\\n              <text x=\\"88\\" y=\\"84\\" text-anchor=\\"middle\\" fill=\\"#0B3B75\\" font-size=\\"21\\" font-weight=\\"800\\">%</text>\\n            </g>\\n          </svg>"}]');function ke(){const n=r.useRef(null),i=r.useRef(null),t=r.useRef(0),[c,l]=r.useState(0),[u,h]=r.useState(3e3),[p,k]=r.useState(()=>matchMedia("(prefers-reduced-motion: reduce)").matches),[C,f]=r.useState(()=>!matchMedia("(prefers-reduced-motion: reduce)").matches),[w,b]=r.useState(!1),[d,m]=r.useState(!document.hidden),[j,o]=r.useState(!1),[s,a]=r.useState(!1),[B,v]=r.useState(!1),L=(c%9+9)%9,x=Q[L],M=C&&w&&d&&!p&&!j&&!s;function z(){t.current=0,i.current&&(i.current.style.strokeDashoffset="100")}function T(y){z(),v(!1),l(F=>F+y)}function P(y){let F=y-L;F>4&&(F-=9),F<-4&&(F+=9),T(F)}return r.useEffect(()=>{const y=matchMedia("(prefers-reduced-motion: reduce)"),F=()=>{k(y.matches),y.matches&&f(!1)},E=()=>m(!document.hidden),A=new IntersectionObserver(([g])=>b(g.isIntersecting),{threshold:.15});return A.observe(n.current),y.addEventListener("change",F),document.addEventListener("visibilitychange",E),()=>{A.disconnect(),y.removeEventListener("change",F),document.removeEventListener("visibilitychange",E)}},[]),r.useEffect(()=>{if(!M)return;let y,F;function E(A){F!==void 0&&(t.current+=Math.min(A-F,100)),F=A,t.current>=u&&(t.current%=u,l(g=>g+1)),i.current&&(i.current.style.strokeDashoffset=String(100-t.current/u*100)),y=requestAnimationFrame(E)}return y=requestAnimationFrame(E),()=>cancelAnimationFrame(y)},[M,u]),e.jsxs("div",{ref:n,className:"why-cycle","data-step":L+1,"data-speed":u,"data-playing":C,"data-running":M,children:[e.jsxs("div",{className:"why-cycle-intro",children:[e.jsx("span",{children:"ONE CONNECTED WORKFLOW"}),e.jsx("h3",{children:"เชื่อมทุกขั้นตอนธุรกิจไว้ในระบบเดียว"}),e.jsx("p",{children:"เลือกขั้นตอนบนวงล้อ เพื่อดูภาพตัวอย่างการทำงาน"})]}),e.jsxs("div",{className:"why-cycle-stage",onPointerEnter:y=>{y.pointerType==="mouse"&&o(!0)},onPointerLeave:()=>o(!1),onFocusCapture:()=>a(!0),onBlurCapture:y=>{y.currentTarget.contains(y.relatedTarget)||a(!1)},children:[e.jsxs("svg",{className:"why-cycle-orbit",viewBox:"0 0 600 600","aria-hidden":"true",children:[e.jsx("circle",{cx:"300",cy:"300",r:"228"}),e.jsx("circle",{cx:"300",cy:"300",r:"174"})]}),e.jsx("div",{className:"why-cycle-rotor",style:{transform:`rotate(${-c*40}deg)`},children:Q.map((y,F)=>{const E=(F*40-90)*Math.PI/180;return e.jsx("div",{className:"why-cycle-position",style:{left:`${50+Math.cos(E)*38}%`,top:`${50+Math.sin(E)*38}%`},children:e.jsxs("button",{type:"button",className:"why-cycle-node","aria-label":`ขั้นตอน ${y.num} ${y.title}`,"aria-pressed":F===L,onClick:()=>P(F),style:{transform:`rotate(${c*40}deg)`},children:[e.jsx("span",{className:"why-cycle-number",children:y.num}),e.jsx("span",{className:"why-cycle-icon",dangerouslySetInnerHTML:{__html:y.icon}}),e.jsx("span",{className:"why-cycle-label",children:y.title})]})},y.num)})}),e.jsxs("div",{className:"why-cycle-hub",children:[e.jsxs("svg",{className:"why-cycle-progress",viewBox:"0 0 100 100","aria-hidden":"true",children:[e.jsx("circle",{cx:"50",cy:"50",r:"47"}),e.jsx("circle",{ref:i,cx:"50",cy:"50",r:"47",pathLength:"100",strokeDasharray:"100",strokeDashoffset:"100"})]}),B?e.jsxs("div",{className:"why-cycle-cover",children:[e.jsx("span",{className:"why-cycle-shield",children:"✓"}),e.jsx("strong",{children:"V InsurTech"}),e.jsxs("span",{children:["ครบทุกขั้นตอน",e.jsx("br",{}),"ธุรกิจประกันภัย"]})]}):e.jsxs("div",{className:"why-cycle-hub-content",children:[e.jsxs("span",{className:"why-cycle-step",children:["STEP ",x.num]}),e.jsx("div",{className:"why-cycle-art",dangerouslySetInnerHTML:{__html:x.hub}}),e.jsx("strong",{children:x.title})]},x.num)]})]}),e.jsxs("div",{className:"why-cycle-caption","aria-live":C?"off":"polite",children:[e.jsxs("span",{children:[x.num," / 09"]}),e.jsx("h4",{children:x.title}),e.jsx("p",{className:"why-cycle-description",children:x.desc})]}),e.jsxs("div",{className:"why-cycle-controls",role:"group","aria-label":"ควบคุมวงล้อ",children:[e.jsx("button",{type:"button","aria-label":"ขั้นตอนก่อนหน้า",onClick:()=>T(-1),children:"←"}),e.jsx("button",{type:"button",className:"why-cycle-play",disabled:p,"aria-label":C?"พักวงล้อ":"เล่นวงล้อต่อ",onClick:()=>f(y=>!y),children:C?"Ⅱ พักวงล้อ":"▶ เล่นต่อ"}),e.jsx("button",{type:"button","aria-label":"ขั้นตอนถัดไป",onClick:()=>T(1),children:"→"}),e.jsx("button",{type:"button",className:"why-cycle-cover-toggle","aria-label":B?"กลับดูขั้นตอน":"สลับดูหน้าปก","aria-pressed":B,onClick:()=>v(y=>!y),children:B?"ดูขั้นตอน":"ดูหน้าปก"})]}),e.jsxs("div",{className:"why-cycle-speed",role:"group","aria-label":"ความเร็ววงล้อ",children:[e.jsx("span",{children:"เปลี่ยนขั้นตอนทุก"}),[2e3,3e3,5e3].map(y=>e.jsxs("button",{type:"button","aria-label":`${y/1e3} วินาทีต่อขั้นตอน`,"aria-pressed":u===y,onClick:()=>{z(),h(y)},children:[y/1e3," วิ"]},y))]}),e.jsx("p",{className:"why-cycle-note",children:p?"ปิดการหมุนอัตโนมัติตามการตั้งค่าลดการเคลื่อนไหวของอุปกรณ์ · เลือกดูแต่ละขั้นตอนได้":"หมุนอัตโนมัติ · หยุดชั่วคราวเมื่อชี้หรือเลือกใช้งานวงล้อ"}),e.jsx("p",{className:"why-cycle-note",children:"ภาพจำลองลำดับการทำงาน · ฟังก์ชันขึ้นอยู่กับผลิตภัณฑ์และบริการที่เลือก"})]})}const je=`<svg aria-hidden="true" viewBox="0 0 160 150" fill="none" xmlns="http://www.w3.org/2000/svg" >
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
            </svg>`,ve=`<svg aria-hidden="true" viewBox="0 0 160 150" fill="none" xmlns="http://www.w3.org/2000/svg" >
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
            </svg>`,Ce=`<svg aria-hidden="true" viewBox="0 0 165 150" fill="none" xmlns="http://www.w3.org/2000/svg" >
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
            </svg>`,Ne=`<svg aria-hidden="true" viewBox="0 0 800 370"  xmlns="http://www.w3.org/2000/svg">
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
            </svg>`,Be=`<svg aria-hidden="true" viewBox="0 0 800 370"  xmlns="http://www.w3.org/2000/svg">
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
            </svg>`,Fe=`<svg aria-hidden="true" viewBox="0 0 800 370"  xmlns="http://www.w3.org/2000/svg">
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
            </svg>`,Me={offline:je,online:ve,hybrid:Ce},Se={offline:Ne,online:Be,hybrid:Fe},$={offline:["ระบบออฟไลน์","จำลองการรับส่งข้อมูลผ่านเซิร์ฟเวอร์ภายในองค์กร เฉพาะฟังก์ชันที่รองรับการทำงานออฟไลน์"],online:["ระบบออนไลน์","จำลองการเชื่อมต่ออุปกรณ์ที่รองรับกับ Cloud และการส่งอัปเดตจากส่วนกลาง"],hybrid:["ระบบผสมผสาน","จำลอง Local + Cloud การพักคิวเมื่อเน็ตขัดข้อง และการซิงค์เมื่อกลับมาเชื่อมต่อ"]};function Le(){const[n,i]=r.useState(()=>matchMedia("(prefers-reduced-motion: reduce)").matches);return r.useEffect(()=>{const t=matchMedia("(prefers-reduced-motion: reduce)"),c=()=>i(t.matches);return t.addEventListener("change",c),()=>t.removeEventListener("change",c)},[]),n}function ze({type:n,label:i}){return e.jsx("div",{className:"install-header-vector",role:"img","aria-label":i,dangerouslySetInnerHTML:{__html:Me[n]}})}function Ee({type:n,outage:i,updateState:t,mode:c,progress:l,paused:u,reduced:h}){const p=r.useRef(null);return r.useEffect(()=>{const k=p.current,C=k.querySelector("svg"),f=d=>k.querySelector(`#${d}`),w=(d,m,j)=>f(d)?.setAttribute(m,String(j)),b=(d,m)=>{const j=f(d);j&&(j.textContent=m)};if(n==="offline"){f("offlineOutageMark").classList.toggle("hidden",!i),w("offlineDomeBorder","stroke",i?"#10b981":"#38bdf8"),w("offlineDomeRipple","opacity",i?".9":"0"),f("offlineDomeRipple").classList.toggle("shield-ripple",i),b("offlineNetStateLabel",i?"(ขาดการเชื่อมต่อ)":"(ฟังก์ชันภายในที่รองรับ)"),w("offlineNetStateLabel","fill",i?"#f87171":"#94a3b8");for(const d of["lanPath1","lanPath2","lanPath3"])w(d,"stroke",i?"#10b981":"#38bdf8");k.querySelectorAll(".offline-packet").forEach(d=>d.setAttribute("fill",i?"#34d399":"#7dd3fc"))}if(n==="online"&&(f("onlineUpdateGear").classList.toggle("hidden",t!=="updating"),k.querySelectorAll(".online-updated-badge").forEach(d=>{d.classList.toggle("hidden",t!=="complete"),d.classList.toggle("pop-in",t==="complete")})),n==="hybrid"){const d=c==="failover",m=c==="resync"&&l<100;for(const j of["hybridBridgeLineTop","hybridBridgeLineBot"])f(j).setAttribute("class",d?"flow-line flow-paused":m?"flow-line-fast":"flow-line");f("hybridSyncPackets").style.display=d?"none":"inline",f("hybridSyncIcon").setAttribute("class",d?"spin-slow spin-paused":m?"spin-fast":"spin-slow"),w("hybridSyncCircle","stroke",d?"#f59e0b":m?"#22d3ee":"#c084fc"),w("hybridBridgeBadgeBg","fill",d?"#92400e":m?"#0e7490":c==="resync"?"#065f46":"#4c1d95"),b("hybridBridgeBadgeText",d?"พักคิว / รอซิงค์":m?`กำลังซิงค์ ${l}%`:c==="resync"?"✓ ซิงค์สำเร็จ 100%":"Local + Cloud Sync")}u||h?C.pauseAnimations():C.unpauseAnimations()},[n,i,t,c,l,u,h]),e.jsx("div",{ref:p,className:`install-stage-vector install-stage-${n}`,role:"img",tabIndex:0,"aria-label":`ภาพเคลื่อนไหวจำลอง${$[n][0]}`,dangerouslySetInnerHTML:{__html:Se[n]}})}function Te({initialType:n,onClose:i}){const[t,c]=r.useState(n),[l,u]=r.useState(!1),[h,p]=r.useState("idle"),[k,C]=r.useState("normal"),[f,w]=r.useState(0),[b,d]=r.useState(!1),[m,j]=r.useState(0),o=Le(),s=r.useRef(null),a=r.useRef(document.activeElement);r.useEffect(()=>{const x=s.current,M=document.body.style.overflow;return x.showModal(),document.body.style.overflow="hidden",()=>{x.open&&x.close(),document.body.style.overflow=M,a.current?.isConnected&&a.current.focus({preventScroll:!0})}},[]),r.useEffect(()=>{if(t!=="online"||h!=="updating"||b)return;const x=setTimeout(()=>p("complete"),1e3);return()=>clearTimeout(x)},[t,h,b]),r.useEffect(()=>{if(t!=="hybrid"||k!=="resync"||b)return;const x=setInterval(()=>w(M=>{const z=Math.min(100,M+10);return z===100&&clearInterval(x),z}),180);return()=>clearInterval(x)},[t,k,b,m]);function B(x){c(x),u(!1),p("idle"),C("normal"),w(0),j(M=>M+1)}function v(x){C(x),w(0),j(M=>M+1)}const L=t==="offline"?l?"จำลองเน็ตขัดข้อง: ฟังก์ชันภายในที่รองรับยังทำงานผ่าน Local LAN":"รับส่งข้อมูลภายใน Local LAN ตามปกติ":t==="online"?h==="updating"?"กำลังจำลองส่งอัปเดตจาก Cloud…":h==="complete"?"อัปเดตสำเร็จในอุปกรณ์จำลอง":"อุปกรณ์จำลองเชื่อมต่อกับ Cloud":k==="failover"?"จำลองเน็ตขัดข้อง: ทำงานภายในและพักคิวรอซิงค์":k==="resync"?f<100?`กำลังซิงค์ข้อมูลจำลอง ${f}%`:"ซิงค์สำเร็จ 100% ในตัวอย่างจำลอง":"โหมดปกติ: จำลองการเชื่อมต่อ Local และ Cloud";return e.jsxs("dialog",{ref:s,className:"install-simulator","aria-label":"จำลองการทำงานของระบบติดตั้ง","data-paused":b,"data-reduced-motion":o,onCancel:i,onClick:x=>{x.target===x.currentTarget&&i()},children:[e.jsxs("div",{className:"install-sim-toolbar",children:[e.jsx("div",{className:"install-sim-switch",role:"group","aria-label":"เลือกรูปแบบการติดตั้ง",children:Object.entries($).map(([x,[M]])=>e.jsx("button",{type:"button","aria-pressed":t===x,onClick:()=>B(x),children:M},x))}),e.jsxs("div",{className:"install-sim-tools",children:[e.jsx("button",{onClick:()=>d(x=>!x),children:b?"เล่นแอนิเมชันต่อ":"พักแอนิเมชัน"}),e.jsxs("button",{onClick:()=>B(t),children:[e.jsx(N,{name:"refresh"}),"เล่นซ้ำ"]}),e.jsx("button",{"aria-label":"ปิดหน้าต่างแอนิเมชัน",onClick:i,children:e.jsx(N,{name:"close"})})]})]}),e.jsxs("div",{className:"install-sim-content",children:[e.jsx("span",{className:"install-sim-demo",children:"INTERACTIVE 2D DEMO · ภาพจำลองการทำงาน"}),e.jsx("h2",{children:$[t][0]}),e.jsx("p",{className:"install-sim-description",children:$[t][1]}),e.jsx("p",{role:"status",className:"install-sim-status",children:L}),e.jsx(Ee,{type:t,outage:l,updateState:h,mode:k,progress:f,paused:b,reduced:o},`${t}-${m}`),e.jsx("p",{className:"install-sim-pan-hint",children:"เลื่อนภาพแนวนอนเพื่อดูแผนภาพทั้งหมด"}),e.jsxs("div",{className:"install-sim-controls",children:[t==="offline"&&e.jsxs(e.Fragment,{children:[e.jsx("p",{children:"ลองตัดการเชื่อมต่อภายนอก แล้วดูเส้นทางรับส่งข้อมูลภายในองค์กร"}),e.jsx("button",{"aria-pressed":l,onClick:()=>u(x=>!x),children:l?"กู้คืนอินเทอร์เน็ต":"จำลองอินเทอร์เน็ตขัดข้อง"})]}),t==="online"&&e.jsxs(e.Fragment,{children:[e.jsx("p",{children:"จำลองการส่งอัปเดตจากส่วนกลางไปยังอุปกรณ์ที่เชื่อมต่อ"}),e.jsx("button",{disabled:h==="updating",onClick:()=>p("updating"),children:"จำลองอัปเดตจาก Cloud"})]}),t==="hybrid"&&e.jsxs(e.Fragment,{children:[e.jsx("p",{children:"เลือกสถานการณ์เพื่อดูการรับส่งข้อมูลระหว่าง Local และ Cloud"}),e.jsx("div",{className:"install-sim-modes",children:[["normal","โหมดปกติ"],["failover","เน็ตล่ม / พักคิว"],["resync","เน็ตกลับมา / ซิงค์ใหม่"]].map(([x,M])=>e.jsx("button",{"aria-pressed":k===x,onClick:()=>v(x),children:M},x))}),k==="resync"&&e.jsxs("div",{className:"install-sim-progress",role:"progressbar","aria-label":"ความคืบหน้าการซิงค์จำลอง","aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":f,children:[e.jsx("span",{style:{width:`${f}%`}}),e.jsxs("strong",{children:[f,"%"]})]})]})]}),e.jsxs("p",{className:"install-sim-note",children:["ภาพและสถานะเป็นการจำลองเพื่ออธิบายแนวทางติดตั้ง ความสามารถจริงและรูปแบบการซิงค์ขึ้นอยู่กับฟังก์ชันและบริการที่เลือก",o&&" · ใช้โหมดลดการเคลื่อนไหวตามการตั้งค่าอุปกรณ์"]})]})]})}const Ae=[{id:"offline",label:"Offline",title:"ระบบออฟไลน์",subtitle:"ติดตั้งและจัดเก็บข้อมูลภายในองค์กรของคุณ",image:"offline-server",alt:"เซิร์ฟเวอร์ภายในองค์กรพร้อมโล่และกุญแจ",features:["ติดตั้งบนเซิร์ฟเวอร์ของผู้ใช้บริการ","จัดเก็บข้อมูลภายในองค์กรโดยตรง","ใช้งานได้แม้อินเทอร์เน็ตขัดข้อง เฉพาะฟังก์ชันที่รองรับ","ควบคุมข้อมูลและความปลอดภัยได้เอง"],fit:"องค์กรที่ต้องการควบคุมข้อมูลเอง และมีโครงสร้าง IT ภายใน",icon:"server"},{id:"online",label:"Online",title:"ระบบออนไลน์",subtitle:"ใช้งานผ่าน Cloud จากหลายสถานที่",image:"online-cloud",alt:"คลาวด์และฐานข้อมูลพร้อมลูกศรรับส่งข้อมูล",features:["กำหนดสิทธิ์และจัดการข้อมูลบน Cloud","เข้าถึงข้อมูลจากอุปกรณ์ที่รองรับ","สะดวกในการดูแลและอัปเดตระบบ","ลดภาระการดูแลด้าน Server และ IT"],fit:"ธุรกิจที่ต้องการความสะดวก รวดเร็ว และลดภาระการดูแลระบบ",icon:"cloud"},{id:"hybrid",label:"Hybrid",title:"ระบบผสมผสาน",subtitle:"รวมจุดแข็งของ Offline และ Online ไว้ในระบบเดียว",image:"hybrid-server-cloud",alt:"เซิร์ฟเวอร์เชื่อมต่อคลาวด์ด้วยลูกศรซิงก์ข้อมูล",features:["ผสานการทำงาน Offline และ Online","จัดเก็บข้อมูลภายในและเชื่อมต่อออนไลน์","รองรับความต่อเนื่องในการทำงาน","ยืดหยุ่นและเหมาะกับองค์กรที่เติบโต"],fit:"องค์กรที่ต้องการทั้งความปลอดภัยและการเข้าถึงที่ยืดหยุ่น",icon:"hybrid"}],Ie=[["shield","ปลอดภัย","ข้อมูลเป็นของคุณ"],["settings","ยืดหยุ่น","ตามรูปแบบธุรกิจ"],["growth","รองรับ","การเติบโต"],["refresh","ดูแลและอัปเดต","อย่างต่อเนื่อง"]];function Re({onRequest:n}){const i=r.useRef(null),[t,c]=r.useState(null);return r.useEffect(()=>{const l=i.current,u=new IntersectionObserver(([h])=>{h.isIntersecting&&(l.classList.add("is-in-view"),u.disconnect())},{threshold:.08});return u.observe(l),()=>u.disconnect()},[]),e.jsxs("section",{ref:i,id:"installation",className:"installation-v2","aria-labelledby":"installation-heading",children:[e.jsxs("div",{className:"install-container",children:[e.jsxs("header",{className:"install-heading",children:[e.jsx("span",{className:"install-eyebrow",children:"FLEXIBLE INSTALLATION"}),e.jsxs("h2",{id:"installation-heading",children:["เลือกรูปแบบการติดตั้ง ",e.jsx("em",{children:"ได้ตามความต้องการ"})]}),e.jsx("p",{children:"3 ทางเลือกที่ยืดหยุ่น ปลอดภัย และรองรับการเติบโตของธุรกิจประกันภัย"}),e.jsx("span",{className:"install-underline"})]}),e.jsx("div",{className:"install-cards",children:Ae.map(l=>e.jsxs("article",{className:`install-card install-${l.id}`,"data-installation":l.id,children:[e.jsxs("div",{className:"install-card-header",children:[e.jsxs("div",{className:"install-card-copy",children:[e.jsx("span",{className:"install-badge",children:l.label.toUpperCase()}),e.jsx("h3",{children:l.title}),e.jsx("p",{children:l.subtitle})]}),e.jsx(ze,{type:l.id,label:l.alt})]}),e.jsxs("div",{className:"install-card-body",children:[e.jsxs("button",{className:"install-animation-button","aria-label":`ดูแอนิเมชัน ${l.label}`,onClick:()=>c(l.id),children:[e.jsx(N,{name:"presentation"}),"ดูแอนิเมชันการทำงาน",e.jsx(N,{name:"arrowRight"})]}),e.jsx("ul",{children:l.features.map(u=>e.jsxs("li",{children:[e.jsx("span",{className:"install-check",children:e.jsx(N,{name:"check"})}),e.jsx("span",{children:u})]},u))}),e.jsxs("button",{className:"install-fit","aria-label":`สอบถามการติดตั้ง ${l.label}`,onClick:()=>n({installation:l.label,interest:"installation"}),children:[e.jsx(N,{name:l.icon}),e.jsxs("span",{children:[e.jsx("strong",{children:"เหมาะสำหรับ"}),e.jsx("span",{children:l.fit})]})]})]})]},l.id))}),e.jsxs("div",{className:"install-bottom",children:[e.jsxs("div",{className:"install-strengths",children:[e.jsxs("div",{className:"install-strength-brand",children:[e.jsx(N,{name:"target"}),e.jsxs("span",{children:["จุดเด่นของการติดตั้ง",e.jsx("strong",{children:"V InsurTech"})]})]}),Ie.map(([l,u,h])=>e.jsxs("div",{className:"install-strength",children:[e.jsx(N,{name:l}),e.jsxs("span",{children:[e.jsx("strong",{children:u}),e.jsx("span",{children:h})]})]},l))]}),e.jsxs("button",{className:"install-cta",onClick:()=>n({interest:"installation"}),children:[e.jsx(N,{name:"calendar"}),e.jsxs("span",{children:["ปรึกษาและเลือก",e.jsx("strong",{children:"รูปแบบที่เหมาะกับธุรกิจของคุณ"})]}),e.jsx(N,{name:"arrowRight"})]})]})]}),t&&e.jsx(Te,{initialType:t,onClose:()=>c(null)})]})}function Oe({preference:n,config:i}){const[t,c]=r.useState({fullName:"",company:"",phone:"",email:"",interest:"demo",installation:"",products:["v-insurtech"]}),[l,u]=r.useState({}),[h,p]=r.useState(""),[k,C]=r.useState(""),[f,w]=r.useState(!1),b=r.useRef(null),[d,m]=r.useState("");r.useEffect(()=>{m(""),C(""),p("")},[t]),r.useEffect(()=>{c(s=>({...s,...n.interest?{interest:n.interest}:{},...n.installation?{installation:n.installation}:{},...n.product?{products:[n.product]}:{}}))},[n]);const j=s=>({id:"request-"+s,name:s,value:t[s],onChange:a=>c(B=>({...B,[s]:a.target.value})),"aria-invalid":!!l[s],"aria-describedby":l[s]?"error-"+s:void 0});async function o(s){s.preventDefault();const a={};for(const v of["fullName","company","phone","email"])t[v].trim()||(a[v]="กรุณากรอกข้อมูลนี้");if((t.phone&&!/^\+?[\d\s()-]+$/.test(t.phone)||t.phone&&![9,10,11,12,13,14,15].includes(t.phone.replace(/\D/g,"").length))&&(a.phone="กรุณาตรวจสอบเบอร์โทรศัพท์"),t.email&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(t.email)&&(a.email="กรุณาตรวจสอบอีเมล"),t.products.some(v=>R.some(L=>L.id===v))||(a.products="กรุณาเลือกผลิตภัณฑ์อย่างน้อยหนึ่งรายการ"),u(a),Object.keys(a).length){p("กรุณาตรวจสอบข้อมูลที่ทำเครื่องหมายไว้"),requestAnimationFrame(()=>b.current.querySelector('[aria-invalid="true"]')?.focus());return}const B=`คำขอ ${t.interest==="trial"?"ทดลองใช้":t.interest==="demo"?"นัดสาธิตระบบ":t.interest==="installation"?"สอบถามการติดตั้ง":"สอบถามข้อมูล"} V InsurTech
ชื่อ: ${t.fullName.trim()}
บริษัท/หน่วยงาน: ${t.company.trim()}
โทรศัพท์: ${t.phone.trim()}
อีเมล: ${t.email.trim()}
ผลิตภัณฑ์: ${R.filter(v=>t.products.includes(v.id)).map(v=>v.name).join(", ")}
การติดตั้ง: ${t.installation||"ยังไม่แน่ใจ"}`;if(C(B),!i.formEndpoint&&i.requestChannel==="line"&&i.lineAccountId){const v="https://line.me/R/oaMessage/"+encodeURIComponent(i.lineAccountId)+"/?"+encodeURIComponent(B);m(v),p("เตรียมข้อความแล้ว กรุณากดส่งในแชต LINE เพื่อยืนยันคำขอ"),window.open(v,"_blank","noopener,noreferrer");return}if(!i.formEndpoint){p("ยังไม่ได้ส่งคำขอ คุณสามารถบันทึกคำขอเพื่อนำส่งผ่านช่องทางติดต่อของเรา");return}w(!0),p("กำลังส่งข้อมูล…");try{const v=new URL(i.formEndpoint);if(v.protocol!=="https:")throw new Error;if(!(await fetch(v,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(t)})).ok)throw new Error;p("ส่งข้อมูลนัดสาธิตเรียบร้อยแล้ว"),C("")}catch{p("ส่งข้อมูลไม่สำเร็จ กรุณาลองอีกครั้ง หรือติดต่อเราผ่านช่องทางด้านล่าง")}finally{w(!1)}}return e.jsxs("form",{id:"contact-form",className:"lead-form",noValidate:!0,onSubmit:o,ref:b,children:[e.jsxs("div",{className:"form-heading",children:[e.jsx("span",{className:"eyebrow",children:"LET’S TALK"}),e.jsx("h3",{children:"นัดสาธิตและปรึกษาการใช้งาน"}),e.jsx("p",{children:"บอกความต้องการของคุณ เพื่อเลือกระบบที่เหมาะกับธุรกิจ"})]}),e.jsx("div",{className:"form-two",children:[["fullName","ชื่อ–นามสกุล","ชื่อและนามสกุล","text","name"],["company","บริษัท/หน่วยงาน","ชื่อบริษัทหรือหน่วยงาน","text","organization"],["phone","เบอร์โทรศัพท์","เบอร์ติดต่อกลับ","tel","tel"],["email","อีเมล","name@company.com","email","email"]].map(([s,a,B,v,L])=>e.jsxs("div",{className:"form-field",children:[e.jsxs("label",{htmlFor:"request-"+s,children:[a,e.jsx("span",{"aria-hidden":"true",children:" *"})]}),e.jsx("input",{...j(s),placeholder:B,type:v,autoComplete:L,required:!0}),l[s]&&e.jsx("small",{className:"field-error",id:"error-"+s,children:l[s]})]},s))}),e.jsxs("fieldset",{children:[e.jsxs("legend",{children:["ผลิตภัณฑ์ที่สนใจ ",e.jsx("span",{children:"*"})]}),e.jsx("div",{className:"checkbox-grid",children:R.map(s=>e.jsxs("label",{children:[e.jsx("input",{type:"checkbox",checked:t.products.includes(s.id),"aria-invalid":!!l.products,onChange:a=>c(B=>({...B,products:a.target.checked?[...B.products,s.id]:B.products.filter(v=>v!==s.id)}))}),s.name]},s.id))}),l.products&&e.jsx("small",{className:"field-error",children:l.products})]}),e.jsxs("fieldset",{children:[e.jsx("legend",{children:"รูปแบบการติดตั้งที่สนใจ"}),e.jsx("div",{className:"radio-row",children:["Offline","Online","Hybrid"].map(s=>e.jsxs("label",{children:[e.jsx("input",{type:"radio",name:"installation",value:s,checked:t.installation===s,onChange:()=>c(a=>({...a,installation:s}))}),s]},s))})]}),e.jsxs("div",{className:"form-field",children:[e.jsx("label",{htmlFor:"request-interest",children:"ความสนใจของคุณ"}),e.jsxs("select",{id:"request-interest",value:t.interest,onChange:s=>c(a=>({...a,interest:s.target.value})),children:[e.jsx("option",{value:"demo",children:"นัดสาธิตระบบ"}),e.jsx("option",{value:"trial",children:"ทดลองใช้"}),e.jsx("option",{value:"installation",children:"สอบถามการติดตั้ง"}),e.jsx("option",{value:"consult",children:"สอบถามข้อมูลเพิ่มเติม"})]})]}),e.jsxs("button",{className:"red-button form-submit",disabled:f,type:"submit",children:[e.jsx(N,{name:"calendar"}),f?"กำลังส่ง…":"ส่งข้อมูลนัดสาธิต"]}),e.jsx("p",{className:"privacy-note",children:i.requestChannel==="line"?"เมื่อกดปุ่ม ระบบจะเตรียมข้อความไปยัง LINE OA โดยคุณเป็นผู้กดส่งในแชต ข้อมูลใช้เพื่อติดต่อเกี่ยวกับบริการที่สนใจ":"ใช้ข้อมูลนี้เพื่อติดต่อเกี่ยวกับผลิตภัณฑ์และบริการที่คุณสนใจ"}),e.jsx("div",{id:"request-status",role:Object.keys(l).length?"alert":"status",className:h?"request-status":"",children:h}),d&&e.jsxs("a",{className:"red-button line-draft-link",href:d,target:"_blank",rel:"noreferrer",children:[e.jsx(N,{name:"line"}),"เปิดแชต LINE เพื่อส่งคำขอ"]}),k&&e.jsxs("div",{className:"request-summary",children:[e.jsx("label",{htmlFor:"request-summary",children:"ข้อมูลคำขอสำหรับบันทึก"}),e.jsx("textarea",{id:"request-summary",readOnly:!0,value:k,rows:7}),e.jsx("button",{type:"button",className:"outline-button",onClick:()=>{const s=URL.createObjectURL(new Blob([k],{type:"text/plain;charset=utf-8"})),a=document.createElement("a");a.href=s,a.download="V-InsurTech-request.txt",a.click(),setTimeout(()=>URL.revokeObjectURL(s),1e3)},children:"บันทึกคำขอเป็นไฟล์"})]})]})}function U({eyebrow:n,title:i,accent:t,description:c}){return e.jsxs("div",{className:"section-heading",children:[e.jsx("span",{className:"eyebrow",children:n}),e.jsxs("h2",{children:[i,t&&e.jsxs(e.Fragment,{children:[" ",e.jsx("em",{children:t})]})]}),c&&e.jsx("p",{children:c}),e.jsx("span",{className:"heading-line"})]})}function Z({product:n}){const i={insurance:["product-01-insurtech.webp","ภาพประกอบระบบบริหารธุรกิจประกันภัย พร้อมแดชบอร์ด โล่ และรถยนต์"],accounting:["product-02-accounting.webp","ภาพประกอบระบบบัญชีและภาษีธุรกิจประกันภัย พร้อมกราฟและเอกสารบัญชี"],inspection:["product-03-vehicle-inspection.webp","ภาพประกอบระบบบริหารสถานตรวจสภาพรถเอกชน พร้อมรถยนต์และแท็บเล็ตบันทึกผลตรวจ"],online:["product-04-online-insurance.webp","ภาพประกอบเว็บไซต์ขายประกันภัยออนไลน์บนคอมพิวเตอร์และโทรศัพท์มือถือ"]},[t,c]=i[n.kind];return e.jsxs("div",{className:"product-visual product-reference-visual",children:[e.jsx("div",{className:"product-artwork-frame",children:e.jsx("img",{src:H(`products/${t}`),alt:c,loading:"lazy",width:"1448",height:"1086"})}),e.jsx("span",{className:"product-visual-label",children:"ภาพประกอบจำลอง"})]})}function Pe({onRequest:n}){return e.jsxs("section",{id:"home",className:"marketing-hero",children:[e.jsxs("div",{className:"hero-grid wrap-content",children:[e.jsxs("div",{className:"hero-copy",children:[e.jsxs("span",{className:"hero-eyebrow",children:[e.jsx("i",{})," COMPLETE INSURANCE BUSINESS PLATFORM"]}),e.jsxs("h1",{children:["ยกระดับธุรกิจประกันภัย",e.jsx("br",{}),e.jsxs("span",{children:["ด้วยระบบบริหารงาน",e.jsx("br",{className:"desktop-break"}),"ครบวงจร"]})]}),e.jsx("div",{className:"hero-highlight",children:"ทั้งหมดที่คุณตรวจสอบได้ทุกขั้นตอน"}),e.jsx("p",{className:"hero-description",children:"รวมทุกการทำงานไว้ในระบบเดียว ทั้งงานขาย บริการลูกค้า การเงิน บัญชี และภาษีตามมาตรฐาน"}),e.jsx("ul",{className:"hero-benefits",children:["ลดต้นทุนการบริหาร","เพิ่มยอดขาย","ลดงานซ้ำซ้อน","ควบคุมข้อมูลได้","มีทีมงานดูแลตลอดการใช้งาน"].map(i=>e.jsxs("li",{children:[e.jsx("span",{children:e.jsx(N,{name:"check"})}),i]},i))}),e.jsxs("div",{className:"hero-actions",children:[e.jsxs("button",{className:"red-button",onClick:()=>n({interest:"demo"}),children:[e.jsx(N,{name:"calendar"}),"นัดสาธิตระบบฟรี"]}),e.jsx("button",{className:"white-button",onClick:()=>n({interest:"trial"}),children:"ทดลองใช้ฟรี"})]})]}),e.jsx(se,{})]}),e.jsx("div",{className:"hero-wave"})]})}function Ve(){return e.jsx("section",{id:"products",className:"products-section section-space",children:e.jsxs("div",{className:"wrap-content",children:[e.jsx(U,{eyebrow:"OUR PRODUCTS",title:"ผลิตภัณฑ์สำหรับ",accent:"ธุรกิจของคุณ",description:"เลือกใช้เฉพาะระบบที่ต้องการ ข้อมูลเชื่อมต่อใช้งานร่วมกันได้"}),e.jsx("div",{className:"products-grid",children:R.map(n=>e.jsxs("article",{className:"product-card",children:[e.jsx(Z,{product:n}),e.jsxs("div",{className:"product-card-body",children:[e.jsx("span",{className:"product-eyebrow",children:n.eyebrow}),e.jsx("h3",{children:n.name}),e.jsx("p",{children:n.description}),e.jsx("ul",{children:n.features.map(i=>e.jsxs("li",{children:[e.jsx(N,{name:"check"}),i]},i))}),e.jsx("a",{className:"red-button",href:Y(n),children:"ดูรายละเอียด"})]})]},n.id))}),e.jsx("p",{className:"section-footnote",children:"ขอบเขตการเชื่อมต่อและฟังก์ชันของแต่ละผลิตภัณฑ์ ยืนยันตามบริการที่เลือก"})]})})}function $e(){return e.jsx("section",{id:"why",className:"why-section section-space",children:e.jsxs("div",{className:"wrap-content",children:[e.jsx(U,{eyebrow:"WHY V INSURTECH",title:"ทำไมธุรกิจต้องมี",accent:"ระบบของตัวเอง"}),e.jsx(ke,{}),e.jsx("div",{className:"benefits-grid",children:ee.map(([n,i,t],c)=>e.jsxs("article",{className:"benefit-card",children:[e.jsx("div",{className:"benefit-icon "+(c%2?"teal":""),children:e.jsx(N,{name:n})}),e.jsxs("div",{children:[e.jsx("h3",{children:i}),e.jsx("p",{children:t})]})]},i))})]})})}function He({preference:n,config:i}){return e.jsx("section",{id:"contact",className:"contact-section section-space",children:e.jsxs("div",{className:"wrap-content contact-grid",children:[e.jsxs("div",{className:"contact-pitch",children:[e.jsx("span",{className:"eyebrow",children:"LET’S GROW TOGETHER"}),e.jsxs("h2",{children:["สนใจใช้งานระบบ",e.jsx("br",{}),e.jsx("em",{children:"นัดสาธิตและทดลองใช้ฟรี"})]}),e.jsxs("p",{children:["เริ่มจากพูดคุยถึงวิธีทำงานของคุณ",e.jsx("br",{}),"แล้วเลือกระบบที่ตอบโจทย์ธุรกิจไปด้วยกัน"]}),e.jsxs("div",{className:"contact-photo",children:[e.jsx("img",{src:H("support.jpg"),alt:"ภาพประกอบการให้คำปรึกษาและทำงานร่วมกัน",loading:"lazy"}),e.jsxs("span",{children:["พร้อมให้คำปรึกษา",e.jsx("br",{}),e.jsx("b",{children:"ตั้งแต่เริ่มต้นจนใช้งานจริง"})]})]}),e.jsxs("div",{className:"contact-direct",children:[i.phone&&e.jsxs("a",{href:"tel:"+i.phone.replace(/[^+\d]/g,""),children:[e.jsx(N,{name:"phone"}),i.phone]}),i.lineUrl&&e.jsxs("a",{href:i.lineUrl,target:"_blank",rel:"noreferrer",children:[e.jsx(N,{name:"line"}),"พูดคุยผ่าน LINE OA"]})]})]}),e.jsx(Oe,{preference:n,config:i})]})})}function De({config:n}){return e.jsxs("footer",{className:"marketing-footer",children:[e.jsxs("div",{className:"wrap-content footer-grid",children:[e.jsxs("div",{children:[e.jsx(ne,{footer:!0}),e.jsxs("p",{children:["ระบบบริหารธุรกิจประกันภัยครบวงจร",e.jsx("br",{}),"เชื่อมงานขาย งานติดตาม การเงิน บัญชี",e.jsx("br",{}),"และภาษี ให้คุณตรวจสอบได้ทุกขั้นตอน"]})]}),e.jsxs("div",{className:"footer-contact",children:[e.jsx("h3",{children:"ติดต่อเรา"}),n.phone&&e.jsxs("a",{href:"tel:"+n.phone.replace(/[^+\d]/g,""),children:[e.jsx(N,{name:"phone"}),n.phone]}),n.email&&e.jsxs("a",{href:"mailto:"+n.email,children:[e.jsx(N,{name:"mail"}),n.email]}),n.lineUrl&&e.jsxs("a",{href:n.lineUrl,target:"_blank",rel:"noreferrer",children:[e.jsx(N,{name:"line"}),"LINE Official Account"]}),e.jsx("a",{href:I("#contact"),children:"นัดสาธิตและสอบถามข้อมูล"})]}),e.jsxs("div",{className:"footer-line",children:[e.jsxs("div",{children:[e.jsx(N,{name:"line"}),e.jsx("h3",{children:"LINE Official Account"}),e.jsx("p",{children:"พูดคุยกับเราได้ที่ LINE OA"}),n.lineUrl?e.jsx("a",{href:n.lineUrl,target:"_blank",rel:"noreferrer",children:"เพิ่มเพื่อน LINE OA"}):e.jsx("span",{children:"ช่องทางติดต่อจะประกาศที่นี่"})]}),n.lineQrImage&&e.jsx("img",{src:I(n.lineQrImage),alt:"QR Code เพิ่มเพื่อน LINE OA"})]})]}),e.jsxs("div",{className:"footer-bottom wrap-content",children:[e.jsxs("span",{children:["© ",new Date().getFullYear()," V InsurTech. All rights reserved."]}),e.jsx("span",{children:"INSURANCE BUSINESS SOLUTIONS"})]})]})}function Ge({product:n,onRequest:i,config:t}){return e.jsxs(e.Fragment,{children:[e.jsx("section",{className:"detail-hero section-space",children:e.jsxs("div",{className:"wrap-content detail-grid",children:[e.jsxs("div",{children:[e.jsx("a",{className:"breadcrumb",href:I("#products"),children:"ผลิตภัณฑ์ของเรา"}),e.jsx("span",{className:"eyebrow",children:n.eyebrow}),e.jsx("h1",{children:n.name}),e.jsx("p",{children:n.description}),e.jsxs("button",{className:"red-button",onClick:()=>i({interest:"demo",product:n.id}),children:[e.jsx(N,{name:"calendar"}),"นัดสาธิตผลิตภัณฑ์นี้"]})]}),e.jsx(Z,{product:n})]})}),n.id==="online-insurance"&&e.jsx(te,{config:t,onRequest:i}),n.id==="insurance-accounting"?e.jsx(le,{}):e.jsxs("section",{className:"section-space wrap-content",children:[e.jsx(U,{eyebrow:"WORK BETTER, TOGETHER",title:"ฟังก์ชันสำหรับ",accent:"การทำงานของคุณ"}),e.jsx("div",{className:"detail-features",children:n.features.map((c,l)=>e.jsxs("article",{children:[e.jsx(N,{name:["shield","grid","search","growth"][l]}),e.jsx("h3",{children:c})]},c))}),n.id==="v-insurtech"&&e.jsxs("div",{className:"compare-callout",children:[e.jsxs("div",{children:[e.jsx("h3",{children:"สำรวจ 57 ฟังก์ชันของระบบบริหารงานขาย"}),e.jsx("p",{children:"เปรียบเทียบรายการใช้งานตามรูปแบบธุรกิจของคุณ"})]}),e.jsx("a",{className:"outline-button",href:I("packages.html"),children:"เปรียบเทียบแพ็กเกจ"})]}),e.jsx("p",{className:"section-footnote",children:"ฟังก์ชัน การเชื่อมต่อ และรูปแบบติดตั้ง ยืนยันตามขอบเขตบริการที่ตกลง"})]})]})}function Ue(){return e.jsx("section",{className:"about-page section-space",children:e.jsxs("div",{className:"wrap-content",children:[e.jsx("span",{className:"eyebrow",children:"ABOUT US"}),e.jsx("h1",{children:"เกี่ยวกับ V InsurTech"}),e.jsx("p",{className:"about-lead",children:"จากงานหลายขั้นตอน สู่การบริหารธุรกิจประกันภัยในระบบเดียว"}),e.jsxs("div",{className:"about-grid",children:[e.jsx("img",{src:H("support.jpg"),alt:"ภาพประกอบการวางระบบร่วมกับทีมงาน"}),e.jsxs("div",{children:[e.jsxs("h2",{children:["เข้าใจการทำงาน",e.jsx("br",{}),e.jsx("em",{children:"ก่อนวางระบบให้ธุรกิจ"})]}),e.jsx("p",{children:"V InsurTech มุ่งรวมงานขาย การดูแลลูกค้า งานติดตาม การเงิน บัญชี และภาษี ให้ธุรกิจประกันภัยบริหารข้อมูลและตรวจสอบการทำงานได้อย่างเป็นระบบ"}),e.jsx("p",{children:"แนวทางบริการเริ่มจากการสาธิตและให้คำปรึกษา เลือกรูปแบบติดตั้ง ตั้งค่าระบบ อบรมการใช้งาน และดูแลหลังการขายตามขอบเขตที่ตกลง"}),e.jsx("p",{children:"รายละเอียดประวัติและทีมผู้พัฒนาจะเพิ่มเติมเมื่อได้รับข้อมูลที่ยืนยันแล้ว"}),e.jsx("a",{className:"red-button",href:I("#contact"),children:"ติดต่อเรา"})]})]})]})})}function qe(){const n=location.pathname.match(/\/products\/([^/]+)/),i=R.find(f=>f.id===n?.[1]),t=/\/about(?:\/index\.html|\/)?$/.test(location.pathname),c=i?"product":t?"about":"home",l=new URLSearchParams(location.search),[u,h]=r.useState(()=>({interest:["demo","trial","consult","installation"].includes(l.get("interest"))?l.get("interest"):"demo",product:R.some(f=>f.id===l.get("product"))?l.get("product"):void 0,installation:["Offline","Online","Hybrid"].includes(l.get("installation"))?l.get("installation"):void 0})),[p,k]=r.useState({});r.useEffect(()=>{let f=!0;return fetch(I("site-config.json")).then(w=>w.ok?w.json():{}).then(w=>{f&&k(w)}).catch(()=>{}),document.title=i?i.name+" | V InsurTech":t?"เกี่ยวกับเรา | V InsurTech":"V InsurTech | ระบบบริหารธุรกิจประกันภัยครบวงจร",document.fonts.ready.then(()=>{f&&location.hash&&document.getElementById(location.hash.slice(1))?.scrollIntoView({behavior:"instant"})}),()=>{f=!1}},[i,t]);function C(f){if(c!=="home"){const w=new URLSearchParams({...i?{product:i.id}:{},...f});location.href=I("")+"?"+w+"#contact";return}h({...f}),location.hash="contact",requestAnimationFrame(()=>{document.getElementById("contact")?.scrollIntoView({behavior:matchMedia("(prefers-reduced-motion:reduce)").matches?"instant":"smooth"})})}return e.jsxs("div",{className:"marketing",children:[e.jsx(J,{page:c,onRequest:C}),e.jsx("main",{children:c==="home"?e.jsxs(e.Fragment,{children:[e.jsx(Pe,{onRequest:C}),e.jsx(Ve,{}),e.jsx($e,{}),e.jsx(Re,{onRequest:C}),e.jsx(be,{}),e.jsx(He,{preference:u,config:p})]}):i?e.jsx(Ge,{product:i,onRequest:C,config:p}):e.jsx(Ue,{})}),e.jsx(De,{config:p})]})}X.createRoot(document.getElementById("root")).render(e.jsx(r.StrictMode,{children:e.jsx(qe,{})}));
