import{r as c,j as e,c as N}from"./color-system-qttWAzzr.js";import{p}from"./content-B-_cBUtF.js";function y(s){c.useEffect(()=>{document.title=s},[s])}const f=["why","product","usage","contact"],g=()=>{const s=window.location.hash.slice(1);return["deployment","plans","features"].includes(s)?"product":f.includes(s)?s:"home"};function S(s=!0){const[d,t]=c.useState(g);return c.useEffect(()=>{if(!s)return;let r,a=!0;const x=()=>{const n=window.innerHeight*.35,i=f.filter(m=>document.getElementById(m)?.getBoundingClientRect().top<=n).at(-1),o=window.scrollY+window.innerHeight>=document.documentElement.scrollHeight-2;t(o?"contact":i||"home")},l=()=>{cancelAnimationFrame(r),r=requestAnimationFrame(x)},h=()=>t(g());return window.addEventListener("scroll",l,{passive:!0}),window.addEventListener("resize",l),window.addEventListener("hashchange",h),document.fonts.ready.then(()=>{if(!a)return;const n=document.getElementById(window.location.hash.slice(1));n&&n.scrollIntoView({behavior:"instant"}),x()}),()=>{a=!1,cancelAnimationFrame(r),window.removeEventListener("scroll",l),window.removeEventListener("resize",l),window.removeEventListener("hashchange",h)}},[s]),d}const E=[["home","หน้าหลัก","index.html"],["why","ทำไมต้องใช้เรา","index.html#why"],["product","โปรแกรม","index.html#product"],["usage","ตัวอย่างการใช้งาน","index.html#usage"],["contact","ติดต่อ","index.html#contact"]];function b({page:s="home"}){const d=S(s==="home");return e.jsxs("header",{className:"glass site-header",children:[e.jsx("a",{className:"head-left",href:"index.html","aria-label":"V InsurTech — หน้าหลัก",children:e.jsx("span",{className:"brand-logo-frame",children:e.jsx("img",{src:"media/brand-logo.png",alt:"V InsurTech"})})}),e.jsx("nav",{"aria-label":"เมนูหลัก",children:s==="home"?E.map(([t,r,a])=>e.jsx("a",{href:a,className:t==="contact"?"contact-nav":void 0,"aria-current":d===t?t==="home"?"page":"location":void 0,children:r},t)):e.jsxs(e.Fragment,{children:[e.jsx("a",{href:"index.html",children:"หน้าหลัก"}),e.jsx("a",{href:"packages.html","aria-current":"page",children:"เปรียบเทียบแพ็กเกจ"})]})})]})}const u={1:["✓","ควรมี"],2:["○","เสริมตามความจำเป็น"],0:["−","ไม่รวมในแพ็กเกจพื้นฐาน"]};function k(){y("V-InsurTech | เปรียบเทียบแพ็กเกจ");const[s,d]=c.useState(""),[t,r]=c.useState(""),[a,x]=c.useState(!1),l=c.useMemo(()=>Object.entries(p).filter(([n])=>!t||t===n).map(([n,i])=>[n,i.filter(([,o,m])=>o.toLowerCase().includes(s.trim().toLowerCase())&&(!a||new Set(m).size>1))]).filter(([,n])=>n.length),[s,t,a]),h=l.reduce((n,[,i])=>n+i.length,0);return e.jsxs(e.Fragment,{children:[`
  `,e.jsxs("div",{className:"page",children:[`
    `,e.jsx(b,{page:"packages"}),`

    `,e.jsxs("section",{className:"hero glass",children:[`
      `,e.jsx("div",{className:"eyebrow",children:"PACKAGE COMPARISON"}),`
      `,e.jsx("h1",{children:"เลือกแพ็กเกจที่เหมาะกับธุรกิจของคุณ"}),`
      `,e.jsx("p",{children:"ระบบบริหารธุรกิจประกันภัยครบวงจร พร้อมตารางเปรียบเทียบ 57 ฟังก์ชัน สำหรับผู้ใช้งาน 3 ประเภท เพื่อช่วยให้เห็นความแตกต่างของแต่ละแพ็กเกจอย่างชัดเจน"}),`

      `,e.jsxs("div",{className:"toolbar",children:[`
        `,e.jsx("input",{id:"q",placeholder:"ค้นหาฟังก์ชัน เช่น ต่ออายุ, ภาษี, สิทธิ์การใช้งาน","aria-label":"ค้นหาฟังก์ชัน",value:s,onChange:n=>d(n.target.value)}),`
        `,e.jsxs("select",{id:"cat","aria-label":"หมวดหมู่",value:t,onChange:n=>r(n.target.value),children:[e.jsx("option",{value:"",children:"ทุกหมวดหมู่"}),Object.keys(p).map(n=>e.jsx("option",{value:n,children:n},n))]}),`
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
          `,e.jsxs("tbody",{id:"rows",children:[l.map(([n,i])=>e.jsxs(c.Fragment,{children:[e.jsx("tr",{className:"group",children:e.jsx("td",{colSpan:4,children:n})}),i.map(([o,m,v])=>e.jsxs("tr",{className:"item",children:[e.jsxs("td",{children:[e.jsx("span",{className:"num",children:String(o).padStart(2,"0")}),m]}),[...v].map((j,w)=>e.jsx("td",{children:e.jsx("span",{className:`mark s${j}`,title:u[j][1],"aria-label":u[j][1],children:u[j][0]})},w))]},o))]},n)),h===0&&e.jsx("tr",{children:e.jsx("td",{colSpan:4,children:"ไม่พบฟังก์ชันที่ค้นหา"})})]}),`
        `]}),`
      `]}),`
    `]}),`

    `,e.jsx("footer",{children:"หมายเหตุ: ตารางนี้เป็นข้อเสนอการจัดฟังก์ชัน ไม่ใช่สิทธิ์ที่ตั้งค่าใช้งานจริง · แหล่งข้อมูล: V_InsurTech_A4_57_Functions_Resend.pdf หน้า 1–2"}),`
  `]}),`

`,`
`]})}N.createRoot(document.getElementById("root")).render(e.jsx(c.StrictMode,{children:e.jsx(k,{})}));
