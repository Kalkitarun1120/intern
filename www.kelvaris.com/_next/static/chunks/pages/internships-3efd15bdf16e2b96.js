(self.webpackChunk_N_E=self.webpackChunk_N_E||[]).push([[7913],{79038:function(e,t,s){(window.__NEXT_P=window.__NEXT_P||[]).push(["/internships",function(){return s(84732)}])},197:function(e,t,s){"use strict";s.d(t,{Z:function(){return l}});var a=s(85893);function l(){return(0,a.jsx)("section",{className:"py-10 bg-slate-50 border-t border-slate-200",children:(0,a.jsxs)("div",{className:"max-w-7xl mx-auto px-4 sm:px-6 lg:px-8",children:[(0,a.jsxs)("div",{className:"text-center mb-6",children:[(0,a.jsx)("span",{className:"text-[11px] font-extrabold text-vsOrange uppercase tracking-widest",children:"RECOGNIZED & CERTIFIED CREDENTIALS"}),(0,a.jsx)("h3",{className:"text-lg sm:text-xl font-extrabold text-[#01155C] mt-1 font-display",children:"Backed by Official Registrations & Industry Standards"})]}),(0,a.jsx)("div",{className:"flex flex-wrap justify-center gap-4 sm:gap-6",children:[{name:"MSME Registered",subtitle:"Ministry of MSME, Govt. of India",img:"/images/msme_official_logo.png"},{name:"Startup India",subtitle:"DPIIT Recognized Startup",img:"/images/startup_india_official_logo.png"},{name:"Ministry of Corporate Affairs",subtitle:"MCA Registered Pvt. Ltd.",icon:"\uD83C\uDFDB️"}].map(e=>(0,a.jsxs)("div",{className:"w-full sm:w-[260px] bg-white border border-slate-200 rounded-2xl p-5 flex flex-col items-center text-center shadow-xs hover:shadow-md transition-all",children:[(0,a.jsx)("div",{className:"h-14 flex items-center justify-center mb-2.5",children:e.img?(0,a.jsx)("img",{src:e.img,alt:e.name,className:"max-h-12 w-auto object-contain"}):(0,a.jsx)("span",{className:"text-3xl",children:e.icon})}),(0,a.jsx)("div",{className:"text-xs sm:text-sm font-extrabold text-[#01155C]",children:e.name}),(0,a.jsx)("div",{className:"text-[10px] sm:text-[11px] text-slate-500 mt-0.5",children:e.subtitle})]},e.name))})]})})}},84732:function(e,t,s){"use strict";s.r(t),s.d(t,{default:function(){return h}});var a=s(85893),l=s(67294),r=s(41664),n=s.n(r),i=s(93670),o=s(45154),c=s(87990),d=s(90624),x=s(10229),m=s(197);function SyllabusModal(props){
  var isOpen = props.isOpen, onClose = props.onClose, internship = props.internship;
  var trackState = l.useState("6-weeks"), activeDuration = trackState[0], setActiveDuration = trackState[1];
  l.useEffect(function(){
    if (isOpen) {
      document.body.style.overflow = "hidden";
      setActiveDuration("6-weeks");
    } else {
      document.body.style.overflow = "unset";
    }
    return function(){ document.body.style.overflow = "unset"; };
  }, [isOpen]);
  if (!isOpen || !internship) return null;
  var tracks = internship.duration_tracks || {};
  var trackKeys = Object.keys(tracks);
  var currentTrack = tracks[activeDuration] || tracks[trackKeys[0]] || { weeks: [], label: "6 Weeks", onlinePrice: 200 };
  var weeksList = currentTrack.weeks || [];
  return (0, a.jsx)("div", {
    onClick: function(e){ if (e.target === e.currentTarget) onClose(); },
    className: "fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-start sm:items-center justify-center p-3 sm:p-6 overflow-y-auto animate-fade-in",
    children: (0, a.jsxs)("div", {
      className: "relative bg-white border border-slate-200 rounded-3xl max-w-4xl w-full max-h-[90dvh] flex flex-col shadow-2xl overflow-hidden my-auto",
      children: [
        (0, a.jsxs)("div", {
          className: "p-6 sm:p-7 bg-[#01155C] text-white flex items-start justify-between gap-4",
          children: [
            (0, a.jsxs)("div", {
              className: "space-y-1.5",
              children: [
                (0, a.jsxs)("div", {
                  className: "flex flex-wrap items-center gap-2",
                  children: [
                    (0, a.jsx)("span", {
                      className: "px-2.5 py-0.5 rounded-full bg-vsOrange/20 text-vsOrange text-[11px] font-bold border border-vsOrange/30",
                      children: internship.category || "Internship"
                    }),
                    (0, a.jsx)("span", {
                      className: "text-xs font-semibold text-slate-300",
                      children: "Verified Certificate & Live Capstones"
                    })
                  ]
                }),
                (0, a.jsx)("h2", {
                  className: "text-xl sm:text-2xl font-extrabold tracking-tight font-display text-white",
                  children: internship.title
                }),
                (0, a.jsx)("p", {
                  className: "text-xs text-slate-300 max-w-2xl leading-relaxed",
                  children: internship.short_description
                })
              ]
            }),
            (0, a.jsx)("button", {
              onClick: onClose,
              className: "w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-white font-bold flex items-center justify-center text-base transition-colors flex-shrink-0 cursor-pointer",
              "aria-label": "Close",
              children: "✕"
            })
          ]
        }),
        (0, a.jsxs)("div", {
          className: "bg-slate-50 border-b border-slate-200 p-3 sm:px-6 flex items-center gap-2 overflow-x-auto",
          children: [
            (0, a.jsx)("span", {
              className: "text-xs font-bold text-slate-500 uppercase tracking-wider shrink-0 mr-1 hidden sm:inline",
              children: "Select Duration:"
            }),
            trackKeys.map(function(key){
              var t = tracks[key];
              var isSelected = activeDuration === key;
              return (0, a.jsxs)("button", {
                key: key,
                type: "button",
                onClick: function(){ setActiveDuration(key); },
                className: "px-3.5 py-2 rounded-xl text-xs font-extrabold whitespace-nowrap transition-all border cursor-pointer " + (
                  isSelected
                    ? "bg-[#01155C] text-white border-[#01155C] shadow-md shadow-blue-900/20"
                    : "bg-white text-slate-700 border-slate-200 hover:border-vsOrange hover:text-vsOrange"
                ),
                children: [
                  (0, a.jsx)("span", { children: t.label }),
                  (0, a.jsxs)("span", {
                    className: "ml-1.5 px-1.5 py-0.5 rounded text-[10px] " + (
                      isSelected ? "bg-white/20 text-white" : "bg-orange-50 text-vsOrange font-bold"
                    ),
                    children: ["₹", Number(t.onlinePrice).toLocaleString("en-IN")]
                  })
                ]
              });
            })
          ]
        }),
        (0, a.jsxs)("div", {
          className: "overflow-y-auto p-5 sm:p-7 space-y-4 flex-1 bg-slate-50/50",
          children: [
            (0, a.jsxs)("div", {
              className: "flex items-center justify-between pb-1",
              children: [
                (0, a.jsxs)("h3", {
                  className: "text-xs sm:text-sm font-bold text-slate-700 uppercase tracking-wider flex items-center gap-2",
                  children: [
                    (0, a.jsx)("span", { children: "📅" }),
                    (0, a.jsxs)("span", { children: ["Week-Wise Curriculum (", currentTrack.label, ")"] })
                  ]
                }),
                (0, a.jsxs)("span", {
                  className: "text-xs text-slate-500 font-medium",
                  children: [weeksList.length, " Modules / Milestones"]
                })
              ]
            }),
            (0, a.jsx)("div", {
              className: "space-y-3",
              children: weeksList.map(function(w, idx){
                return (0, a.jsxs)("div", {
                  key: idx,
                  className: "bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 shadow-xs hover:border-slate-300 transition-all",
                  children: [
                    (0, a.jsxs)("div", {
                      className: "flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2.5 border-b border-slate-100",
                      children: [
                        (0, a.jsxs)("div", {
                          className: "flex items-center gap-2.5",
                          children: [
                            (0, a.jsx)("span", {
                              className: "px-2.5 py-1 rounded-lg bg-blue-50 text-[#01155C] font-mono text-xs font-bold shrink-0",
                              children: w.week
                            }),
                            (0, a.jsx)("h4", {
                              className: "font-extrabold text-[#01155C] text-sm sm:text-base",
                              children: w.title
                            })
                          ]
                        }),
                        w.deliverable && (0, a.jsxs)("div", {
                          className: "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-[11px] font-bold shrink-0",
                          children: [
                            (0, a.jsx)("span", { children: "🎯 Capstone:" }),
                            (0, a.jsx)("span", { children: w.deliverable })
                          ]
                        })
                      ]
                    }),
                    w.topics && (0, a.jsx)("ul", {
                      className: "mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-600",
                      children: w.topics.map(function(topic, tIdx){
                        return (0, a.jsxs)("li", {
                          key: tIdx,
                          className: "flex items-start gap-2",
                          children: [
                            (0, a.jsx)("span", { className: "text-vsOrange font-bold mt-0.5", children: "•" }),
                            (0, a.jsx)("span", { children: topic })
                          ]
                        });
                      })
                    })
                  ]
                });
              })
            })
          ]
        }),
        (0, a.jsxs)("div", {
          className: "p-4 sm:p-5 bg-white border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3 shadow-lg",
          children: [
            (0, a.jsxs)("div", {
              className: "flex items-center gap-2",
              children: [
                (0, a.jsx)("span", { className: "text-xs text-slate-500 font-medium", children: "Total Fee:" }),
                (0, a.jsxs)("strong", {
                  className: "text-xl font-extrabold text-[#01155C] font-display",
                  children: ["₹", Number(currentTrack.onlinePrice).toLocaleString("en-IN")]
                }),
                (0, a.jsx)("span", {
                  className: "text-[11px] text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded font-bold",
                  children: "Flat Student Rate"
                })
              ]
            }),
            (0, a.jsxs)("div", {
              className: "flex items-center gap-2.5 w-full sm:w-auto",
              children: [
                (0, a.jsx)("button", {
                  type: "button",
                  onClick: onClose,
                  className: "flex-1 sm:flex-none px-4 py-2.5 rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-100 text-xs font-bold transition-all cursor-pointer",
                  children: "Close"
                }),
                (0, a.jsxs)("button", {
                  type: "button",
                  onClick: function(){
                    window.open("https://forms.gle/AzMcejCyrBhH8baA6", "_blank");
                  },
                  className: "flex-1 sm:flex-none px-6 py-2.5 rounded-xl bg-vsOrange text-white font-extrabold text-xs hover:bg-orange-600 shadow-md shadow-vsOrange/20 transition-all flex items-center justify-center gap-1.5 cursor-pointer",
                  children: [
                    (0, a.jsxs)("span", { children: ["Register for ", currentTrack.label, " ⚡"] })
                  ]
                })
              ]
            })
          ]
        })
      ]
    })
  });
}
function h(){let[e,t]=(0,l.useState)(o.TQ),[s,r]=(0,l.useState)("All"),h="https://kelvaris-solutions-india-private.onrender.com/api",[p,u]=(0,l.useState)(!1),[g,f]=(0,l.useState)(null),[b,j]=(0,l.useState)(!1),[v,N]=(0,l.useState)(""),[y,w]=(0,l.useState)({name:"",email:"",phone:"",college:"",qualification:"",graduation_year:"",technology:"AI & Machine Learning Internship",duration_preference:"16 Weeks",message:""}),[C,k]=(0,l.useState)(!1),[S,O]=(0,l.useState)(""),[E,A]=(0,l.useState)("");(0,l.useEffect)(()=>{fetch("".concat(h,"/internships")).then(e=>e.json()).then(e=>{Array.isArray(e)&&e.length>0&&t(e.map(e=>{let t=o.TQ.find(t=>t.slug===e.slug),s=e.duration_tracks&&Object.keys(e.duration_tracks).length>0;return{...e,duration_tracks:s?e.duration_tracks:(null==t?void 0:t.duration_tracks)||{}}}))}).catch(()=>{})},[h]);let _=["All",...new Set(e.map(e=>e.category))],I="All"===s?e:e.filter(e=>e.category===s),D=e=>{window.open("https://forms.gle/AzMcejCyrBhH8baA6","_blank")},R=e=>{N(e),j(!0)},T=e=>w({...y,[e.target.name]:e.target.value}),W=async e=>{e.preventDefault(),k(!0),A(""),O("");try{let e={...y,message:"[Duration: ".concat(y.duration_preference,"] ").concat(y.message||"").trim()},t=await fetch("".concat(h,"/enquiries/internship"),{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(e)}),s=await t.json();if(!t.ok)throw Error(s.error||"Failed to submit application.");O("Application received! Our internship coordinator will contact you on WhatsApp within 48 hours."),w({name:"",email:"",phone:"",college:"",qualification:"",graduation_year:"",technology:"AI & Machine Learning Internship",duration_preference:"16 Weeks",message:""})}catch(e){A(e.message||"Error submitting application.")}finally{k(!1)}},M="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-sm focus:outline-none focus:border-vsBlue focus:bg-white transition-colors shadow-inner",P="block text-xs font-bold text-slate-600 mb-1.5 uppercase tracking-wider";return(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)(i.ZP,{title:"Remote Technology Internships | Kelvaris Technologies",description:"Apply for 100% remote technology internships at Kelvaris Technologies. Click any track to choose 6 Weeks (₹200), 8 Weeks (₹200), 12 Weeks (₹250), 16 Weeks (₹300), or 6 Months (₹1,000) with week-by-week syllabus & instant offer letter.",canonical:"https://www.kelvaris.com/internships",url:"https://www.kelvaris.com/internships",keywords:"remote internships India, software internships, 6 weeks internship, 8 weeks internship, 12 weeks internship, 16 Weeks internship, 6 months internship, Python internship, MERN internship, AI internship, Kelvaris Technologies"}),(0,a.jsxs)("div",{className:"min-h-screen bg-white text-slate-900 font-sans flex flex-col",children:[(0,a.jsx)("section",{className:"py-6 sm:py-9 bg-slate-50 border-b border-slate-200",children:(0,a.jsxs)("div",{className:"max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center",children:[(0,a.jsx)("span",{className:"text-xs font-bold text-vsOrange tracking-widest uppercase",children:"100% REMOTE INTERNSHIP PROGRAMS"}),(0,a.jsx)("h1",{className:"text-2xl sm:text-4xl font-extrabold text-[#01155C] tracking-tight mt-1.5 font-display",children:"Technology Internships & Live Projects"}),(0,a.jsxs)("p",{className:"text-slate-600 text-xs sm:text-sm max-w-2xl mx-auto mt-1.5",children:["Click any internship below to choose your duration (",(0,a.jsx)("strong",{children:"6 Weeks (₹200)"}),", "," ",(0,a.jsx)("strong",{children:"8 Weeks (₹200)"}),", ",(0,a.jsx)("strong",{children:"12 Weeks (₹250)"}),", ",(0,a.jsx)("strong",{children:"16 Weeks (₹300)"}),", or ",(0,a.jsx)("strong",{children:"6 Months (₹1,000)"}),"), view the dedicated week-by-week syllabus, and register online."]})]})}),(0,a.jsxs)("section",{className:"py-5 sm:py-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex-1 w-full",children:[(0,a.jsxs)("div",{className:"flex items-center justify-start gap-3 mb-5",children:[(0,a.jsx)("label",{htmlFor:"internship-filter",className:"text-xs font-extrabold text-[#01155C] uppercase tracking-wider shrink-0",children:"Filter:"}),(0,a.jsx)("select",{id:"internship-filter",value:s,onChange:e=>r(e.target.value),className:"flex-1 sm:flex-none sm:w-64 px-3.5 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs font-bold text-slate-800 focus:outline-none focus:border-vsOrange",children:_.map(e=>(0,a.jsx)("option",{value:e,children:"All"===e?"All Categories":e},e))})]}),(0,a.jsx)("div",{className:"grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5",children:I.map((e,t)=>(0,a.jsxs)("div",{className:"bg-white border border-slate-200 rounded-3xl overflow-hidden hover:border-vsBlue/40 transition-all flex flex-col justify-between shadow-sm hover:shadow-xl group",children:[(0,a.jsxs)("div",{onClick:function(){f(e);u(!0);},className:"block cursor-pointer",children:[(0,a.jsxs)("div",{className:"relative h-40 overflow-hidden",children:[(0,a.jsx)("img",{src:e.image_url,alt:e.title,width:400,height:160,className:"w-full h-full object-cover transition-transform duration-500 group-hover:scale-105",onError:e=>{e.currentTarget.onerror=null,e.currentTarget.src="https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80"}}),(0,a.jsx)("div",{className:"absolute top-3 left-3 px-2.5 py-0.5 rounded-full bg-white/95 backdrop-blur-md text-vsOrange text-[10px] font-bold border border-slate-200 shadow-xs",children:e.category}),(0,a.jsx)("div",{className:"absolute bottom-3 right-3 px-2.5 py-0.5 rounded-md bg-slate-900/80 text-white text-[10px] font-semibold",children:"\uD83C\uDF10 Remote Internship"})]}),(0,a.jsxs)("div",{className:"p-5 space-y-3.5",children:[(0,a.jsxs)("div",{className:"flex items-center justify-between",children:[(0,a.jsxs)("span",{className:"text-[11px] font-semibold text-slate-500",children:["Level: ",e.level]}),(0,a.jsx)(x.Z,{courseId:e.slug,initialRating:e.rating})]}),(0,a.jsxs)("h3",{className:"text-lg font-extrabold text-[#01155C] leading-snug font-display hover:text-vsOrange transition-colors",children:[(0,a.jsx)("span",{className:"inline-flex items-center justify-center w-6 h-6 rounded-full bg-vsOrange/10 text-vsOrange text-xs font-mono font-extrabold mr-2 align-middle",children:t+1}),e.title]}),(0,a.jsx)("p",{className:"text-xs text-slate-600 leading-relaxed line-clamp-2",children:e.short_description}),(()=>{let t=Object.values(e.duration_tracks||{}),s=t.length>0?Math.min(...t.map(e=>Number(e.onlinePrice||0)).filter(e=>e>0)):Number(e.price||200),l=t.length>0?"Select ".concat(t.map(e=>"".concat(e.label," (₹").concat(Number(e.onlinePrice).toLocaleString("en-IN"),")")).join(", ")," inside"):"Select duration & view syllabus inside";return(0,a.jsxs)("div",{className:"p-3 rounded-2xl bg-gradient-to-r from-orange-50/80 to-amber-50/80 border border-orange-200/80 space-y-1",children:[(0,a.jsxs)("div",{className:"flex items-center justify-between text-xs",children:[(0,a.jsxs)("span",{className:"font-bold text-slate-700 flex items-center gap-1.5",children:[(0,a.jsx)("span",{children:"Fee:"}),(0,a.jsxs)("strong",{className:"text-[#01155C] text-sm font-display",children:["Starting ₹",Number(s||e.price||200).toLocaleString("en-IN")]})]}),(0,a.jsx)("span",{className:"px-1.5 py-0.5 rounded bg-vsOrange text-white text-[9px] font-extrabold",children:"ONLINE ONLY"})]}),(0,a.jsx)("p",{className:"text-[10px] text-slate-600 font-medium",children:l})]})})(),(0,a.jsxs)("div",{children:[(0,a.jsx)("span",{className:"text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1 font-display",children:"Tech Stack:"}),(0,a.jsx)("div",{className:"flex flex-wrap gap-1",children:(e.technologies||[]).slice(0,4).map((e,t)=>(0,a.jsx)("span",{className:"px-2 py-0.5 rounded bg-slate-100 border border-slate-200 text-slate-700 text-[10px] font-mono",children:e},t))})]})]})]}),(0,a.jsxs)("div",{className:"p-5 pt-2 border-t border-slate-100 space-y-2.5",children:[(0,a.jsxs)("button",{type:"button",onClick:function(){f(e);u(!0);},className:"w-full py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-vsBlue hover:text-vsOrange hover:border-vsOrange/40 text-xs font-bold flex items-center justify-center gap-1.5 transition-all shadow-xs cursor-pointer",children:[(0,a.jsx)("span",{children:"\uD83D\uDCCB View Syllabus & Select Weeks"}),(0,a.jsx)("span",{children:"→"})]}),(0,a.jsxs)("div",{className:"grid grid-cols-2 gap-2",children:[(0,a.jsx)("button",{onClick:()=>R(e.title),className:"py-2.5 rounded-xl bg-slate-100 border border-slate-200 text-slate-700 hover:text-vsBlue text-xs font-bold transition-all",children:"Enquire Now"}),(0,a.jsxs)("button",{onClick:()=>D(e),className:"py-2.5 rounded-xl bg-vsOrange text-white text-xs font-extrabold hover:bg-orange-600 shadow-md shadow-vsOrange/20 transition-all flex items-center justify-center gap-1",children:[(0,a.jsx)("span",{children:"Register & Pay"}),(0,a.jsx)("span",{children:"⚡"})]})]})]})]},e.id))})]}),(0,a.jsx)("section",{className:"py-16 bg-slate-50 border-t border-slate-200",children:(0,a.jsxs)("div",{className:"max-w-7xl mx-auto px-4 sm:px-6 lg:px-8",children:[(0,a.jsxs)("div",{className:"text-center max-w-3xl mx-auto mb-12",children:[(0,a.jsx)("span",{className:"text-xs font-bold text-vsOrange tracking-widest uppercase",children:"SEAMLESS REMOTE INTERNSHIP"}),(0,a.jsx)("h2",{className:"text-2xl sm:text-3xl font-extrabold text-[#01155C] tracking-tight mt-2 font-display",children:"Offer Letter, WhatsApp Updates & Verified Certificate"}),(0,a.jsx)("p",{className:"text-slate-600 text-sm mt-3 leading-relaxed",children:"A simple, hassle-free internship experience — receive your official Offer Letter via email before your batch starts, stay updated through your batch WhatsApp group, and earn your verified Completion Certificate."})]}),(0,a.jsxs)("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-8",children:[(0,a.jsxs)("div",{className:"p-6 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-3",children:[(0,a.jsx)("div",{className:"w-12 h-12 rounded-xl bg-orange-100 text-vsOrange flex items-center justify-center text-2xl font-bold",children:"\uD83D\uDCC4"}),(0,a.jsx)("h3",{className:"text-lg font-bold text-[#01155C] font-display",children:"Official Offer Letter via Email"}),(0,a.jsx)("p",{className:"text-xs sm:text-sm text-slate-600 leading-relaxed",children:"Your official Offer Letter is sent directly to your registered email before your batch begins for easy college submission."})]}),(0,a.jsxs)("div",{className:"p-6 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-3",children:[(0,a.jsx)("div",{className:"w-12 h-12 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center text-2xl font-bold",children:"\uD83D\uDCAC"}),(0,a.jsx)("h3",{className:"text-lg font-bold text-[#01155C] font-display",children:"WhatsApp Batch Groups"}),(0,a.jsx)("p",{className:"text-xs sm:text-sm text-slate-600 leading-relaxed",children:"All communication and instructions are shared directly on WhatsApp — simply join your respective batch WhatsApp group after registration."})]}),(0,a.jsxs)("div",{className:"p-6 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-3",children:[(0,a.jsx)("div",{className:"w-12 h-12 rounded-xl bg-blue-100 text-vsBlue flex items-center justify-center text-2xl font-bold",children:"\uD83D\uDCDC"}),(0,a.jsx)("h3",{className:"text-lg font-bold text-[#01155C] font-display",children:"QR & ID Verified Certificate"}),(0,a.jsxs)("p",{className:"text-xs sm:text-sm text-slate-600 leading-relaxed",children:["Every completed intern receives an official Completion Certificate with a unique ",(0,a.jsx)("strong",{children:"Certificate ID & QR Code"})," — anyone can validate its originality anytime using the Certificate ID or by scanning the QR code."]}),(0,a.jsx)(n(),{href:"/verify-certificate",className:"inline-block text-xs font-extrabold text-vsOrange hover:underline",children:"Verify a Certificate →"})]})]})]})}),(0,a.jsx)(m.Z,{}),(0,a.jsx)("section",{id:"apply-form",className:"py-16 bg-white border-t border-slate-200",children:(0,a.jsxs)("div",{className:"max-w-3xl mx-auto px-4 sm:px-6 lg:px-8",children:[(0,a.jsxs)("div",{className:"text-center mb-8",children:[(0,a.jsx)("span",{className:"text-xs font-bold text-vsOrange tracking-widest uppercase",children:"NEED GUIDANCE FIRST?"}),(0,a.jsx)("h2",{className:"text-2xl sm:text-3xl font-extrabold text-[#01155C] mt-2 font-display",children:"Apply / Request Internship Counseling"}),(0,a.jsx)("p",{className:"text-slate-600 text-xs sm:text-sm mt-2",children:"Submit your details and our internship coordinator will reach out on WhatsApp within 48 hours."})]}),(0,a.jsx)("div",{className:"bg-white rounded-3xl border border-slate-200 shadow-xl p-6 sm:p-8",children:S?(0,a.jsxs)("div",{className:"py-10 px-6 rounded-2xl bg-emerald-50 border border-emerald-200 text-center",children:[(0,a.jsx)("div",{className:"w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 text-3xl flex items-center justify-center mx-auto mb-4",children:"✓"}),(0,a.jsx)("h4",{className:"text-xl font-bold text-emerald-900 mb-2",children:"Application Received"}),(0,a.jsx)("p",{className:"text-emerald-700 text-sm font-medium",children:S})]}):(0,a.jsxs)("form",{onSubmit:W,className:"space-y-4",children:[E&&(0,a.jsx)("div",{className:"p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs font-semibold",children:E}),(0,a.jsxs)("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-4",children:[(0,a.jsxs)("div",{children:[(0,a.jsx)("label",{className:P,children:"Full Name *"}),(0,a.jsx)("input",{type:"text",name:"name",required:!0,value:y.name,onChange:T,placeholder:"Enter your full name",className:M})]}),(0,a.jsxs)("div",{children:[(0,a.jsx)("label",{className:P,children:"Email *"}),(0,a.jsx)("input",{type:"email",name:"email",required:!0,value:y.email,onChange:T,placeholder:"you@email.com",className:M})]})]}),(0,a.jsxs)("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-4",children:[(0,a.jsxs)("div",{children:[(0,a.jsx)("label",{className:P,children:"Phone / WhatsApp *"}),(0,a.jsx)("input",{type:"tel",name:"phone",required:!0,value:y.phone,onChange:T,placeholder:"10-digit WhatsApp number",className:M})]}),(0,a.jsxs)("div",{children:[(0,a.jsx)("label",{className:P,children:"Preferred Duration *"}),(0,a.jsxs)("select",{name:"duration_preference",value:y.duration_preference,onChange:T,className:M,children:[(0,a.jsx)("option",{value:"6 Weeks",children:"6 Weeks — ₹200"}),(0,a.jsx)("option",{value:"8 Weeks",children:"8 Weeks — ₹200"}),(0,a.jsx)("option",{value:"12 Weeks",children:"12 Weeks — ₹250"}),(0,a.jsx)("option",{value:"16 Weeks",children:"16 Weeks — ₹300"}),(0,a.jsx)("option",{value:"6 Months",children:"6 Months — ₹1,000"})]})]})]}),(0,a.jsxs)("div",{className:"grid grid-cols-1 sm:grid-cols-3 gap-4",children:[(0,a.jsxs)("div",{children:[(0,a.jsx)("label",{className:P,children:"College *"}),(0,a.jsx)("input",{type:"text",name:"college",required:!0,value:y.college,onChange:T,placeholder:"College Name",className:M})]}),(0,a.jsxs)("div",{children:[(0,a.jsx)("label",{className:P,children:"Qualification"}),(0,a.jsx)("input",{type:"text",name:"qualification",value:y.qualification,onChange:T,placeholder:"B.Tech, BCA...",className:M})]}),(0,a.jsxs)("div",{children:[(0,a.jsx)("label",{className:P,children:"Grad. Year"}),(0,a.jsx)("input",{type:"text",name:"graduation_year",value:y.graduation_year,onChange:T,placeholder:"2026, 2027",className:M})]})]}),(0,a.jsxs)("div",{children:[(0,a.jsx)("label",{className:P,children:"Internship Track *"}),(0,a.jsx)("select",{name:"technology",value:y.technology,onChange:T,className:M,children:o.TQ.map(e=>(0,a.jsx)("option",{value:e.title,children:e.title},e.slug))})]}),(0,a.jsxs)("div",{children:[(0,a.jsx)("label",{className:P,children:"Message / Goals"}),(0,a.jsx)("textarea",{name:"message",rows:"3",value:y.message,onChange:T,placeholder:"Tell us about your goals or preferred start date...",className:M})]}),(0,a.jsx)("button",{type:"submit",disabled:C,className:"w-full py-3.5 rounded-xl bg-vsOrange text-white font-extrabold text-sm hover:bg-orange-600 shadow-md shadow-vsOrange/20 transition-all",children:C?"Submitting...":"Submit Application →"})]})})]})}),(0,a.jsx)(SyllabusModal,{isOpen:p,onClose:function(){u(!1);},internship:g}),(0,a.jsx)(c.Z,{isOpen:b,onClose:()=>j(!1),defaultCourse:v,mode:"enquiry"})]})]})}}},function(e){e.O(0,[7990,5154,4156,2888,9774,179],function(){return e(e.s=79038)}),_N_E=e.O()}]);