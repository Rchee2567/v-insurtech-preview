import{r as c,j as e,c as N}from"./client-BMBlSZ32.js";function S(s){c.useEffect(()=>{document.title=s},[s])}const f=["why","product","usage","contact"],p=()=>{const s=window.location.hash.slice(1);return["deployment","plans","features"].includes(s)?"product":f.includes(s)?s:"home"};function E(s=!0){const[d,t]=c.useState(p);return c.useEffect(()=>{if(!s)return;let l,a=!0;const x=()=>{const n=window.innerHeight*.35,i=f.filter(m=>document.getElementById(m)?.getBoundingClientRect().top<=n).at(-1),o=window.scrollY+window.innerHeight>=document.documentElement.scrollHeight-2;t(o?"contact":i||"home")},r=()=>{cancelAnimationFrame(l),l=requestAnimationFrame(x)},h=()=>t(p());return window.addEventListener("scroll",r,{passive:!0}),window.addEventListener("resize",r),window.addEventListener("hashchange",h),document.fonts.ready.then(()=>{if(!a)return;const n=document.getElementById(window.location.hash.slice(1));n&&n.scrollIntoView({behavior:"instant"}),x()}),()=>{a=!1,cancelAnimationFrame(l),window.removeEventListener("scroll",r),window.removeEventListener("resize",r),window.removeEventListener("hashchange",h)}},[s]),d}const y=[["home","หน้าหลัก","index.html"],["why","ทำไมต้องใช้เรา","index.html#why"],["product","โปรแกรม","index.html#product"],["usage","ตัวอย่างการใช้งาน","index.html#usage"],["contact","ติดต่อ","index.html#contact"]];function A({page:s="home"}){const d=E(s==="home");return e.jsxs("header",{className:"glass site-header",children:[e.jsxs("a",{className:s==="home"?"brand":"head-left",href:"index.html","aria-label":"V-InsurTech — หน้าหลัก",children:[e.jsx("span",{className:"logo",children:"V"}),s==="home"?"V-InsurTech":e.jsxs("span",{className:"brand",children:[e.jsx("span",{className:"name",children:"V-InsurTech"}),e.jsx("span",{className:"sub",children:"INSURANCE MANAGEMENT SYSTEM"})]})]}),e.jsx("nav",{"aria-label":"เมนูหลัก",children:s==="home"?y.map(([t,l,a])=>e.jsx("a",{href:a,className:t==="contact"?"contact-nav":void 0,"aria-current":d===t?t==="home"?"page":"location":void 0,children:l},t)):e.jsxs(e.Fragment,{children:[e.jsx("a",{href:"index.html",children:"หน้าหลัก"}),e.jsx("a",{href:"packages.html","aria-current":"page",children:"เปรียบเทียบแพ็กเกจ"})]})})]})}const g={ภาพรวมและงานขาย:[[1,"แดชบอร์ด / รายงานผู้บริหาร","111"],[2,"สร้างกลุ่ม - ข้อมูลประกันใหม่","111"],[3,"ต่ออายุประกันภัย","111"]],ใบเสนอราคา:[[4,"ใบเสนอราคารถใหม่ (พ.ร.บ.)","111"],[5,"ใบเสนอราคาแบบกลุ่ม","221"],[6,"ใบเสนอราคานิติ","221"],[7,"ส่ง Mail","222"],[8,"ส่ง SMS","222"]],เคลมและเอกสาร:[[9,"เคลมประกัน","111"]],การเงินและบัญชี:[[10,"ใบแจ้งหนี้","211"],[11,"รับชำระเบี้ยลูกค้าแบบกลุ่ม","211"],[12,"ดูผ่อนรายวัน","111"],[13,"ดูผ่อนรายเดือน","111"],[14,"บันทึกรับเช็ค-เบี้ยจ่ายประกัน","211"],[15,"เจ้าหนี้คงค้าง","211"],[16,"ลูกหนี้คงค้าง","111"],[17,"เพิ่มคู่ค้า","011"],[18,"เพิ่มทรัพย์สิน","011"],[19,"Agency / Affiliate","221"],[20,"จ่ายเบี้ย บจ.ประกัน","211"],[21,"ออกใบเสร็จ","211"],[22,"รายงานภาษีซื้อ","011"],[23,"รายงานภาษีขาย","011"],[24,"ใบหักภาษี","211"]],รายงานทางบัญชีและการบริหาร:[[25,"สมุดรายวันขาย","011"],[26,"ออกใบเสร็จ-ใบลดหนี้","211"],[27,"สมุดรายวันรับ","011"],[28,"สมุดรายวันจ่าย","011"],[29,"สมุดรายวันทั่วไป","011"],[30,"ค่าเสื่อมราคาทรัพย์สิน","011"],[31,"รายงานลูกหนี้คงค้าง","111"],[32,"รายงาน นปว.","021"],[33,"บัญชีแยกประเภท","011"],[34,"ปิดบัญชี","011"],[35,"งบกำไรขาดทุน","011"],[36,"งบกำไรขาดทุนทั้งปี","011"],[37,"งบทดลอง","011"],[38,"พิมพ์รายงานสมุดรายวัน","011"]],ระบบติดตามและแจ้งเตือน:[[39,"EMAIL เตือนต่ออายุ (กลุ่ม)","111"],[40,"SMS เตือนต่ออายุ (รายเดี่ยว)","111"],[41,"SMS เตือนค่างวด","111"],[42,"Email ตามใบเตือน","111"],[43,"SMS อวยพรวันเกิด","111"]],ตั้งค่าข้อมูลระบบ:[[44,"บริษัทประกัน","111"],[45,"ผังบัญชี","011"],[46,"ธนาคาร","211"],[47,"ตั้งค่าเอกสาร","111"],[48,"ข้อมูลพนักงาน","211"],[49,"ตั้งค่าประเภทประกัน","111"],[50,"ตั้งค่ารหัสรถ","111"],[51,"ตั้งค่ารหัสไปรษณีย์","111"]],"ระบบอนุมัติ สิทธิ์และความปลอดภัย":[[52,"สิทธิ์การใช้งาน","111"],[53,"ตั้งค่ารหัสแก้ไขงาน (1)","211"],[54,"ตั้งค่ารหัสอนุมัติ (2)","211"],[55,"ตั้งค่ารหัส Export (3)","111"],[56,"ตั้งค่ารหัสแก้ไขเช็ค (4)","011"],[57,"ตั้งค่ารหัสยกเลิกชำระค่าเบี้ย/แก้ไข (5)","211"]]},u={1:["✓","ควรมี"],2:["○","เสริมตามความจำเป็น"],0:["−","ไม่รวมในแพ็กเกจพื้นฐาน"]};function b(){S("V-InsurTech | เปรียบเทียบแพ็กเกจ");const[s,d]=c.useState(""),[t,l]=c.useState(""),[a,x]=c.useState(!1),r=c.useMemo(()=>Object.entries(g).filter(([n])=>!t||t===n).map(([n,i])=>[n,i.filter(([,o,m])=>o.toLowerCase().includes(s.trim().toLowerCase())&&(!a||new Set(m).size>1))]).filter(([,n])=>n.length),[s,t,a]),h=r.reduce((n,[,i])=>n+i.length,0);return e.jsxs(e.Fragment,{children:[`
  `,e.jsxs("div",{className:"page",children:[`
    `,e.jsx(A,{page:"packages"}),`

    `,e.jsxs("section",{className:"hero glass",children:[`
      `,e.jsx("div",{className:"eyebrow",children:"PACKAGE COMPARISON"}),`
      `,e.jsx("h1",{children:"เลือกแพ็กเกจที่เหมาะกับธุรกิจของคุณ"}),`
      `,e.jsx("p",{children:"ระบบบริหารธุรกิจประกันภัยครบวงจร พร้อมตารางเปรียบเทียบ 57 ฟังก์ชัน สำหรับผู้ใช้งาน 3 ประเภท เพื่อช่วยให้เห็นความแตกต่างของแต่ละแพ็กเกจอย่างชัดเจน"}),`

      `,e.jsxs("div",{className:"toolbar",children:[`
        `,e.jsx("input",{id:"q",placeholder:"ค้นหาฟังก์ชัน เช่น ต่ออายุ, ภาษี, สิทธิ์การใช้งาน","aria-label":"ค้นหาฟังก์ชัน",value:s,onChange:n=>d(n.target.value)}),`
        `,e.jsxs("select",{id:"cat","aria-label":"หมวดหมู่",value:t,onChange:n=>l(n.target.value),children:[e.jsx("option",{value:"",children:"ทุกหมวดหมู่"}),Object.keys(g).map(n=>e.jsx("option",{value:n,children:n},n))]}),`
        `,e.jsx("button",{id:"diff",className:a?"active":"","aria-pressed":a,onClick:()=>x(n=>!n),children:"เฉพาะฟังก์ชันที่แตกต่าง"}),`
      `]}),`

      `,e.jsxs("div",{className:"legend",children:[`
        `,e.jsxs("span",{children:[e.jsx("i",{className:"mark s1",children:"✓"})," ควรมี"]}),`
        `,e.jsxs("span",{children:[e.jsx("i",{className:"mark s2",children:"○"})," เสริมตามความจำเป็น"]}),`
        `,e.jsxs("span",{children:[e.jsx("i",{className:"mark s0",children:"−"})," ไม่รวมในแพ็กเกจพื้นฐาน"]}),`
        `,e.jsxs("span",{id:"count",children:["แสดง ",h," / 57 ฟังก์ชัน"]}),`
      `]}),`
    `]}),`

    `,e.jsxs("section",{className:"table-shell glass",children:[`
      `,e.jsxs("div",{className:"wrap",children:[`
        `,e.jsxs("table",{children:[`
          `,e.jsxs("colgroup",{children:[e.jsx("col",{}),e.jsx("col",{}),e.jsx("col",{}),e.jsx("col",{})]}),`
          `,e.jsxs("thead",{children:[`
            `,e.jsxs("tr",{children:[`
              `,e.jsx("th",{children:e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"6px"},children:[e.jsx("span",{style:{fontSize:"12px",fontWeight:"700",letterSpacing:".8px",color:"#5d7489"},children:"หมวดหมู่ฟังก์ชันและรายการใช้งาน"}),e.jsx("span",{style:{fontSize:"19px",fontWeight:"800",color:"#112c45"},children:"รายการฟังก์ชัน"})]})}),`
              `,e.jsx("th",{children:e.jsxs("div",{className:"plan silver",children:[e.jsx("small",{children:"BASIC"}),e.jsx("strong",{children:"ตัวแทนทั่วไป"}),e.jsx("span",{children:"ค่าบริการ: ยังไม่ระบุ"})]})}),`
              `,e.jsx("th",{children:e.jsxs("div",{className:"plan gold",children:[e.jsx("small",{children:"PROFESSIONAL"}),e.jsx("strong",{children:"คนขายจด VAT"}),e.jsx("span",{children:"ค่าบริการ: ยังไม่ระบุ"})]})}),`
              `,e.jsx("th",{children:e.jsxs("div",{className:"plan diamond",children:[e.jsx("small",{children:"ENTERPRISE"}),e.jsx("strong",{children:"บริษัทโบรกเกอร์"}),e.jsx("span",{children:"ค่าบริการ: ยังไม่ระบุ"})]})}),`
            `]}),`
          `]}),`
          `,e.jsxs("tbody",{id:"rows",children:[r.map(([n,i])=>e.jsxs(c.Fragment,{children:[e.jsx("tr",{className:"group",children:e.jsx("td",{colSpan:4,children:n})}),i.map(([o,m,v])=>e.jsxs("tr",{className:"item",children:[e.jsxs("td",{children:[e.jsx("span",{className:"num",children:String(o).padStart(2,"0")}),m]}),[...v].map((j,w)=>e.jsx("td",{children:e.jsx("span",{className:`mark s${j}`,title:u[j][1],"aria-label":u[j][1],children:u[j][0]})},w))]},o))]},n)),h===0&&e.jsx("tr",{children:e.jsx("td",{colSpan:4,children:"ไม่พบฟังก์ชันที่ค้นหา"})})]}),`
        `]}),`
      `]}),`
    `]}),`

    `,e.jsx("footer",{children:"หมายเหตุ: ตารางนี้เป็นข้อเสนอการจัดฟังก์ชัน ไม่ใช่สิทธิ์ที่ตั้งค่าใช้งานจริง · แหล่งข้อมูล: V_InsurTech_A4_57_Functions_Resend.pdf หน้า 1–2"}),`
  `]}),`

`,`
`]})}N.createRoot(document.getElementById("root")).render(e.jsx(c.StrictMode,{children:e.jsx(b,{})}));
