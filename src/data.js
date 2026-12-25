import i0 from './assets/project3.svg';
import i1 from './assets/chat.svg';
import i2 from './assets/project1.svg';
import i3 from './assets/project2.svg';
import i4 from './assets/project4.svg';
import i5 from './assets/story.svg';
import i6 from './assets/project5.svg';
import i7 from './assets/project6.svg';
import i8 from './assets/wallet.svg';
import i9 from './assets/school.svg';
import i10 from './assets/calendar.svg';
import i11 from './assets/shuffle.svg';
import i12 from './assets/laundry.svg';
import i13 from './assets/pkl.svg';
import i14 from './assets/clone.svg';
import i15 from './assets/topup.svg';
import i16 from './assets/landing.svg';
import i17 from './assets/money.svg';
// Kosongkan ('') bila belum ada: tombol/tautannya otomatis tidak aktif.
export const me={name:'MASHIRA',full:'Muhammad Arya Ramadhan',role:'Web, App & Software Developer',place:'Universitas Indraprasta PGRI',intro:'Turning problems into digital solutions.',email:'',
socials:[['GitHub','','Code and projects'],['LinkedIn','','Professional profile'],['Instagram','','Social updates']]};
// link: isi URL website/demo (https://...) agar muncul tombol "Lihat website", label Live, dan filter demo.
// Biarkan '' bila belum online. type: web | app | game.
export const projects=[
{title:"Sirien AI",type:"app",image:i0,color:"#8B5CF6",text:"An Android app exploring AI that runs locally, without relying on an internet connection.",tech:["Kotlin", "Offline AI"],link:'',challenge:"Running a language model on Android devices with limited resources.",features:["Offline AI chat", "Photo processing", "Document management", "Media utilities", "Voice commands", "Device functions such as alarms"]},
{title:"Shirian App",type:"app",image:i1,color:"#0F766E",text:"An AI chat app that handles several kinds of input and output.",tech:["React", "Supabase", "n8n", "Docker"],link:'',challenge:"Building an AI app that is more than a chatbot.",features:["AI conversation", "Send and generate images", "Image description", "Document analysis"]},
{title:"Sistem Manajemen Bioskop",type:"web",image:i2,color:"#2F5BFF",text:"A web system concept that brings together ticket booking for customers and daily operations for cinema staff.",tech:["Web App", "Management System", "3D"],link:'',challenge:"Helping visitors understand where a seat is before they book it.",features:["Online and offline ticket payment", "Customer and manager roles", "Inventory, facility and staff management", "3D auditorium exploration"]},
{title:"Ular Tangga Edukasi",type:"game",image:i3,color:"#C2410C",text:"A web board game where players move and also answer learning questions.",tech:["React", "AI"],link:'',challenge:"Making learning feel more interactive and fun.",features:["AI-generated questions", "Questions that can be refreshed", "Online multiplayer", "Bot players"]},
{title:"RM Memory",type:"game",image:i4,color:"#101010",text:"A horror game set in a hospital, about exploring and uncovering the truth behind the story.",tech:["Game", "PC", "Android"],link:'',challenge:"Building a story with its own identity and taking a web game to PC and Android.",features:["Exploration", "Hidden truth to uncover", "Story ending", "Cross-platform builds"]},
{title:"Silent Echo",type:"game",image:i5,color:"#3B0764",text:"A web horror game told as a visual novel.",tech:["Web Game", "Visual Novel"],link:'',challenge:"Making player choices part of the experience.",features:["Story and dialogue", "Player choices"]},
{title:"Stok Akun",type:"app",image:i6,color:"#BE185D",text:"A tool for recording digital account stock and the sales around it.",tech:["Inventory", "Sales", "Finance"],link:'',challenge:"Keeping sales records more systematic.",features:["Account stock records", "Sales records", "Daily sales recap", "Gross and net profit", "Transaction monitoring"]},
{title:"Time Do",type:"app",image:i7,color:"#15803D",text:"A study time management app that helps keep learning consistent.",tech:["React", "Productivity"],link:'',challenge:"Managing study time and staying consistent.",features:["Daily study target", "Study timer", "Break settings", "Schedule management", "Activity tracking"]},
{title:"Kepo",type:"app",image:i8,color:"#065F46",text:"An app for recording and watching personal finances.",tech:["Finance"],link:'',challenge:"Knowing where the money goes.",features:["Income records", "Expense records", "Financial monitoring"]},
{title:"Abjar RH",type:"web",image:i9,color:"#B45309",text:"A website for managing college class activities.",tech:["Web App", "Academic"],link:'',challenge:"Keeping class information organised and easy to reach.",features:["Attendance backup and recap", "Lecture schedule", "Classroom information", "Assignment information"]},
{title:"Jadwal RH",type:"web",image:i10,color:"#1D4ED8",text:"A simple view of the lecture schedule.",tech:["Web Utility"],link:'',challenge:"Helping users understand class times more easily.",features:["Schedule overview"]},
{title:"Group Online Picker",type:"web",image:i11,color:"#BE185D",text:"A small tool that splits people into random groups.",tech:["Web Utility"],link:'',challenge:"Some problems only need a simple tool.",features:["Random groups", "Random members"]},
{title:"Manajemen Laundry",type:"app",image:i12,color:"#0369A1",text:"A monthly subscription app concept for laundry businesses.",tech:["SaaS", "Business"],link:'',challenge:"Digitising daily operations for small businesses.",features:["Operational management", "Monthly subscription"]},
{title:"Aplikasi PKL Sekolah",type:"app",image:i13,color:"#4338CA",text:"An information system for student internship data.",tech:["Education", "Database"],link:'',challenge:"Recording and managing internship data.",features:["Internship records", "Data management"]},
{title:"Website Clone",type:"web",image:i14,color:"#B91C1C",text:"YouTube, Instagram and Spotify clones built to learn.",tech:["UI", "Web"],link:'',challenge:"Learning interface and interaction patterns people already know.",features:["YouTube Clone", "Instagram Clone", "Spotify Clone"]},
{title:"Website Top Up",type:"web",image:i15,color:"#C2410C",text:"A top up website built with one teammate for a client.",tech:["Freelance", "Web"],link:'',challenge:"Turning user and client needs into a product.",features:["Two person collaboration"]},
{title:"Landing Page UMKM",type:"web",image:i16,color:"#6D28D9",text:"Landing pages that introduce a small business and its services.",tech:["Freelance", "Landing Page"],link:'',challenge:"Understanding the business before choosing a look and structure.",features:["Business profile", "Products and services"]},
{title:"Website Keuangan",type:"web",image:i17,color:"#155E75",text:"A website for a financial management need.",tech:["Freelance", "Finance"],link:'',challenge:"Turning business needs into a web solution.",features:["Financial management"]}];
// Daftar yang pernah digunakan, dipelajari, atau dieksplorasi.
export const skills=[
 ["Languages","#C6FF00",["HTML", "CSS", "JavaScript", "Python", "C++", "Java", "PHP", "Kotlin"]],
 ["Frameworks & libraries","#8FB0FF",["Laravel", "Tailwind CSS", "React", "Vue JS", "Next.js"]],
 ["Database & backend","#FFD43B",["MySQL", "SQLite", "Supabase"]],
 ["Design & UI/UX","#FF8FB1",["Figma", "Canva"]],
 ["Tools & environment","#FF8A57",["Android Studio", "Docker", "Laragon", "Node.js", "Git"]],
];
// Gambar belakang kartu: ganti berkas di assets/certificates (nama sama), atau ubah nama di kolom ke-4.
// sample:true = data contoh, ganti dengan data asli lalu hapus tandanya.
export const wins=[
 ["Game","Nomination or award related to Best Game Design Concept",false,"game"],
 ["IBM","Certificate from IBM",false,"ibm"],
 ["App","Took part in an application development competition",false,"app"],
 ["Web","Web design competition finalist",true,"web"],
 ["UI/UX","UI/UX design challenge",true,"uiux"],
 ["AI","AI fundamentals certificate",true,"ai"],
 ["Code","Programming competition participant",true,"code"],
 ["Hack","Campus hackathon, best prototype",true,"hack"],
 ["Talk","Speaker at a tech sharing session",true,"talk"],
];
export const journey=[
 ["Junior high","First touch with computers","Getting curious about how games and websites work.",true],
 ["Vocational school","Learning to code","Programming basics, simple websites, internship and school projects.",true],
 ["College","Informatics Engineering","Studying at Universitas Indraprasta PGRI.",false],
 ["Projects","Building my own products","Web apps, Android apps and games that start from real problems.",false],
 ["Competition","Games and applications","Joining game design and application development competitions.",false],
 ["Freelance","Client work","A top up website, landing pages for small businesses and a finance website.",false],
];
// Keterangan singkat yang muncul saat keahlian disorot.
export const about={HTML:'Structure of web pages.',CSS:'Layout and styling for the web.',JavaScript:'Interaction and logic on the web.',React:'Component-based interfaces.','Next.js':'A framework built on React.','Vue JS':'A framework for building interfaces.','Tailwind CSS':'Utility-first styling.',Laravel:'A PHP framework for web apps.',PHP:'Server-side web programming.',Python:'A general-purpose programming language.','C++':'Programming fundamentals and logic.',Java:'Object-oriented programming.',Kotlin:'Android app development.',MySQL:'Relational database.',SQLite:'Lightweight local database.',Supabase:'Database and backend services.','Android Studio':'Environment for Android apps.',Docker:'Containers for consistent environments.','Node.js':'JavaScript runtime.',Laragon:'Local development environment.',Git:'Version control.',Figma:'Interface design.',Canva:'Visual design.'};
