
/* ---------- Supplied local photographs (embedded) ---------- */
const OFFN=Array.from({length:8},(_,i)=>'assets/images/office-'+(i+1)+'.jpg');
const RAMA_IMG=Array.from({length:5},(_,i)=>'assets/images/rama-'+(i+1)+'.jpg');
const KR=Array.from({length:10},(_,i)=>'assets/images/krishna-'+(i+1)+'.jpg');
const P2=Array.from({length:11},(_,i)=>'assets/images/ranga-phase2-'+(i+1)+'.jpg');
const ROUTE=document.body.dataset.route||'home';
const IMG={ranga:'assets/images/ranga.jpg',vishnu:'assets/images/vishnu.jpg',krishna:'assets/images/krishna.jpg',rama:'assets/images/rama.jpg',plots:'assets/images/plots.webp',reception:'assets/images/reception.jpg',logo:'assets/images/logo.png',logow:'assets/images/logo-white.png'};
/* ---------- Original site data (kept verbatim) ---------- */
const WIX='https://static.wixstatic.com/media/';
const M=(id,w=1600)=>WIX+id+'/v1/fit/w_'+w+',h_'+w+',q_80,enc_auto/'+id;
const SZ=(u,w)=>u.replace(/\/v1\/fit\/w_\d+,h_\d+,/,'/v1/fit/w_'+w+',h_'+w+',');
const ORIG=u=>u.replace(/\/v1\/.*$/,'');
const CHAIRMAN_IMG='assets/images/chairman.jpg';
const SHIVA_VID=[{src:'videos/shiva-kuteera-drone.mp4',poster:'videos/shiva-kuteera-drone.jpg',t:'Entrance & avenue'},{src:'videos/shiva-kuteera-walkthrough.mp4',poster:'videos/shiva-kuteera-walkthrough.jpg',t:'Aerial view'}];
const VGN=18,VGSRC=i=>'videos/video'+(i+1)+(i===0?'.mov':'.mp4');
const VIDS=v=>`<div class="lvid-grid">${v.map(x=>`<figure class="lvid rv"><video controls playsinline preload="none" poster="${x.poster}"><source src="${x.src}" type="video/mp4"></video><figcaption>${x.t}</figcaption></figure>`).join('')}</div>`;
const SHIVA_GAL=['assets/images/shiva-1.jpg','assets/images/shiva-2.jpg','assets/images/shiva-3.jpg','assets/images/shiva-4.jpg','assets/images/shiva-5.jpg','assets/images/shiva-6.jpg','assets/images/shiva-7.jpg','assets/images/shiva-8.jpg','assets/images/shiva-9.jpg'];
const SHIVA_PLAN='assets/images/shiva-master-plan.jpg';
const SHIVA_BRO={base:'assets/brochures/shiva/page-',n:16,pdf:'assets/brochures/Sri-Shiva-Kuteera-Brochure.pdf',cover:'assets/brochures/shiva/cover.jpg',size:'13 MB',thumbs:[2,4,5,12],desc:'The complete Sri Shiva Kuteera brochure: setting, plot sizes, approvals, location map, master plan, progress photographs and a profile of our Chairman.'};
const SHANKARA_GAL=['assets/images/shankara-1.jpg','assets/images/shankara-2.jpg','assets/images/shankara-3.jpg','assets/images/shankara-4.jpg','assets/images/shankara-5.jpg','assets/images/shankara-6.jpg','assets/images/shankara-7.jpg','assets/images/shankara-8.jpg','assets/images/shankara-9.jpg'];
const F=a=>a.map(x=>M('f8cafb_'+x+'~mv2.jpg')),S=a=>a.map(x=>M('3aeb7b_'+x+'~mv2.jpeg'));
const AER=M('f8cafb_6b9d19d4ad864dd695b66389e187a94e~mv2.jpg'),PLAN=M('f8cafb_a202ea36fdd3484c897f435ce04fa88b~mv2.png');
const RANGA_PHOTO=IMG.ranga;
const VISHNU_PHOTO=IMG.vishnu; const KRISHNA_PHOTO=IMG.krishna; 
const CH=['Multipurpose Community Hall','Yoga & Meditation Centre','Swimming Pool','Indoor & Out Door Games','Recreation Centre with Hotel','Children Play area'];
const BASIC=['Gated Community with 24/7 Security','Parks and Greenery Maintain','Children Play area'];
const NEARC=['Nandi Medical Institute','ISHA Foundation- Naga Mantapa','Nandhi Hills','Avalabetta','Lepakshi Temple','Srinivasa Sagara Dam','Sri Sathya Sai Sarla Memorial Hospital','Kempegowda International Airport','KIADB'];
const NH=['Nandi Medical Institute','ISHA Foundation – Naga Mantapa','Nandi Hills'];
const AIR=['Srinivasa Sagara Dam','Sri Sathya Sai Sarla Memorial Hospital','Kempegowda International Airport','KIADB'];
const P=[
{id:'srikrishnakuteera',noPlan:1,n:'Sri Krishna Kuteera',loc:'Peresandra, Chikkaballapur',img:KR[0],detailImg:IMG.krishna,acre:'50 Acres',ap:'D.C converted with DTCP Approval with individual E Katha Registered.',
 t:'Premium Residential Villa Plots & Studio Villas Project for sale at Peresandra.',tag:'(Affordable price of 16.99 lakhs per Studio Villa)',
 ov:['Premium Residential Villa Plots Project and Studio villas with all Modern Amenities & facilities, located 1km from NH7 with a proposed Modern Club House, Lap of nature, Surrounded mountain views, with great connectivity. Lush green surroundings with a panoramic for a pollution-free environment.','International airport, national highways, state highways (The city of Chikkaballapur has well connected prominent highways. Four laned NH- 44, National Highway 69 (India) and State Highway 74 (Karnataka) are the three major highways passing through the city.)'],
 am:CH,near:NEARC,
 gal:KR,
 legal:['Crystal clear paperwork for hassle-free registration','Ready-to-construct, plotted development, Studio Villas']},
{id:'sriramakuteera',noPlan:1,n:'Sri Rama Kuteera',loc:'NH 7, Peresandra, Chikkaballapur',img:RAMA_IMG[1],detailImg:IMG.rama,acre:'30 Acres',ap:'D.C converted, DTCP Approval with individual E Katha Registered.',
 t:'Residential Plots on NH 7 at Peresandra of Chikkaballapur',tag:'Residential Plots for sale on NH 7 at Peresandra of Chikkaballapur',
 ov:['A Premium residential project right on NH-07 (Bangalore to Hyderabad) Highway near Bangalore International Airport. Located in the burgeoning growth corridor of North Bangalore, adjacent to Government Medical College and Multi Speciality Hospital @ Peresandra.','International airport, national highways, state highways (The city of Chikkaballapur has well connected prominent highways. Four laned NH- 44, National Highway 69 (India) and State Highway 74 (Karnataka) are the three major highways passing through the city.)'],
 am:BASIC,near:NEARC,
 gal:RAMA_IMG,
 legal:['Crystal clear paperwork for hassle-free registration','Ready-to-construct plotted development']},
{id:'srirangakuteera',n:'Sri Ranga Kuteera',loc:'Chikkaballapur',img:RANGA_PHOTO,acre:'40 Acres',ap:'D.C converted with CUDA approval and RERA Registered.',
 t:'Residential Plots at Chikkaballapur',tag:'Residential Plots for sale at Chikkaballapur, Rural Bangalore.',
 ov:['A premium residential project spread over 40 acres of lush green surroundings in Chikkaballapur District, offering residential plots under the Sri Ranga Kuteera project head.','The project features a proposed club house with a multipurpose hall, gym, swimming pool, yoga & meditation centre, recreation centre, indoor & outdoor games and a children play area.','Well connected to the international airport, national highways and state highways, with easy access to educational institutions, hospitals and the district headquarters.'],
 am:CH,near:['Nandi Medical Institute','ISHA Foundation- Naga Mantapa','Nandhi Hills','Skandagiri Hills','Sri Ranganatha Swamy Temple','Srinivasa Sagara Dam','Sri Sathya Sai Sarla Memorial Hospital','Kempegowda International Airport','KIADB'],
 gal:F(['b68cba7d7cf24148a5518aa8263d0522','4b9e914dc51746edbed9948209eb1cfa','3b410ffac9a043c7bc30b2bd707922df','29b65f39dd79475a9e4e8a426d2cc423','20b0eb5a63a444929299cc619779c139','41e00ed3172a47b3b53793e032c428d3']),
 legal:['Crystal clear paperwork for hassle-free registration','Ready-to-construct plotted development'],
 about:['About Chikkaballapura','Chikkaballapura is a newly carved district out of Kolar in the southern part of the state, which has the potential to be a Greater Bengaluru. Chikkaballapur is the commercial hub for the silk industry. It’s the second largest district practicing sericulture with the average cocoon production higher than the state average. The region is also known for the variety of fruits and vegetables that it produces, including grapes, mango, pomegranate, tomato, potato, carrot and brinjal. As per a study, 40% of Bangalore’s required fruits, vegetables and flowers are supplied by Chikkaballapura.','Water sources: the rivers Papagni, Chitravathi and Pinakini.']},
{id:'srirangakuteeraphase2',n:'Sri Ranga Kuteera – Phase 2',loc:'Chikkaballapura',img:P2[0],detailImg:P2[1],acre:'9.18 Acres',ap:'CUDA Approved with E-Khata',
 t:'A New Chapter of Trust, Growth & Opportunity',tag:'Continuing the Legacy of Trust. Creating New Landmarks for the Future.',
 ov:['Following the grand success of Sri Ranga Kuteera Phase 1, Charigan Group is proud to announce the launch of Sri Ranga Kuteera Phase 2, continuing our commitment to delivering premium residential plotted developments with quality infrastructure, transparent documentation and lasting investment value.','Spread across 9.18 acres, this thoughtfully planned residential development features 141 beautifully designed plots, offering an ideal opportunity for those aspiring to build their dream home or make a promising investment for the future.','Located in the growing region of Chikkaballapura, Sri Ranga Kuteera Phase 2 carries forward the vision and development standards established in Phase 1, combining peaceful surroundings, well-planned layouts and convenient connectivity.','The project is CUDA Approved with E-Khata, reflecting Charigan Group’s commitment to regulatory compliance, transparent documentation and customer confidence.'],
 am:[],near:[],gal:P2,noPlan:1,
 hl:[['Total Project Extent','9.18 Acres'],['Thoughtfully Planned','141 Plots'],['Approval','CUDA Approved'],['Documentation','E-Khata']],
 facts:[['Project Extent','9.18 Acres'],['Plots','141 Thoughtfully Planned Plots'],['Location','Chikkaballapura'],['Approval','CUDA Approved'],['Documentation','E-Khata'],['Developer','Charigan Group']],
 legal:['Crystal clear paperwork for hassle-free registration','Thoughtfully planned plotted development']},
{id:'srivishnukuteera',n:'Sri Vishnu Kuteera',loc:'Situated on national Highway Bangalore - Hyderabad | Chikkaballapur District',img:VISHNU_PHOTO,acre:'',ap:'D.C converted, CUDA Approval with individual E Katha Registered.',
 t:'A Premium Residential Villa Plots Project',tag:'Situated on national Highway Bangalore - Hyderabad | Chikkaballapur District',
 ov:['The Most Premium and Highly Attractive Residential Plotted Development in Chikkaballapura, spread across a lush green landscape.','Discover Sri Vishnu Kuteera, an exclusive residential plotted development nestled amidst the serene and picturesque surroundings of Chikkaballapur District. This premium project offers thoughtfully planned residential plots that are ideal for immediate construction and promise excellent appreciation potential.','The project has successfully completed all development works and is ready for registration with individual E-Khata, ensuring a smooth and hassle-free ownership process.','Strategically located on the National Highway connecting Bengaluru and Hyderabad, Sri Vishnu Kuteera offers outstanding connectivity, excellent visibility, and easy accessibility. Whether you are looking to build your dream home or make a rewarding investment, this project presents a lucrative opportunity with strong potential for high rental income and an excellent return on investment (ROI).','Sri Vishnu Kuteera is more than just a residential layout – it’s a well-thought-out community that balances nature with infrastructure, location with convenience, and investment with lifestyle.'],
 am:[...BASIC,'Color Stamped Roads','Majestic Grand Arch Entrance','Secured Community','Lush Greenery with Planter Boxes','Direct Access to National Highway','Underground Cabling System'],near:NEARC,gal:[M('3aeb7b_fab0e62af63c4c52b902f15e5e30fb56f003.jpg'),M('3aeb7b_60a2a2ad4044411e9ff8a6333b7b927df003.jpg'),M('3aeb7b_649291a09c644f1c939d207ad46ffc92~mv2.jpeg'),M('3aeb7b_cb68746809294f68b73437e160c9762f~mv2.jpeg'),M('3aeb7b_614eaf529d26428099fe5292a2b2a189~mv2.jpeg'),M('3aeb7b_e371d99176b24641ba6b462f33454a53~mv2.jpeg'),M('3aeb7b_0fe18c7c4ab64a3792570494055c2ad0~mv2.jpeg')],noPlan:1,legal:['Crystal clear paperwork for hassle-free registration']},
{id:'srishivakuteera',plan:SHIVA_PLAN,bro:SHIVA_BRO,n:'Sri Shiva Kuteera',loc:'Tumkur Nelamangala Highway',img:M('3aeb7b_e61415fb27d148e2aaa8ca22816f1ace~mv2.jpeg'),acre:'8.15 Acres · 151 Plots',ap:'Approved by Magadi Planning Authority (MPA) & RERA Registered',
 t:'A Premium Residential Plotted Development',tag:'City Within Reach. Nature at Your Doorstep',
 ov:['Sri Shiva Kuteera is a thoughtfully planned residential plotted development by Charigan Group, located at Soluru, Kunigal Road, near the iconic Shivagange Hill. Spread across 8.15 acres, the project offers 151 premium residential plots in a peaceful setting surrounded by natural beauty. Designed for both homeowners and investors, it offers the perfect balance of peaceful surroundings and excellent road connectivity, ideal for building your dream home or investing in the fast-growing Tumakuru corridor.','Development nearing completion, Ready for registration.'],
 am:BASIC,near:['Shivagange Hill','Shree Siddaganga Mutt','Kunigal','Soluru','Markonahalli Dam','Siddaganga Hospital & Research Centre','NH-75 (Bengaluru–Mangaluru Highway)','Kempegowda International Airport','KIADB'],
 gal:SHIVA_GAL,vid:SHIVA_VID,
 legal:['Crystal clear paperwork for hassle-free registration','Ready-to-construct plotted development'],
 facts:[['Project Area','8.15 Acres'],['Residential Plots','151 Premium Plots'],['Location','Soluru, Kunigal Road'],['Nearby Landmarks','Soluru, Kunigal & Shivagange Hill'],['Approval','MPA Approved RERA'],['Status','Registered']],
 about:['Where Serenity Meets Smart Living','Welcome to Sri Shiva Kuteera, an exclusive residential plotted development by Charigan Group, where peaceful living meets thoughtful planning. The project blends natural surroundings with modern infrastructure, creating an ideal environment for families and investors alike.','Whether you’re planning to build your dream home or make a smart real estate investment, the project promises comfort, convenience and long-term growth.','Build Your Future in the Lap of Nature.']}
];
const PX=[
{id:'srishankarakuteera',n:'Sri Shankara Kuteera',loc:'Near ISHA Foundation Arch, Chikkaballapura',img:SHANKARA_GAL[0],acre:'2.5 Acres',ap:'CUDA Approved',
 t:'A Landmark of Trust & Success',tag:'Another Successful Development. Another Milestone of Trust.',
 ov:['Sri Shankara Kuteera is a premium residential plotted development by Charigan Group, strategically located near the ISHA Foundation Arch, Chikkaballapura.','Spread across 2.5 acres, the project comprises over 30 thoughtfully planned residential plots, offering a harmonious blend of peaceful surroundings, natural beauty and investment potential.','This CUDA-approved development reflects Charigan Group\u2019s commitment to quality development, transparent documentation and customer satisfaction.','Successfully sold out, Sri Shankara Kuteera stands as yet another milestone in Charigan Group\u2019s journey of delivering value and earning the trust of its customers.'],
 am:[],near:[],gal:SHANKARA_GAL,noPlan:1,
 hl:[['Location','Near ISHA Foundation Arch, Chikkaballapura'],['Total Extent','2.5 Acres'],['Total Plots','30+'],['Approval','CUDA Approved']],
 facts:[['Location','Near ISHA Foundation Arch, Chikkaballapura'],['Total Extent','2.5 Acres'],['Total Plots','30+'],['Project Type','Residential Plotted Development'],['Approval','CUDA Approved'],['Project Status','Sold Out']],
 legal:['CUDA Approved residential plotted development']}
];
const PA=[...P,...PX];
const OFF=F(['2c55b5f5227543aba0f855b2b69d7f98','c809b3deb003480d90486f5848ed7571','796cf68c868241e7859b5e8d5507765b','037c7ff628154e6eb0469b5f996cd537','0239dab0c9f44250a9effc93aebbcc3b','a9d7d5a465654440929cebc8c7de860f','fce25c1961124595806d5601562ac040','d9087f86351f44a486b2780d0a0e824e']);
/* Hero expanding image: supplied photo of open plots, internal road and palm trees (1094×728, embedded WebP) */
const HERO=[IMG.plots]; /* alternate existing Charigan project photograph for the hero reveal */
const HERO_BG=M('f8cafb_b68cba7d7cf24148a5518aa8263d0522~mv2.jpg'); /* background photo behind the headline */

const IC=(n,e='png')=>M('f8cafb_'+n+'~mv2.'+e);
const AMI={'Multipurpose Community Hall':IC('7f6fbf8da27e4b659a6269adfaefb1a8'),'Yoga & Meditation Centre':IC('4217a08ecd094359b8914a548f7166d4'),'Swimming Pool':IC('491aa49d7db24f278dfadd7af9aabc6d'),'Indoor & Outdoor Games':IC('add9e2e0c241455286fbd8ed6d2d7564'),'Recreation Centre with Hotel':IC('6a112437bf0c41efbaf15d7d04dadbb7'),'Children Play Area':IC('d1c0580772504d47b336b2eb525dccef'),'Gated Community with 24/7 Security':IC('88a1335f570349b99ae3647e90d1aea4'),'Parks and Greenery Maintained':IC('628217ce7f2c48f3a76a39f07fbf4532'),'Parks and Greenery Maintain':IC('628217ce7f2c48f3a76a39f07fbf4532'),'Indoor & Out Door Games':IC('add9e2e0c241455286fbd8ed6d2d7564'),'Children Play area':IC('d1c0580772504d47b336b2eb525dccef'),'Color Stamped Roads':IC('b0c8bb0bb8a1481b9471c4170759da8f'),'Majestic Grand Arch Entrance':IC('7f6fbf8da27e4b659a6269adfaefb1a8'),'Secured Community':IC('88a1335f570349b99ae3647e90d1aea4'),'Lush Greenery with Planter Boxes':IC('628217ce7f2c48f3a76a39f07fbf4532'),'Direct Access to National Highway':IC('3f12a330776445cba6e7f21ccd71706a'),'Underground Cabling System':IC('3d586102388e458384277444c7a8f04c')};
const LOC={'Nandi Medical Institute':IC('3ab28b74441d4e13a9721406c4ce6fbf','jpg'),'ISHA Foundation – Naga Mantapa':IC('1791657bed0a456682ea4b28582b89f6'),'ISHA Foundation- Naga Mantapa':IC('1791657bed0a456682ea4b28582b89f6'),'Nandi Hills':IC('5e73c4a1c76948f0be0a04f869e261e5','jpeg'),'Nandhi Hills':IC('5e73c4a1c76948f0be0a04f869e261e5','jpeg'),'Avalabetta':IC('3467fdc398424f649f336ff158abfc04'),'Lepakshi Temple':IC('6c26b51665d04293826bc11180ae8560','jpg'),'Srinivasa Sagara Dam':IC('f338ac7f60234118a42d7ea4c0c33795','jpeg'),'Sri Sathya Sai Sarla Memorial Hospital':IC('54edcbecad624a7885a8b46f483bbb8f','jpg'),'Kempegowda International Airport':IC('89d2a05fe525491c85b0b98bc44da5a2','webp'),'KIADB':IC('45a4facf9ede4f59917c69580273b6c8','jpg'),'Skandagiri Hills':IC('e4767815792845f9a5bb9bb5b077eb5c','jpeg'),'Sri Ranganatha Swamy Temple':IC('1630992dabcb4eeca6a2594a5b935d83','jpg'),
'Shivagange Hill':M('3aeb7b_b8fee5d642964184af3200ccb3c77005~mv2.jpg'),'Shree Siddaganga Mutt':M('3aeb7b_8e4428918adc4e068cd256cb298e3640~mv2.jpg'),'Kunigal':M('3aeb7b_4055da5e1411402c96540f1bb133c442~mv2.jpg'),'Soluru':M('3aeb7b_dd2e7a65730248aab8bbdd1badcc89cc~mv2.jpg'),'Markonahalli Dam':M('3aeb7b_51eae20143144f779c3c366ef73654c0~mv2.jpg'),'Siddaganga Hospital & Research Centre':M('3aeb7b_cb0bd4d3f11c4f9f878972fb806c5cf2~mv2.jpg'),'NH-75 (Bengaluru–Mangaluru Highway)':M('3aeb7b_53e5e12241594a6a920aea2ce497e0c6~mv2.jpg')};
const HLI=[IC('85164771607f4a8f9d489db2f588a2d8','jpg'),IC('9ccdaeffcf78445ab2ab4d56d717038b','jpg'),IC('89ca4b95b434496cac3788d7c185504b','jpg'),IC('3c3f6dde1ad743148621389c40918c19','jpg')];
const EX={
srikrishnakuteera:{ls:'D.C converted with DTCP Approval with individual E Katha Registered.',l1:'Crystal clear paperwork for hassle-free registration',l2:'Ready-to-construct, plotted development, Studio Villas',hl4:1},
sriramakuteera:{ls:'D.C converted, DTCP Approval with individual E Katha Registered.',l1:'Crystal clear paperwork for hassle-free registration',l2:'Ready-to-construct plotted development'},
srirangakuteera:{ls:'D.C converted and CUDA Approved',l1:'Crystal clear paperwork for hassle-free registration',l2:'Ready-to-construct plotted development',hl4:1},
srivishnukuteera:{ls:'D.C converted, CUDA Approval with individual E Katha Registered.',l1:'Crystal clear paperwork for hassle-free registration',l2:'Project Development Completed and Ready for registration with Individual E - Katha'},
srirangakuteeraphase2:{ls:'CUDA Approved with E-Khata.',l1:'Transparent documentation and regulatory compliance',l2:'Thoughtfully planned layout of 141 plots'},
srishankarakuteera:{ls:'CUDA Approved.',l1:'Transparent documentation',l2:'Successfully developed and sold out'},
srishivakuteera:{ls:'D.C Converted & MPA Approved with individual E Katha.',l1:'Crystal clear paperwork for hassle-free registration',l2:'Ready-to-construct plotted development'}};
const LINE='Homes thoughtfully crafted to create lasting memories, designed for living and cherishing life\u2019s moments, rather than simply being treated as a transaction or commodity.';
PA.forEach(p=>{Object.assign(p,EX[p.id]);p.line=p.id==='srishankarakuteera'?'Another Successful Development. Another Milestone of Trust. Charigan Group \u2013 You Dream, We Build Them.':p.id==='srishivakuteera'?'Sri Shiva Kuteera offers a peaceful residential community where nature, connectivity, and modern living come together in perfect harmony.':p.id==='srirangakuteeraphase2'?'Sri Ranga Kuteera Phase 2 – Continuing the Legacy of Trust. Creating New Landmarks for the Future.':LINE});
const LGIC=[IC('6bf95eef000b4d96baf87245b9b8ef3e'),IC('48f4ca5de9894c6ca6fb494e92308710'),IC('98b1698d75024f6b8ba68dc1fa06ed84')];
const WI=[['Exempts investors from a variety of closing costs','Unlike other real estate assets, once purchased, the land does not require any power bills, mortgage payments, insurance, or roof repairs or replacements. Moreover, property taxes are the least expensive, so your asset will not incur unexpected expenditures and will quietly appreciate.'],['Grants flexibility','Buyers usually prefer the liberty to design and create their homes according to their interests, preferences, and comfort. It is because individuals are more inclined to build houses that will last a long time or may wish to sell them off to develop a commercial or residential property. In any case, the rates of return on land investments will be frighteningly high.'],['Land needs the least maintenance','Owning a piece of land provides financial stability and peace of mind since it remains in excellent shape and rises in value without any maintenance. As a result, experts advise investing in branded plots and purchasing property for future development. In any case, you\u2019ll be able to sell your land for a higher price in the future.'],['The land is a real asset','Investing in an empty plot of land is far less risky than investing in stocks. It is not going to vanish or lose its worth overnight; instead, currency and monetary values will be unstable in the worst-case scenario. Regardless of the ongoing status of the global economy, the value of land continues to rise.'],['Comparatively less competition for new investors','When it comes to RERA-approved, branded land investments, there is limited competition, making it comparatively easier to enter the market as a buyer and acquire your first acre of land (your first deal) for a reasonable price. Because land is less expensive than residential flats, it is an excellent capital investment for people on a tight budget.']];
/* ---------- Content copied verbatim from the existing site ---------- */
const TESTS=[["I am really happy with the experience I got from them. The prices are just right, not too high. They offer the best plots in budget and most importantly they have a great customer service.","Kamraj K"],["Famous developer of Bangalore North side, especially towards International Airport road side and moreover Company MD is such a Nice person with great mentorship","Naveen Kumar"],["Very good project well planned, Glad i invested in Sree Rama kuteera layout. Genuine documents.. genuine development works. Location is too good.. good vibes at property.","Murali Hrithika"]];
const MVD=[['Our Mission','"You Dream, We Build Them" At Charigan Group, we turn dreams into reality. Our mission is to empower you to achieve the dream of owning property or building your perfect home. Partner with us to experience real estate projects that offer international amenities and facilities, backed by transparent, crystal-clear documentation. Let us make your dream home a reality.',1],['Our Vision','A future where every individual has their basic needs met, and Charigan Group is a catalyst for positive change in the communities we serve.',0],['Our Philosophy','At Charigan Group, we are deeply committed to making a positive impact on the communities we serve. Our dedication to social responsibility is as strong as our commitment to setting industry benchmarks in quality, customer focus, and transparency. Our group is actively engaged in Corporate Social Responsibility (CSR) initiatives focused on supporting education for underprivileged students. We have taken meaningful steps towards this goal by adopting government schools and many other initiatives.',1]];
const VALUES=[['Built to Trust','We believe in honest communication, transparent dealings and building lasting relationships with every customer.'],['On Time, On Budget','We focus on thoughtful planning and responsible execution to keep projects aligned with agreed timelines and budgets.'],['Stress-Free Process','We aim to make the property journey clearer and easier through guidance, responsive support and straightforward documentation.'],['Family-Centric','We consider the needs of families when shaping places where people can plan their future and feel at home.'],['Top-Notch Architecture','We value considered layouts, functional spaces and quality design that support comfortable, lasting communities.']];
const ABOUT1=()=>`Established in 2008, Charigan Group boasts a rich legacy of ${yrs} years in the real estate sector. We have catered to a diverse clientele, facilitating transactions for both commercial and residential plots, ranging from local buyers to international investors.`;
const ABOUT2='Beyond our business success, Charigan Group is deeply committed to enhancing the communities we serve. We actively participate in initiatives focused on sustainable development, environmental conservation, and social responsibility. By reinvesting in our communities, we aim to foster a brighter future for all stakeholders.';
const ADDR='#1238, 1st Floor, 7th Main, B Cross, B Sector, Yelahanka New Town, Bengaluru – 560064';
const TEL='+91 6366663158',TELH='tel:+916366663158',MAIL='sales@charigangroup.com',WA='https://wa.me/919483271522';
const SOC=[['Facebook','https://www.facebook.com/profile.php?id=61566769056302','<path d="M14 8h3V4h-3a4 4 0 0 0-4 4v2H8v4h2v8h4v-8h3l1-4h-4V8z" fill="currentColor"/>'],['Instagram','https://www.instagram.com/charigan_projects','<rect x="3.5" y="3.5" width="17" height="17" rx="5" fill="none" stroke="currentColor" stroke-width="1.6"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="1.6"/><circle cx="17.3" cy="6.7" r="1.1" fill="currentColor"/>'],['YouTube','https://youtu.be/pqppo1sVPsw','<path d="M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.5 2.5 0 0 0 2.4 7.2 26 26 0 0 0 2 12a26 26 0 0 0 .4 4.8 2.5 2.5 0 0 0 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8A26 26 0 0 0 22 12a26 26 0 0 0-.4-4.8zM10 15V9l5.2 3L10 15z" fill="currentColor"/>']];

/* ---------- helpers ---------- */
addEventListener('error',e=>{const i=e.target;if(!i||i.tagName!=='IMG')return;if(/\/v1\//.test(i.src)&&!i.dataset.fb){i.dataset.fb=1;i.src=ORIG(i.src);return}i.classList.add('broken')},true);
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],yrs=new Date().getFullYear()-2008;
const pad2=n=>String(n).padStart(2,'0');
const gcls=(i,n)=>{const full=Math.floor(n/5)*5,r=n-full;if(i<full){const k=i%5;return k===0?'g7':k===1?'g5':''}const j=i-full;return r===1?'g12':r===2?'g6':r===4?'g6':''};
const AR='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M4 12h15M13 6l6 6-6 6"/></svg>';
const AL='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M20 12H5M11 6l-6 6 6 6"/></svg>';
const PLAY='<svg viewBox="0 0 24 24"><path d="M6 4l14 8-14 8z" fill="currentColor"/></svg>';
const TOPO=`<div class="topo" aria-hidden="true"><svg viewBox="0 0 800 800" fill="none" stroke="#C58A2B" stroke-width=".8">${[0,1,2,3,4,5,6,7,8,9].map(k=>{const s=1+k*.17;return`<path d="M${400-150*s} ${400-10*s} C ${400-140*s} ${400-140*s}, ${400+60*s} ${400-170*s}, ${400+150*s} ${400-70*s} S ${400+170*s} ${400+130*s}, ${400+20*s} ${400+150*s} S ${400-160*s} ${400+90*s}, ${400-150*s} ${400-10*s} Z" opacity="${(.9-k*.07).toFixed(2)}"/>`}).join('')}</svg></div>`;
const isSold=p=>p.id==='sriramakuteera'||p.id==='srishankarakuteera';
const pimg=(p,w)=>SZ(p.img,w);
const pcard=(p,i,long)=>`<a class="cd rv" style="--i:${i%3}" href="#${p.id}"><div class="ph"><img src="${pimg(p,1100)}" alt="${p.n}" loading="lazy" decoding="async">${isSold(p)?'<span class="chip chip-tl">Sold Out</span>':''}${p.acre?`<span class="chip">${p.acre}</span>`:''}</div><div class="bd"><h3>${p.n}</h3><p class="sub">${p.t}</p><p>${p.loc}<br>${p.ap}</p>${long?`<p class="ex">${[].concat(p.ov)[0]}</p>`:''}<span class="km">Know More <span class="ar">→</span></span></div></a>`;
const opt='<option value=""></option>'+PA.map(p=>`<option>${p.n}</option>`).join('');
let fid=0;
const form=t=>{const k=++fid;return`<form class="fm" action="https://formspree.io/f/xnpvngbp" method="POST" novalidate><input type="hidden" name="_subject" value="New website enquiry - Charigan Group"><div class="hp" aria-hidden="true" style="display:none!important"><input type="text" name="_gotcha" tabindex="-1" autocomplete="off"></div><h3>${t}</h3><div class="r2"><label class="fld"><input name="first_name" placeholder=" " required autocomplete="given-name"><span>First name <i class="req">*</i></span></label><label class="fld"><input name="last_name" placeholder=" " autocomplete="family-name"><span>Last name</span></label></div><div class="r2"><label class="fld"><input name="phone" type="tel" placeholder=" " required autocomplete="tel"><span>Phone <i class="req">*</i></span></label><label class="fld"><input name="email" type="email" placeholder=" " autocomplete="email"><span>Email</span></label></div><label class="fld sel"><select name="project" aria-label="Preferred project">${opt.replace('<option value=""></option>','<option value="">Select a project</option>')}</select><span>Preferred project</span></label><label class="fld"><textarea name="message" rows="3" placeholder=" "></textarea><span>Message</span></label><button class="btn" type="submit">Submit <span class="ar">→</span></button><p class="note">Your enquiry goes straight to our sales team, who will call you back shortly. We use your details only to respond to your enquiry.</p></form>`};
const sh=(eb,t,sub,cls='')=>`<div class="sh ${cls} rv">${eb?`<span class="eyebrow">${eb}</span>`:''}<h2>${t}</h2>${sub?`<p>${sub}</p>`:''}</div>`;
const contactBlock=()=>`<div class="contact-list"><div><small>Talk to sales</small><a href="${TELH}">${TEL}</a></div><div><small>Email</small><a href="mailto:${MAIL}">${MAIL}</a></div><div><small>WhatsApp</small><a href="${WA}" target="_blank" rel="noopener">Chat with us</a></div></div>`;
const enquiry=(t,sub,ft='Learn More',eb='Enquire')=>`<section class="sec bg-ivory" id="enq"><div class="wrap"><div class="enq rv"><div class="enq-l">${TOPO}<span class="eyebrow" style="position:relative">${eb}</span><h2 style="position:relative">${t}</h2><p class="lead" style="position:relative">${sub}</p>${contactBlock()}</div><div class="enq-r">${form(ft)}</div></div></div></section>`;
const ban=(img,h,sub,crumb,cls='',btns='')=>`<section class="ban ${cls}"><div class="ban-img"><img src="${SZ(img,1920)}" alt="" decoding="async"></div><div class="wrap"><nav class="crumbs fade-up" aria-label="Breadcrumb"><a href="#home">Home</a>${crumb.map(c=>`<span>${c}</span>`).join('')}</nav><h1><span class="ln"><span>${h}</span></span></h1>${sub?`<p class="sub fade-up" style="--i:1">${sub}</p>`:''}${btns}</div></section>`;
const mvBlock=()=>`<div class="mv">${MVD.map((m,i)=>`<div class="rv" style="--i:${i}"><span class="n">${pad2(i+1)}</span><h3>${m[0]}</h3><p class="${m[2]?'cl':''}">${m[1]}</p>${m[2]?'<button class="rm" type="button">Read more</button>':''}</div>`).join('')}</div>`;
const philosophy=(eb=true)=>`<section class="sec stk-sec">${TOPO}<div class="wrap stk"><div class="stk-l"><div class="sh rv">${eb?'<span class="eyebrow">Best Realty solutions</span>':'<span class="eyebrow">Mission · Vision · Philosophy</span>'}<h2>Delivering Excellence Through Quality and Integrity</h2></div></div><div class="stk-r">${MVD.map((m,i)=>`<article class="stk-c" style="--k:${i}"><span class="n">${pad2(i+1)}</span><h3>${m[0]}</h3><p class="${m[2]?'cl':''}">${m[1]}</p>${m[2]?'<button class="rm" type="button">Read more</button>':''}</article>`).join('')}</div></div></section>`;
const vgCards=(a,b)=>Array.from({length:b-a},(_,n)=>{const i=a+n;return `<a class="vph rv" style="--i:${i%4}" href="${VGSRC(i)}" data-vg="${i}" role="button" aria-label="Play video ${i+1}"><video src="${VGSRC(i)}#t=0.6" preload="metadata" muted playsinline tabindex="-1" aria-hidden="true" onerror="this.remove()"></video><img class="wm" src="${IMG.logow}" alt="" loading="lazy" decoding="async"><img class="lg" src="${IMG.logow}" alt="Charigan Group" loading="lazy" decoding="async"><span class="play">${PLAY}</span><span class="vbar"><i></i></span><span class="vtime">${PLAY} 0:00</span></a>`}).join('');
const YTV=['pqppo1sVPsw','RNmG0_VKJN4','kWZ_Lex0MYI','bd9pFU7tlSg'];
const videoBlock=(eb,t,sub)=>`<div class="sh rv" style="margin:0 0 clamp(28px,3.5vw,48px)">${eb?`<span class="eyebrow">${eb}</span>`:''}<h2>${t}</h2>${sub?`<p>${sub}</p>`:''}</div><div class="vid-two">${YTV.map((id,i)=>`<div class="vid-item"><button class="vid yt rv" data-sc style="--i:${i}" type="button" data-yt="${id}" aria-label="Play Charigan Group video ${i+1}"><img src="https://i.ytimg.com/vi/${id}/hqdefault.jpg" alt="" loading="lazy" decoding="async"><span class="play">${PLAY}</span><span class="vlab">Video ${String(i+1).padStart(2,'0')}</span></button><a class="tl" href="https://youtu.be/${id}" target="_blank" rel="noopener">Watch on YouTube <span class="ar">→</span></a></div>`).join('')}</div>`;
const hsCtl=id=>`<div class="hs-foot wrap"><div class="hs-prog"><i id="${id}P"></i></div><div class="btns"><button class="circ" type="button" data-hs="${id}" data-d="-1" aria-label="Previous">${AL}</button><button class="circ" type="button" data-hs="${id}" data-d="1" aria-label="Next">${AR}</button></div></div>`;

/* ---------- navigation ---------- */
const ROUTES=['home','about','projects','gallery','contact','privacy-policy','404'];
const slug=n=>n.toLowerCase().replace(/&/g,'and').replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
const PATH=id=>id==='home'?'index.html':id==='404'?'404.html':ROUTES.includes(id)?id+'.html':slug(PA.find(p=>p.id===id).n)+'.html';
const fix=(h,cur)=>h.replace(/href="#([^"#\/]*)(?:\/([^"#]*))?"/g,(m,a,b)=>{if(!ROUTES.includes(a)&&!PA.some(p=>p.id===a))return m;if(a===cur&&b)return 'href="#'+b+'"';return 'href="'+PATH(a)+(b?'#'+b:'')+'"'});
const CHEV='<svg viewBox="0 0 10 6" fill="none" stroke="currentColor" stroke-width="1.3"><path d="M1 1l4 4 4-4"/></svg>';
const NAV=()=>`<a href="#home" data-r="home">Home</a><a href="#about" data-r="about">About Us</a><div class="dd" id="dd"><a href="#projects" data-r="proj" aria-haspopup="true" aria-expanded="false">Projects ${CHEV}</a><div class="mega"><div class="wrap"><div class="mega-intro"><div><span class="eyebrow">Our Projects</span><h4>The Kuteera collection</h4><p>Plotted developments across Chikkaballapura and the Tumakuru corridor.</p></div><a class="tl" href="#projects" data-r="projects">View all projects <span class="ar">→</span></a></div><div class="mega-grid">${PA.map(p=>`<a class="mega-card" href="#${p.id}" data-r="${p.id}"><div class="ph"><img src="${pimg(p,500)}" alt="" loading="lazy" decoding="async">${isSold(p)?'<span class="tag">Sold Out</span>':''}</div><b>${p.n}</b><small>${p.loc}</small></a>`).join('')}</div></div></div></div><a href="#gallery" data-r="gallery">Gallery</a><a href="#contact" data-r="contact">Contact</a>`;
$('#nv').innerHTML=NAV();
$('#mnav').innerHTML=`<a href="#home" data-r="home" style="--d:0">Home</a><a href="#about" data-r="about" style="--d:1">About Us</a><details style="--d:2"><summary>Projects <span>+</span></summary><div><a href="#projects" data-r="projects">All Projects <small>Seven developments</small></a>${PA.map(p=>`<a href="#${p.id}" data-r="${p.id}">${p.n}<small>${p.loc}</small></a>`).join('')}</div></details><a href="#gallery" data-r="gallery" style="--d:3">Gallery</a><a href="#contact" data-r="contact" style="--d:4">Contact</a><div class="mnav-foot" style="--d:6"><a href="${TELH}">${TEL}</a><a href="mailto:${MAIL}">${MAIL}</a><div class="btns"><a class="btn" href="#contact">Enquire Now</a><a class="btn light" href="${WA}" target="_blank" rel="noopener">WhatsApp</a></div></div>`;
$('#ft').innerHTML=`${TOPO}<div class="wrap" style="position:relative"><div class="ft-top"><h2>You dream, <em>we build them.</em></h2><a class="btn" href="#contact">Book a free site visit <span class="ar">→</span></a></div>
<div class="ft-grid"><div><a href="#home" aria-label="Charigan Group home"><img class="ft-logo" src="${IMG.logo}" alt="Charigan Group"></a><address>#1238, 1st Floor, 7th Main, B Cross,<br>B Sector, Yelahanka New Town, Bengaluru – 560064</address></div>
<div><h4>Explore</h4><ul>${['home:Home','about:About Us','projects:All Projects','gallery:Gallery','contact:Contact'].map(x=>{const[a,b]=x.split(':');return`<li><a href="#${a}">${b}</a></li>`}).join('')}</ul></div>
<div><h4>Projects</h4><ul>${PA.map(p=>`<li><a href="#${p.id}">${p.n}</a></li>`).join('')}</ul></div>
<div class="ft-big"><h4>Contact</h4><ul><li><a href="${TELH}">${TEL}</a></li><li><a href="mailto:${MAIL}">${MAIL}</a></li></ul><div class="soc">${SOC.map(s=>`<a href="${s[1]}" target="_blank" rel="noopener" aria-label="${s[0]}"><svg viewBox="0 0 24 24">${s[2]}</svg></a>`).join('')}</div></div></div>
<div class="ft-bot"><span>©2026 <a href="http://idontblabber.com/" target="_blank" rel="noopener">Powered and secured by I Don't Blabber</a></span><a href="#privacy-policy">Privacy Policy</a></div></div>`;
['nv','mnav','ft'].forEach(i=>{const e=document.getElementById(i);e.innerHTML=fix(e.innerHTML,ROUTE)});

/* ---------- pages ---------- */
const R={};
const HERO_SLIDES=[
 {img:IMG.plots,cap:'Charigan Group',t:'Plotted layout',href:'#projects'},
 {img:IMG.ranga,cap:'Chikkaballapura',t:'Sri Ranga Kuteera',href:'#srirangakuteera'},
 {img:IMG.krishna,cap:'Peresandra, Chikkaballapura',t:'Sri Krishna Kuteera',href:'#srikrishnakuteera'},
 {img:IMG.vishnu,cap:'Tumakuru–Nelamangala Highway corridor',t:'Sri Vishnu Kuteera',href:'#srivishnukuteera'}];
R.home=()=>`<section class="hero" id="hero" aria-label="Introduction"><div class="hero-slides">${HERO_SLIDES.map((s,i)=>`<div class="hero-slide${i?'':' on'}"><img src="${s.img}" alt="${i?s.t:'Charigan Group plotted layout'}" ${i?'loading="lazy"':'fetchpriority="high"'} decoding="async"></div>`).join('')}</div>
<div class="hero-in wrap"><div class="hero-copy"><span class="eyebrow fade-up">Charigan Group · Since 2008</span><h1><span class="ln" style="--i:0"><span>Prime Plots.</span></span><span class="ln" style="--i:1"><span>Smart Investments.</span></span><span class="ln" style="--i:2"><span class="it">Brighter Futures.</span></span></h1><p class="hero-sub fade-up" style="--i:1">Premium plotted developments across Chikkaballapura and the Tumkur–Nelamangala Highway.</p><div class="btns fade-up" style="--i:2"><a class="btn" href="#projects">Explore Projects <span class="ar">→</span></a><a class="btn light" href="#contact">Book a Site Visit</a></div></div>
<div class="hero-bar fade-up" style="--i:3"><div class="hero-meta"><span>Chikkaballapura</span><span>Tumkur–Nelamangala Highway</span><span><a href="${TELH}">Sales · ${TEL}</a></span></div><div class="hero-nav"><div class="hero-cap" id="heroCap"><small>${HERO_SLIDES[0].cap}</small><a href="${HERO_SLIDES[0].href}">${HERO_SLIDES[0].t}</a></div><div class="hero-count" id="heroCount"><b>01</b> / ${pad2(HERO_SLIDES.length)}</div><div class="hero-dots" id="heroDots">${HERO_SLIDES.map((s,i)=>`<button type="button" aria-label="Show slide ${i+1}: ${s.t}"><i></i></button>`).join('')}</div></div></div></div></section>
<section class="mq" aria-label="The Kuteera collection"><div class="mq-track">${[0,1].map(k=>`<div class="mq-set"${k?' aria-hidden="true"':''}>${PA.map((p,i)=>`<a href="#${p.id}"${k?' tabindex="-1"':''} class="${i%2?'o':''}">${p.n}</a><span class="mq-dot">✦</span>`).join('')}</div>`).join('')}</div></section>

<section class="sec" id="intro"><div class="wrap"><div class="intro-grid"><div class="intro-text"><span class="eyebrow rv">About Charigan Group</span><h2 class="rv">You dream, <em>we build them.</em></h2><p class="lead rv">${ABOUT1()}</p><p class="rv">${ABOUT2}</p><div class="rv" style="margin-top:8px"><a class="tl" href="#about">Know More <span class="ar">→</span></a></div></div>
<div class="intro-media"><div class="ph rvi"><img src="${IMG.reception}" alt="Charigan Group reception, Yelahanka New Town" loading="lazy" decoding="async"></div><div class="intro-badge rv"><b>2008</b><span>Established in Bengaluru. Office at Yelahanka New Town.</span></div></div></div>
<div class="stats rv"><div><b class="cnt" data-n="${yrs}" data-s="+">${yrs}+</b><span>Years in Business</span></div><div><b class="word">Multiple</b><span>Projects Completed</span></div><div><b class="cnt" data-n="1000" data-s="+">1,000+</b><span>Happy Clients</span></div><div><b class="word">Multiple</b><span>Awards Won</span></div></div></div></section>

<section class="hp" id="proj" aria-label="Our projects"><div class="hp-pin"><div class="hp-track" id="hpTrack"><div class="hp-intro">${sh('Our Projects','The Kuteera collection','Plotted developments across Chikkaballapura and the Tumakuru corridor.')}<a class="tl" href="#projects">View all projects <span class="ar">→</span></a><div class="hp-count"><span><b id="hpN">01</b> / ${pad2(PA.length)}</span><span class="hp-bar"><i id="hpBar"></i></span></div><p class="hp-hint">Scroll to explore <span>→</span></p></div>${PA.map((p,i)=>`<a class="hp-panel" href="#${p.id}"><div class="hp-img"><img src="${pimg(p,1500)}" alt="${p.n}" decoding="async"></div>${isSold(p)?'<span class="chip chip-tl">Sold Out</span>':''}${p.acre?`<span class="chip">${p.acre}</span>`:''}<div class="hp-card"><span class="hp-i">${pad2(i+1)}</span><h3>${p.n}</h3><p class="sub">${p.t}</p><p>${p.loc}<br>${p.ap}</p><span class="km">Know More <span class="ar">→</span></span></div></a>`).join('')}</div></div></section>

${philosophy()}

<section class="lau" id="phase2" aria-label="Sri Ranga Kuteera Phase 2">${TOPO}<div class="wrap"><div class="lau-grid"><div class="lau-l"><span class="eyebrow rv">Now Launching · Chikkaballapura</span><h2 class="rv">Sri Ranga Kuteera <em>Phase 2</em></h2><p class="lau-sub rv">A new chapter of trust, growth &amp; opportunity</p><div class="btns rv"><a class="btn solid-light" href="#srirangakuteeraphase2">Know More <span class="ar">→</span></a><a class="btn light" href="#srirangakuteeraphase2/enq">Book a Site Visit</a></div></div>
<div class="lau-r"><p class="lead rv">Following the grand success of Sri Ranga Kuteera Phase 1, Charigan Group is proud to announce the launch of Phase 2, continuing our commitment to premium residential plotted developments with quality infrastructure, transparent documentation and lasting investment value.</p><p class="rv">Spread across 9.18 acres, this thoughtfully planned development features 141 beautifully designed plots, an ideal opportunity to build your dream home or make a promising investment. Located in the growing region of Chikkaballapura, it carries forward the vision and standards of Phase 1, with peaceful surroundings, well-planned layouts and convenient connectivity.</p><p class="lau-sig rv">Continuing the Legacy of Trust. Creating New Landmarks for the Future.</p></div></div>
<div class="lau-stats"><div class="rv"><b>9.18 Acres</b><span>Total Project Extent</span></div><div class="rv" style="--i:1"><b>141 Plots</b><span>Thoughtfully Planned</span></div><div class="rv" style="--i:2"><b>CUDA</b><span>Approved</span></div><div class="rv" style="--i:3"><b>E-Khata</b><span>Transparent Documentation</span></div></div></div></section>

<section class="band"><div class="band-img" data-par=".18"><img src="${IMG.ranga}" alt="" loading="lazy" decoding="async"></div><div class="wrap"><blockquote class="rv fillq">${LINE}</blockquote><cite class="rv" style="--i:1">Charigan Group</cite></div></section>

<section class="sec tsec"><div class="wrap">${sh('Testimonials','Here’s What Our Clients Say')}</div><div class="tm rv"><div class="tm-track">${[0,1].map(k=>`<div class="tm-set"${k?' aria-hidden="true"':''}>${[...TESTS,...TESTS].map(t=>`<blockquote class="tm-c"><span class="q" aria-hidden="true">“</span><p>${t[0]}</p><cite><b>${t[1]}</b> · Client Review</cite></blockquote>`).join('')}</div>`).join('')}</div></div></section>

<section class="sec bg-ivory ogal" id="homeScrollGallery" style="overflow:hidden"><div class="wrap"><div class="sh-row" style="margin-bottom:clamp(36px,4vw,56px)">${sh('Office Gallery','A moving look at Charigan Group')}<a class="tl rv" href="#gallery">Open gallery <span class="ar">→</span></a></div></div>
<div class="hs"><div class="hs-track gal-scope" id="og">${OFFN.map(s=>`<figure class="hs-card"><div class="ph"><img src="${SZ(s,900)}" alt="Charigan Group office and projects" loading="lazy" decoding="async"></div></figure>`).join('')}</div>${hsCtl('og')}</div>
<div class="wrap" style="margin-top:clamp(80px,9vw,130px)">${videoBlock('Office Video Gallery','A closer look at Charigan Group.','')}</div>
<div class="wrap vgal"><div class="sh rv" style="margin:0"><span class="eyebrow">Video Gallery</span><h2>Watch our projects</h2></div><div class="vgal-grid">${vgCards(0,8)}</div><div class="vgal-more rv"><a class="btn" href="#gallery/videos">Explore more videos <span class="ar">→</span></a></div></div></section>

${enquiry('Find the right plot for your future','Book a free site visit and our team will call you back.')}`;

R.about=()=>ban(M('f8cafb_5e390909bc2c4ba9a9ed9b8392a4e58a~mv2.jpg'),'Building Legacies in Real Estate','Deeply committed to fostering sustainable growth, Charigan Group continuously empowers communities by driving positive change and creating long-lasting impacts across the real estate industry.',['About Us'])+
`<section class="sec"><div class="wrap"><div class="intro-grid"><div class="intro-text"><span class="eyebrow rv">Our story</span><h2 class="rv">A legacy built <em>since 2008.</em></h2><p class="lead rv">${ABOUT1()}</p><p class="rv">${ABOUT2}</p></div><div class="intro-media"><div class="ph rvi"><img src="${IMG.reception}" alt="Charigan Group reception, Yelahanka New Town" loading="lazy" decoding="async"></div><div class="intro-badge rv"><b>${yrs}+</b><span>Years in the real estate sector, serving local buyers and international investors.</span></div></div></div></div></section>
<section class="sec bg-ivory" id="chairman"><div class="wrap"><div class="chm">
<div class="chm-photo rvi"><img src="${CHAIRMAN_IMG}" alt="Mr. Sandeepa B. Reddy, Founder &amp; Chairman, Charigan Group" loading="lazy" decoding="async"><div class="chm-tag"><b>Mr. Sandeepa B. Reddy</b><span>Founder &amp; Chairman · Charigan Group</span></div></div>
<div class="chm-text"><span class="eyebrow rv">Meet our Chairman</span><h2 class="rv">Mr. Sandeepa <em>B. Reddy</em></h2><p class="chm-role rv">Founder &amp; Chairman | Charigan Group</p>
<p class="chm-kicker rv">A Visionary Entrepreneur. A Compassionate Philanthropist. A Leader Committed to Creating Lasting Value.</p>
<div class="rv"><p>Born and raised in Peresandra, Chikkaballapura, Mr. Sandeepa B. Reddy brings together his agricultural roots, entrepreneurial vision and passion for community development.</p><p>As the driving force behind Charigan Group, established in 2008, he believes in creating real estate opportunities built on trust, transparency and lasting investment value.</p><p>Beyond business, his commitment to social responsibility is reflected through the Bhagat Singh Charitable Trust, supporting education, healthcare and rural welfare.</p></div>
<div class="chm-vision rv"><span class="eyebrow">The vision behind Charigan Group</span><blockquote>To create more than properties—to build trust, secure futures and contribute to a better society.</blockquote><p>Guided by his belief that land represents opportunity and financial security, Mr. Reddy envisions Charigan Group as an organisation that delivers quality developments, clear documentation and meaningful investment opportunities while ensuring that business growth contributes positively to society.</p></div></div></div></div></section>
<section class="sec" id="chairman-message"><div class="wrap"><div class="chm-msg">
<div class="chm-msg-h rv"><span class="eyebrow">Message from the Chairman’s Desk</span><blockquote class="chm-pull">True success is not measured only by what we build for ourselves, but by the value we create for others.</blockquote></div>
<div class="chm-letter rv"><p>At Charigan Group, I have always believed that every dream deserves a strong foundation and every investment should create lasting value.</p><p>Having grown up in an agricultural family, I developed a deep respect for land and its significance in people's lives. I understand that for many families, investing in land is not simply a financial decision; it is a dream, a responsibility and an important step towards securing their future.</p><p>When I established Charigan Group in 2008, my vision was to create an organisation that customers could approach with confidence—one that would respect their hard-earned money, understand their aspirations and stand firmly by its commitments.</p><details class="chm-more"><summary><span class="o">Read the full message</span><span class="c">Show less</span> <span class="ar">+</span></summary><p>From the beginning, my focus has been on developing projects that offer clear documentation, quality development, genuine value for investment and the potential for long-term returns.</p><p>I strongly believe that the value of a customer's trust cannot be measured by the size of their investment. Whether someone is purchasing their first plot or making a larger investment, every customer deserves the same honesty, transparency, attention and respect.</p><p>For me, real estate development is not merely about creating layouts or selling properties. It is about building relationships, fulfilling aspirations and creating opportunities that can benefit families for generations.</p><p>As we continue to grow, we remain committed to identifying promising locations, improving the quality of our developments and striving to fulfil every promise we make.</p><p>Beyond business, I have always believed that success brings with it a responsibility to give back to society.</p><p>Through the Bhagat Singh Charitable Trust, I have been fortunate to contribute towards education, healthcare, rural welfare and community development. Supporting students, assisting families in need and extending care to underserved communities have been among the most meaningful experiences of my journey.</p><p>This commitment is also reflected in Charigan Group, where a portion of our business proceeds is dedicated to social initiatives. I believe that when our business grows, the positive impact we create in society should grow alongside it.</p><p>Looking towards the future, my vision is to establish Charigan Group as a trusted name in real estate development—an organisation recognised for its integrity, transparency, quality, customer relationships and social responsibility.</p><p>I want our legacy to be defined not simply by the number of projects we develop, but by the confidence we inspire, the dreams we help fulfil and the difference we make in people's lives.</p><p>I extend my heartfelt gratitude to our customers, employees, associates and well-wishers for their continued trust and support. Your confidence is both our greatest strength and our greatest responsibility.</p><p>Together, let us continue to build dreams, create opportunities and shape a brighter future.</p></details>
<div class="chm-sign"><span>With gratitude,</span><b>Sandeepa B. Reddy</b><small>Founder &amp; Chairman, Charigan Group</small><em>You Dream, We Build Them.</em></div></div></div></div></section>
<section class="sec bg-ivory"><div class="wrap"><div class="values"><div class="values-l">${sh('What we stand for','Our Core Values')}<div class="ph rvi"><img src="${SZ(OFF[0],1100)}" alt="Charigan Group office" loading="lazy" decoding="async"></div></div><div class="vlist">${VALUES.map((v,i)=>`<div class="rv"><span class="n">${pad2(i+1)}</span><div><h3>${v[0]}</h3><p>${v[1]}</p></div></div>`).join('')}</div></div></div></section>
${philosophy(false)}
<section class="sec"><div class="wrap">${sh('Land as an asset','Why to invest in Land')}<div class="wi rv"><div class="wt" role="tablist">${WI.map((w,i)=>`<button type="button" role="tab" class="${i?'':'on'}" data-w="${i}" aria-selected="${i?'false':'true'}"><span>${pad2(i+1)}</span>${w[0]}</button>`).join('')}</div><div class="wp" id="wp" role="tabpanel"><span class="big">01</span><h3>${WI[0][0]}</h3><p>${WI[0][1]}</p></div></div></div></section>
${enquiry('Talk to our team','Book a free site visit.')}`;

R.projects=()=>ban(M('f8cafb_b68cba7d7cf24148a5518aa8263d0522~mv2.jpg'),'Our Projects','Seven plotted developments across Chikkaballapura and the Tumakuru corridor. Select a project to open its page.',['Projects'],'',`<p class="sub fade-up" style="--i:2;margin-top:10px;font-size:13px;letter-spacing:.2em;text-transform:uppercase;color:var(--gold-soft)">Charigan Group · The Kuteera collection</p>`)+
`<section class="sec" id="list"><div class="wrap">${sh('All Projects','All Projects','Each layout has its own setting, approvals and amenities.').replace('<span class="eyebrow">All Projects</span>','<span class="eyebrow">The Kuteera collection</span>')}<div class="stg"><div class="stg-c">${PA.map((p,i)=>i%2?'':pcard(p,i,true).replace('style="--i:','style="order:'+i+';--i:')).join('')}</div><div class="stg-c stg-b" data-par="-.07">${PA.map((p,i)=>i%2?pcard(p,i,true).replace('style="--i:','style="order:'+i+';--i:'):'').join('')}</div></div></div></div></section>`+
enquiry('Not sure which project suits you?','Tell us what you are looking for and our team will suggest the right layout and arrange a free site visit.');

R.gallery=()=>{const G={Office:OFFN,...Object.fromEntries(PA.filter(p=>p.gal.length).map(p=>[p.n,p.gal]))};window._G=G;
 return ban(OFF[2],'Gallery','Office and project photographs.',['Gallery'],'short')+`<section class="sec"><div class="wrap"><div class="tabs rv" id="tabs" role="tablist">${Object.keys(G).map((k,i)=>`<button type="button" role="tab" class="${i?'':'on'}" aria-selected="${i?'false':'true'}">${k}</button>`).join('')}</div><div class="gal" id="gal"></div><div id="galVid" style="margin-top:clamp(28px,3vw,44px)"></div></div></section><section class="sec bg-ivory"><div class="wrap">${videoBlock('Office Video Gallery','Office Video Gallery','A closer look at Charigan Group.')}</div></section><section class="sec" id="videos"><div class="wrap vgal" style="margin-top:0"><div class="sh rv" style="margin:0"><span class="eyebrow">Video Gallery</span><h2>Watch our projects</h2></div><div class="vgal-grid">${vgCards(0,18)}</div></div></section>`};

const PP_SECT=['What information do we collect?','How Do We Use The Information We Collect?','How Do We Use Your Email Address?','How Long Do We Keep Your Information?','How Do We Protect Your Information?','Definitions and key terms','Contact Us'];
R['404']=()=>ban(OFF[2],'Page not found','The page you are looking for does not exist or has moved.',['404'],'short')+`<section class="sec"><div class="wrap"><p class="lead" style="margin-bottom:28px">Please use the menu above, or head back to the home page.</p><a class="btn" href="#home">Back to home <span class="ar">→</span></a> <a class="btn" href="#projects" style="margin-left:12px">View projects <span class="ar">→</span></a></div></section>`;
R['privacy-policy']=()=>ban(OFF[4],'Privacy Policy','How Charigan Group collects and uses your information.',['Privacy Policy'],'short')+`<section class="sec"><div class="wrap legal"><aside class="legal-toc"><small>On this page</small>${PP_SECT.map((s,i)=>`<a href="#privacy-policy/pp${i}">${s}</a>`).join('')}</aside><div class="pp">
<p class="intro">Charigan Group is committed to protecting your privacy. This Privacy Policy explains how your personal information is collected and used.</p>
<p>By accessing or using our services, you signify that you have read, understood, and agree to our collection, storage, use, and disclosure of your personal information as described in this policy and our terms of service.</p>
<h2 id="pp0">What information do we collect?</h2>
<p>We collect information from you when you fill out the form on our website.</p>
<ul><li>Name</li><li>Email</li><li>Phone Number</li></ul>
<h2 id="pp1">How Do We Use The Information We Collect?</h2>
<p>Any of the information we collect from you may be used in one of the following ways:</p>
<ul><li>To personalize your experience (your information helps us to better respond to your individual needs)</li><li>To improve our website (we continually strive to improve our website offerings based on the information and feedback we receive from you)</li><li>To improve customer service (your information helps us to more effectively respond to your customer service requests and support needs)</li><li>To send periodic emails</li></ul>
<h2 id="pp2">How Do We Use Your Email Address?</h2>
<p>By submitting your email address on this website, you agree to receive emails from us. You can cancel your participation in any of these email lists at any time by clicking on the opt-out link or other unsubscribe options that are included in the respective email. We only send emails to people who have authorized us to contact them, either directly, or through a third party. We do not send unsolicited commercial emails, because we hate spam as much as you do. By submitting your email address, you also agree to allow us to use your email address for customer audience targeting on sites like Facebook, where we display custom advertising to specific people who have opted-in to receive communications from us.</p>
<h2 id="pp3">How Long Do We Keep Your Information?</h2>
<p>We keep your information only so long as we need it to provide our services to you and fulfill the purposes described in this policy. This is also the case for anyone that we share your information with and who carries out services on our behalf. When we no longer need to use your information and there is no need for us to keep it to comply with our legal or regulatory obligations, we'll either remove it from our systems or depersonalize it so that we can't identify you.</p>
<h2 id="pp4">How Do We Protect Your Information?</h2>
<p>We implement a variety of security measures to maintain the safety of your personal information.</p>
<h2 id="pp5">Definitions and key terms</h2>
<p>To help explain things as clearly as possible in this Privacy Policy, every time any of these terms are referenced, are strictly defined as:</p>
<ul>
<li><b>Cookie:</b> A small amount of data generated by a website and saved by your web browser. It is used to identify your browser, provide analytics, and remember information about you such as your language preference or login information.</li>
<li><b>Company:</b> When this policy mentions “Company,” “we,” “us,” or “our,” it refers to Charigan Group, Varthur, Bangalore is responsible for your information under this Privacy Policy.</li>
<li><b>Country:</b> where Charigan Group or the owners/founders of Charigan Group are based, in this case, is India.</li>
<li><b>Customer:</b> refers to the company, organization or person that signs up to use the Charigan Group Service to manage the relationships with your consumers or service users.</li>
<li><b>Device:</b> Any internet-connected device such as a phone, tablet, computer, or any other device that can be used to visit Charigan Group and use the services.</li>
<li><b>IP address:</b> Every device connected to the Internet is assigned a number known as an Internet protocol (IP) address. These numbers are usually assigned in geographic blocks. An IP address can often be used to identify the location from which a device is connected to the Internet.</li>
<li><b>Personnel:</b> refers to those individuals who are employed by Charigan Group or are under contract to perform a service on behalf of one of the parties.</li>
<li><b>Personal Data:</b> any information that directly, indirectly, or in connection with other information — including a personal identification number — allows for the identification or identifiability of a natural person.</li>
<li><b>Service:</b> refers to the service provided by Charigan Group as described in the relative terms and on this platform.</li>
<li><b>Third-party service:</b> refers to advertisers, contest sponsors, promotional and marketing partners, and others who provide our content or whose products or services we think may interest you.</li>
<li><b>Website:</b> Charigan Group, which can be accessed via this URL: <a href="https://www.charigangroup.com/">https://www.charigangroup.com/</a></li>
<li><b>You:</b> a person or entity that is registered with Charigan Group to use the Services.</li>
</ul>
<h2 id="pp6">Contact Us</h2>
<p>Do get in touch if you have any questions via email: <a href="mailto:sales@charigangroup.com">sales@charigangroup.com</a></p>
</div></div></section>`;

R.contact=()=>ban(OFF[4],'Contact','We would love to hear from you.',['Contact'],'short')+`<section class="sec"><div class="wrap ct-grid"><div class="ct-info"><div class="sh rv" style="margin:0;border:0;padding:0"><span class="eyebrow">Get in touch</span><h2>Find the right plot for your future</h2><p>Book a free site visit. Tell us which project interests you and we will call you back.</p></div>
<div class="rv"><small>Address</small><address>${ADDR}</address><a class="tl" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent('Charigan Group, '+ADDR)}" target="_blank" rel="noopener" style="justify-self:start;margin-top:6px">Get directions <span class="ar">→</span></a></div>
<div class="rv"><small>Contact</small><span>Charigan Projects</span><a class="big" href="${TELH}">${TEL}</a><a class="big" href="mailto:${MAIL}">${MAIL}</a></div>
<div class="rv"><small>Socials</small><div class="soc" style="margin-top:4px">${SOC.map(s=>`<a href="${s[1]}" target="_blank" rel="noopener" aria-label="${s[0]}" style="border-color:var(--line)"><svg viewBox="0 0 24 24">${s[2]}</svg></a>`).join('')}</div><p style="font-size:14.5px;color:var(--muted)"><a href="https://www.facebook.com/profile.php?id=61566769056302" target="_blank" rel="noopener">Facebook</a> · <a href="https://www.instagram.com/charigan_projects" target="_blank" rel="noopener">Instagram</a> · <a href="https://youtu.be/pqppo1sVPsw" target="_blank" rel="noopener">YouTube</a> · <a href="${WA}" target="_blank" rel="noopener">WhatsApp</a></p></div></div>
<div class="ct-card rv">${form('Learn More')}</div></div></section>
<section class="sec tight bg-ivory"><div class="wrap"><div class="sh-row" style="margin-bottom:36px">${sh('Our Projects','Explore a project')}<a class="tl rv" href="#projects">View all projects <span class="ar">→</span></a></div><div class="qp">${PA.map((p,i)=>`<a class="mega-card rv" style="--i:${i}" href="#${p.id}"><div class="ph"><img src="${pimg(p,600)}" alt="" loading="lazy" decoding="async">${isSold(p)?'<span class="tag">Sold Out</span>':''}</div><b>${p.n}</b><small>${p.loc}</small></a>`).join('')}</div></div></section>`;

const BEYE='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" width="16" height="16" aria-hidden="true"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>',BDL='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" width="16" height="16" aria-hidden="true"><path d="M12 4v11M7 10l5 5 5-5M5 20h14"/></svg>';
const BRO=p=>{const b=p.bro,fn=b.pdf.split('/').pop(),pg=k=>b.base+pad2(k+1)+'.jpg';return `<section class="sec" id="bro"><div class="wrap bro" data-bro="${b.base}" data-bro-n="${b.n}" data-bro-pdf="${b.pdf}" data-bro-t="${p.n} Brochure"><button type="button" class="bro-cover rv" data-bro-open="0" aria-label="View the ${p.n} brochure"><span class="bro-book"><img src="${b.cover}" alt="${p.n} brochure cover" width="720" height="1018" loading="lazy" decoding="async"></span><span class="chip bro-chip">${BEYE} View brochure</span></button><div class="bro-tx"><div class="sh rv"><span class="eyebrow">Project Journal</span><h2>Project Brochure</h2><p>${b.desc}</p></div><ul class="bro-meta rv"><li><b>${b.n}</b><span>Pages</span></li><li><b>A4</b><span>Format</span></li><li><b>PDF</b><span>${b.size}</span></li></ul><div class="bro-pages rv" aria-hidden="true">${b.thumbs.map(k=>`<button type="button" tabindex="-1" data-bro-open="${k}"><img src="${pg(k)}" alt="" loading="lazy" decoding="async"></button>`).join('')}</div><div class="btns rv"><button type="button" class="btn" data-bro-open="0">${BEYE} View Brochure</button><a class="btn ghost" href="${b.pdf}" download="${fn}">${BDL} Download PDF</a></div></div></div></section>`};
/* ---------- project page ---------- */
function proj(p,i){const nx=PA[(i+1)%PA.length],pv=PA[(i+PA.length-1)%PA.length],sold=isSold(p);
 const hl=p.hl||[['Approvals',p.ap],['Dimensions',p.dim||'30*40, 30*50, 40*60 and others'],['Bank Loan','Loans Approved by Major Banks.'],...(p.hl4?[['Amenities','Loaded with modern and Major Amenities and Facilities']]:[])];
 const hasExt=p.acre&&p.acre!=='Call for details';
 const secs=[['ov','Overview'],['hl','Highlights'],...(p.am.length?[['am','Amenities']]:[]),...(p.near.length?[['loc','Location']]:[]),['legal','Legal & Status'],...(p.about?[['region',p.about[0].length<24?p.about[0]:'About']]:[]),...(p.gal.length?[['gal','Gallery']]:[]),...(p.noPlan?[]:[['plan','Master Plan']]),...(p.bro?[['bro','Brochure']]:[]),['enq','Enquire']];
 const book=sold?'<span class="btn" aria-disabled="true">Sold Out</span>':`<a class="btn" href="#${p.id}/enq" data-pr="${p.n}">Book a free Site Visit <span class="ar">→</span></a>`;
 return `<section class="p-hero"><div class="ban-img" data-par=".22"><img src="${pimg(p,1920)}" alt="${p.n}" fetchpriority="high" decoding="async"></div><a class="back-pill fade-up" href="#projects" data-back>${AL.replace('<svg','<svg width="14" height="14"')} All Projects</a>
<div class="wrap"><div class="p-hero-c"><nav class="crumbs fade-up" aria-label="Breadcrumb"><a href="#home">Home</a><span><a href="#projects">Projects</a></span><span>${p.n}</span></nav>${sold?'<span class="soldtag fade-up">Sold Out</span>':''}<span class="eyebrow fade-up" style="--i:1">${p.loc}</span><h1><span class="ln"><span>${p.n}</span></span></h1><p class="pt fade-up" style="--i:2">${p.t}</p><p class="ptag fade-up" style="--i:3">${p.tag}</p><div class="btns fade-up" style="--i:4">${book}<a class="btn light" href="${TELH}">Call ${TEL}</a></div></div></div>
<div class="p-facts fade-up" style="--i:5"><div class="wrap${p.acre?'':' c3'}">${p.acre?`<div><small>Extent of Land</small><b>${p.acre}</b></div>`:''}<div><small>Approvals</small><b>${p.ap}</b></div><div><small>Location</small><b>${p.loc}</b></div><div><small>${sold?'Status':'Bank Loan'}</small><b>${sold?'Sold Out':'Loans Approved by Major Banks.'}</b></div></div></div></section>
<div class="psub" id="psub"><div class="wrap"><b>${p.n}</b><nav aria-label="${p.n} sections">${secs.map(s=>`<a href="#${p.id}/${s[0]}" data-s="${s[0]}">${s[1]}</a>`).join('')}</nav>${sold?'':`<a class="btn" href="#${p.id}/enq" data-pr="${p.n}">Enquire</a>`}</div></div>

<section class="sec" id="ov"><div class="wrap ov"><div class="ov-tx"><span class="eyebrow rv">Overview</span><h2 class="rv">Over View</h2>${hasExt?`<div class="ext rv"><b>${p.acre}</b><span>Extent of Land : ${p.acre}</span></div>`:''}<div class="ov-copy rv">${(Array.isArray(p.ov)?p.ov:[p.ov]).map(t=>`<p>${t}</p>`).join('')}</div></div>
<aside class="ov-card rv"><h4>At a glance</h4><dl class="dl"><div><dt>Project</dt><dd>${p.n}</dd></div><div><dt>Location</dt><dd>${p.loc}</dd></div>${p.acre?`<div><dt>Extent</dt><dd>${p.acre}</dd></div>`:''}<div><dt>Approvals</dt><dd>${p.ap}</dd></div>${sold?'<div><dt>Status</dt><dd>Sold Out</dd></div>':''}</dl><div class="call"><h4>Talk to sales</h4><a href="${TELH}">${TEL}</a><a href="mailto:${MAIL}">${MAIL}</a></div><div class="btns">${sold?'<span class="btn" aria-disabled="true">Sold Out</span>':`<a class="btn" href="#${p.id}/enq" data-pr="${p.n}">Book a Site Visit</a>`}<a class="btn ghost" href="${WA}" target="_blank" rel="noopener">WhatsApp</a></div>${p.bro?`<a class="tl bro-link" href="${p.bro.pdf}" download="${p.bro.pdf.split('/').pop()}">Download brochure (PDF) <span class="ar">→</span></a>`:''}</aside></div></section>

<section class="sec bg-ivory" id="hl"><div class="wrap">${sh('Why '+p.n,'Project Highlights')}<div class="xp">${hl.map((h,k)=>`<div class="xp-i rv${k?'':' on'}" tabindex="0" style="--i:${k}"><img src="${SZ(HLI[k],1100)}" alt="" loading="lazy" decoding="async"><div class="xp-tx"><span class="num">${pad2(k+1)}</span><small>${h[0]}</small><p>${h[1]}</p></div></div>`).join('')}</div>${p.facts?`<div class="kv rv">${p.facts.map(f=>`<div><span>${f[0]}</span><b>${f[1]}</b></div>`).join('')}</div>`:''}</div></section>

${p.am.length?`<section class="sec" id="am"><div class="wrap">${sh('Lifestyle','Amenities')}<div class="am">${p.am.map((a,k)=>`<div class="rv" style="--i:${k%3}"><span class="ic">${AMI[a]?`<img src="${SZ(AMI[a],160)}" alt="" loading="lazy" decoding="async" width="30" height="30">`:''}</span><span>${a}</span></div>`).join('')}</div></div></section>`:''}

<section class="fs dark"><div class="fs-tx">${TOPO}<span class="eyebrow rv" style="position:relative">${p.loc}</span><h2 class="rv" style="position:relative">${p.n}</h2><p class="rv" style="position:relative">${p.line}</p><div class="btns rv" style="position:relative">${sold?'<span class="btn" aria-disabled="true">Sold Out</span>':`<a class="btn" href="#${p.id}/enq" data-pr="${p.n}">Book Now <span class="ar">→</span></a>`}</div></div><div class="fs-ph rv-x"><div class="ban-img" data-par=".12" style="inset:-10% 0"><img src="${SZ(p.detailImg||p.img,1400)}" alt="${p.n}" loading="lazy" decoding="async"></div></div></section>

${p.near.length?`<section class="sec loc" id="loc" style="overflow:hidden"><div class="wrap"><div class="sh-row" style="margin-bottom:clamp(36px,4vw,56px)">${sh('Location & connectivity','Location Highlights',p.loc)}</div></div><div class="hs"><div class="hs-track" id="lc">${p.near.map((n,k)=>`<figure class="hs-card"><div class="ph${LOC[n]?'':' noimg'}">${LOC[n]?`<img src="${SZ(LOC[n],700)}" alt="${n}" loading="lazy" decoding="async">`:''}<span class="num">${pad2(k+1)}</span><figcaption>${n}</figcaption></div></figure>`).join('')}</div>${hsCtl('lc')}</div></section>`:''}

<section class="sec" id="legal"><div class="wrap tl2"><div class="tl2-l">${sh('Peace of mind','Legal and Development Status')}</div><div class="tl2-r" id="tl2"><i class="tl2-line"><b id="tl2Fill"></b></i>${[p.ls,p.l1,p.l2].map((t,k)=>`<div class="tl2-s rv" style="--i:${k}"><span class="ic"><img src="${SZ(LGIC[k],200)}" alt="" loading="lazy" decoding="async" width="34" height="34"></span><small>${['Approval status','Documentation','Development'][k]}</small><p>${t}</p></div>`).join('')}</div></div></section>

${p.about?`<section class="sec" id="region"><div class="wrap reg"><div>${sh(p.id==='srishivakuteera'?'Sri Shiva Kuteera':'The region',p.about[0])}</div><div class="reg-tx rv">${p.about.slice(1).map(t=>`<p>${t}</p>`).join('')}</div></div></section>`:''}

${p.gal.length?`<section class="sec ${p.about?'bg-ivory':''}" id="gal"><div class="wrap"><div class="sh-row" style="margin-bottom:clamp(36px,4vw,56px)">${sh('Photographs','Gallery')}<span class="muted rv" style="font-size:14px">${p.gal.length} photographs${p.vid?` · ${p.vid.length} videos`:''} · click the photo to view full size</span></div>
<div class="pg rv"><div class="pg-stage"><button type="button" class="pg-main" id="pgMainBtn" aria-label="View photo full size"><img id="pgMain" src="${SZ(p.gal[0],1600)}" alt="${p.n} photo 1" decoding="async"></button>
<button class="circ pg-nav pg-prev" type="button" data-pg="-1" aria-label="Previous photo">${AL}</button><button class="circ pg-nav pg-next" type="button" data-pg="1" aria-label="Next photo">${AR}</button>
<span class="chip pg-cnt" id="pgCnt">01 / ${pad2(p.gal.length)}</span><span class="chip chip-tl pg-zoom" aria-hidden="true">⤢ Full size</span></div>
<div class="pg-thumbs" id="pgThumbs">${p.gal.map((s,k)=>`<button type="button" class="pg-t${k?'':' on'}" data-k="${k}" aria-label="Show photo ${k+1}"><img src="${SZ(s,320)}" alt="${p.n}" loading="lazy" decoding="async"></button>`).join('')}</div></div>${p.vid?`<div style="margin-top:clamp(28px,3vw,44px)">${VIDS(p.vid)}</div>`:''}</div></section>`:''}

${!p.noPlan?`<section class="sec ${p.about&&p.gal.length?'':'bg-ivory'}" id="plan"><div class="wrap plan-wrap"><div>${sh('Layout','Master Plan',p.n+' master plan. Click the plan to view it full screen.')}</div><div class="plan rv" id="frame"><img src="${SZ(p.plan||PLAN,1800)}" alt="${p.n} master plan" loading="lazy" decoding="async"></div></div></section>`:''}

${p.bro?BRO(p):''}

${enquiry('Learn More','Speak to our team about '+p.n+'.','Book a free Site Visit',p.n)}
<section class="sec tight"><div class="wrap pn"><a href="#${pv.id}"><small>Previous project</small><b>${pv.n}</b></a><a class="mid" href="#projects" data-back><small>Back to</small><b>All Projects</b></a><a href="#${nx.id}"><small>Next project</small><b>${nx.n}</b></a></div></section>`}
PA.forEach((p,i)=>R[p.id]=()=>proj(p,i));

/* ---------- router (one page in the DOM at a time; hash kept in sync; back/forward restore scroll) ---------- */
const PROG=document.body.appendChild(Object.assign(document.createElement('div'),{id:'prog'}));
const cur=$('#cur'),app=$('#app'),hd=$('#hd'),RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
let first=true,current=null,byClick=false,busy=false,again=false;
const parse=()=>({r:ROUTE,sec:decodeURIComponent(location.hash.slice(1))||null});
const jump=y=>{const d=document.documentElement,o=d.style.scrollBehavior;d.style.scrollBehavior='auto';window.scrollTo(0,y);d.style.scrollBehavior=o};
const offs=()=>hd.offsetHeight+($('#psub')?$('#psub').offsetHeight:0)+8;
const yOf=el=>el.getBoundingClientRect().top+scrollY-offs();
const glide=y=>window.scrollTo({top:Math.max(0,y),behavior:RM?'auto':'smooth'});
const TITLES={'404':'Page not found',home:'',projects:'Our Projects','privacy-policy':'Privacy Policy',about:'About Us',gallery:'Gallery',contact:'Contact'};
function draw(r){const _h=fix(R[r](),r);if(app.dataset.pre)app.removeAttribute('data-pre');else app.innerHTML=_h;
 const pr=PA.find(p=>p.id===r);
 const isP=r==='projects'||!!pr;
 $$('#nv a[data-r],#mnav a[data-r]').forEach(a=>{const d=a.dataset.r,on=d===r||(d==='proj'&&isP);a.classList.toggle('act',on);on?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current')});
 $$('.mega-card').forEach(a=>a.classList.toggle('act',a.dataset.r===r));
 closeMenus();current=r;setup(r)}
function place(t,y){if(y!=null)jump(y);else if(t.sec&&document.getElementById(t.sec))jump(yOf(document.getElementById(t.sec)));else jump(0)}
const reveal=()=>{$$('.hero,.ban,.p-hero').forEach(e=>e.classList.add('go'))};
function go(){
 const t=parse(),fromTr=document.documentElement.classList.contains('tr');
 draw(t.r);if(t.sec)place(t,null);
 if(fromTr&&!RM){cur.style.transition='none';cur.style.transform='none';cur.classList.add('in');document.documentElement.classList.remove('tr');void cur.offsetHeight;
  requestAnimationFrame(()=>{cur.style.transition='transform .65s var(--ease-io)';cur.style.transform='translateY(-101%)';cur.classList.remove('in');setTimeout(reveal,260);setTimeout(()=>{cur.style.transition='';cur.style.transform=''},700)})}
 else{document.documentElement.classList.remove('tr');requestAnimationFrame(()=>setTimeout(reveal,60))}
 try{sessionStorage.removeItem('tr')}catch(_){}
}
function navigate(url){if(busy)return;busy=true;try{sessionStorage.setItem('tr','1')}catch(_){}
 cur.style.transition='none';cur.style.transform='translateY(101%)';void cur.offsetHeight;
 cur.style.transition='transform .55s var(--ease-io)';cur.style.transform='none';cur.classList.add('in');
 setTimeout(()=>{location.href=url},570)}
addEventListener('pageshow',e=>{if(e.persisted){busy=false;cur.style.transition='none';cur.style.transform='';cur.classList.remove('in');document.documentElement.classList.remove('tr')}});
addEventListener('hashchange',()=>{const id=decodeURIComponent(location.hash.slice(1)),el=id&&document.getElementById(id);glide(el?yOf(el):0);closeMenus()});
document.addEventListener('click',e=>{
 const a=e.target.closest('a[href]');if(!a||e.defaultPrevented||e.button||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||a.target==='_blank'||a.hasAttribute('download'))return;
 const h=a.getAttribute('href');
 if(h==='#'){e.preventDefault();return}
 if(h[0]==='#'){const id=decodeURIComponent(h.slice(1)),el=document.getElementById(id);if(el){e.preventDefault();glide(yOf(el));history.pushState(null,'',h);closeMenus()}return}
 if(/^(mailto:|tel:|sms:|javascript:)/i.test(h))return;
 const u=new URL(a.href);if(u.protocol!==location.protocol||u.host!==location.host)return;
 const nz=p=>p.replace(/\/index(\.html)?$/,'/').replace(/\.html$/,'');
 if(nz(u.pathname)===nz(location.pathname)){if(!u.hash){e.preventDefault();glide(0);closeMenus()}return}
 if(RM)return;
 e.preventDefault();navigate(u.href)
},true);

/* ---------- header behaviour ---------- */
let lastY=0;
function headerState(){const y=scrollY,top=$('.hero,.ban,.p-hero'),over=top&&y<(top.offsetHeight-hd.offsetHeight-10)&&!$('#dd.open')&&!document.body.classList.contains('mnav-open');
 hd.classList.toggle('over',!!over);hd.classList.remove('hide');hd.classList.toggle('scrolled',!over&&y>8);lastY=y}
const dd=$('#dd');let ddT;
function openDD(v){clearTimeout(ddT);dd.classList.toggle('open',v);dd.firstElementChild.setAttribute('aria-expanded',v);headerState()}
dd.addEventListener('mouseenter',()=>{if(matchMedia('(hover:hover)').matches)openDD(true)});
dd.addEventListener('mouseleave',()=>{ddT=setTimeout(()=>openDD(false),180)});
dd.addEventListener('focusin',()=>openDD(true));dd.addEventListener('focusout',e=>{if(!dd.contains(e.relatedTarget))openDD(false)});
dd.firstElementChild.addEventListener('click',e=>{if(!matchMedia('(hover:hover)').matches&&!dd.classList.contains('open')){e.preventDefault();e.stopPropagation();openDD(true)}},true);
const burger=$('#burger');
function closeMenus(){document.body.classList.remove('mnav-open');requestAnimationFrame(headerState);burger.setAttribute('aria-expanded','false');burger.setAttribute('aria-label','Open menu');if(dd.classList.contains('open'))openDD(false)}
burger.addEventListener('click',()=>{const o=!document.body.classList.contains('mnav-open');document.body.classList.toggle('mnav-open',o);burger.setAttribute('aria-expanded',o);burger.setAttribute('aria-label',o?'Close menu':'Open menu');headerState()});
addEventListener('keydown',e=>{if(e.key==='Escape'&&!lb.classList.contains('on'))closeMenus()});

/* ---------- effects ---------- */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');if(e.target.classList.contains('cnt'))count(e.target);io.unobserve(e.target)}}),{threshold:.12,rootMargin:'0px 0px -6% 0px'});
function count(el){if(RM)return;const n=+el.dataset.n,t0=performance.now();(function f(t){const k=Math.min(1,(t-t0)/1600),v=Math.round(n*(1-Math.pow(1-k,3)));el.textContent=v.toLocaleString('en-IN')+el.dataset.s;if(k<1)requestAnimationFrame(f)})(t0)}
let PAR=[],X={},heroT=null,subIO=null,tstI=0,tstT=null;
const cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));
function setup(r){
 $$('.rv,.rvi,.cnt,.rv-x').forEach(e=>io.observe(e));
 PAR=$$('[data-par]').map(el=>({el,k:+el.dataset.par}));
 X={banImg:$('.ban .ban-img'),plan:$('#frame img')};
 clearInterval(heroT);clearInterval(tstT);if(subIO){subIO.disconnect();subIO=null}
 if(r==='home')homeSetup();
 splitHeads();fillSetup();hpSetup();pgSetup();
 $$('.xp').forEach(xp=>{const its=[...xp.children];const on=i=>its.forEach((x,j)=>x.classList.toggle('on',j===i));its.forEach((it,i)=>{it.addEventListener('mouseenter',()=>on(i));it.addEventListener('focus',()=>on(i));it.addEventListener('click',()=>on(i))})});
 $$('.hs-track').forEach(hsSetup);
 if(r==='gallery'){const BAD=new Set();const gal=k=>{const g=$('#gal');_G[k]=_G[k].filter(x=>!BAD.has(x));g.dataset.k=k;g.classList.toggle('n1',_G[k].length===1);g.innerHTML=_G[k].map((s,j)=>`<figure class="rv ${gcls(j,_G[k].length)}" style="--gi:${j%4}"><img src="${SZ(s,1200)}" alt="${k}" loading="lazy" decoding="async"></figure>`).join('');g.querySelectorAll('.rv').forEach(e=>io.observe(e));g.querySelectorAll('img').forEach((im,j)=>{const s0=_G[k][j];im.onerror=()=>{BAD.add(s0);if(g.dataset.k===k){clearTimeout(g._rt);g._rt=setTimeout(()=>gal(k),60)}}});const pv=PA.find(p=>p.n===k&&p.vid),gv=$('#galVid');gv.innerHTML=pv?VIDS(pv.vid):'';gv.querySelectorAll('.rv').forEach(e=>io.observe(e))};gal('Office');
  $('#tabs').onclick=e=>{const b=e.target.closest('button');if(!b)return;$$('#tabs button').forEach(x=>{x.classList.remove('on');x.setAttribute('aria-selected','false')});b.classList.add('on');b.setAttribute('aria-selected','true');gal(b.textContent)}}
 if($('#psub')){const links=$$('#psub nav a'),map={};links.forEach(a=>map[a.dataset.s]=a);
  subIO=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){links.forEach(a=>a.classList.remove('on'));const a=map[e.target.id];if(a){a.classList.add('on');const n=a.parentElement;n.scrollTo({left:a.offsetLeft-n.clientWidth/2+a.offsetWidth/2,behavior:'smooth'})}}}),{rootMargin:'-45% 0px -50% 0px'});
  Object.keys(map).forEach(id=>{const s=document.getElementById(id);if(s)subIO.observe(s)})}
 $$('.fld.sel select').forEach(s=>{});
 tick()}
function homeSetup(){
 const slides=$$('.hero-slide'),dots=$$('#heroDots button'),cap=$('#heroCap'),cnt=$('#heroCount');let k=0;const DUR=6500;
 const show=n=>{if(n%slides.length===k)return;slides.forEach(x=>x.classList.remove('prev'));slides[k].classList.add('prev');slides[k].classList.remove('on');k=(n+slides.length)%slides.length;slides[k].classList.add('on');const im=slides[k].querySelector('img');im.loading='eager';
  dots.forEach((d,i)=>{d.classList.remove('on','done');if(i<k)d.classList.add('done')});void dots[k].offsetWidth;dots[k].classList.add('on');
  const s=HERO_SLIDES[k];cap.innerHTML=`<small>${s.cap}</small><a href="${s.href}">${s.t}</a>`;cnt.innerHTML=`<b>${pad2(k+1)}</b> / ${pad2(slides.length)}`};
 const run=()=>{clearInterval(heroT);if(!RM)heroT=setInterval(()=>show(k+1),DUR)};
 dots.forEach((d,i)=>d.onclick=()=>{show(i);run()});
 slides.slice(1).forEach(s=>{const im=s.querySelector('img');setTimeout(()=>im.loading='eager',1200)});
 dots[0].classList.add('on');run();
 /* collection hover */
 const items=$$('#colList .col-item'),figs=$$('#colStage figure');
 const act=i=>{items.forEach((x,j)=>x.classList.toggle('on',j===i));figs.forEach((f,j)=>f.classList.toggle('on',j===i))};
 items.forEach((it,i)=>{it.addEventListener('mouseenter',()=>act(i));it.addEventListener('focus',()=>act(i))});
 /* testimonials */
 tstI=0;const qs=$$('.tst-q');if(!qs.length)return;const tshow=n=>{qs[tstI].classList.remove('on');tstI=(n+qs.length)%qs.length;qs[tstI].classList.add('on');$('#tCnt').textContent=`${pad2(tstI+1)} / ${pad2(qs.length)}`};
 $$('[data-t]').forEach(b=>b.onclick=()=>{tshow(tstI+ +b.dataset.t);clearInterval(tstT)});
 if(!RM)tstT=setInterval(()=>tshow(tstI+1),9000)}
/* headings rise word by word */
/* project gallery: one large photo + thumbnail strip */
let PG=null;
function pgSetup(){const main=$('#pgMain');if(!main){PG=null;return}$$('#pgThumbs .pg-t img').forEach(im=>{const kill=()=>{const b=im.closest('.pg-t');if(!b||!b.parentNode)return;b.remove();const L=$$('#pgThumbs .pg-t');L.forEach((x,i)=>{x.dataset.k=i;x.setAttribute('aria-label','Show photo '+(i+1))});if(PG){PG.th=L;if(PG.k>=L.length)PG.k=0;const c=$('#pgCnt');if(c)c.textContent=pad2(PG.k+1)+' / '+pad2(L.length)}const n=$('.muted',$('#gal'));if(n)n.textContent=n.textContent.replace(/^\d+ photographs/,L.length+' photographs')};if(im.complete&&!im.naturalWidth&&im.src)kill();else im.addEventListener('error',kill)});const th=$$('#pgThumbs .pg-t');PG={k:0,main,th};
 th.forEach(b=>b.addEventListener('click',()=>pgShow(+b.dataset.k)))}
function pgShow(n){if(!PG)return;const L=PG.th.length;n=(n+L)%L;if(n===PG.k)return;PG.k=n;const im=PG.th[n].querySelector('img'),src=SZ(im.currentSrc||im.src,1600);
 PG.main.classList.add('sw');const nx=new Image();nx.onload=nx.onerror=()=>{PG.main.src=src;PG.main.alt=im.alt+' photo '+(n+1);requestAnimationFrame(()=>PG.main.classList.remove('sw'))};nx.src=src;
 PG.th.forEach((b,j)=>b.classList.toggle('on',j===n));$('#pgCnt').textContent=`${pad2(n+1)} / ${pad2(L)}`;
 const t=PG.th[n],strip=t.parentElement;strip.scrollTo({left:t.offsetLeft-strip.clientWidth/2+t.offsetWidth/2,behavior:'smooth'})}
function splitHeads(){$$('.sh h2,.intro-text h2').forEach(h=>{if(h.dataset.sp)return;h.dataset.sp=1;h.classList.add('wsplit');let k=0;
 const walk=n=>{[...n.childNodes].forEach(c=>{if(c.nodeType===3){const f=document.createDocumentFragment();c.textContent.split(/(\s+)/).forEach(t=>{if(!t)return;if(/^\s+$/.test(t)){f.appendChild(document.createTextNode(t));return}const w=document.createElement('span');w.className='w';const i=document.createElement('i');i.style.setProperty('--k',k++);i.textContent=t;w.appendChild(i);f.appendChild(w)});c.replaceWith(f)}else if(c.nodeType===1)walk(c)})};walk(h)})}
/* quote words light up with scroll */
let FILLS=[];
function fillSetup(){FILLS=$$('.fillq').map(q=>{if(!q.dataset.sp){q.dataset.sp=1;q.innerHTML=q.textContent.trim().split(/\s+/).map(w=>`<span class="fw">${w}</span>`).join(' ')}return{q,w:[...q.querySelectorAll('.fw')],n:-1}})}
/* pinned horizontal projects (desktop) */
function hpSetup(){const sec=$('#proj.hp');X.hp=sec?{sec,tr:$('#hpTrack'),panels:$$('.hp-panel')}:null;hpSize()}
function hpSize(){const h=X.hp;if(!h)return;h.on=innerWidth>980&&!RM;if(!h.on){h.sec.style.height='';h.tr.style.transform='';h.panels.forEach(p=>p.querySelector('img').style.translate='');return}
 h.dist=Math.max(0,h.tr.scrollWidth-innerWidth);h.sec.style.height=(innerHeight+h.dist)+'px'}
function hsSetup(tr){const prog=document.getElementById(tr.id+'P');
 const upd=()=>{if(!prog)return;const max=tr.scrollWidth-tr.clientWidth,w=cl(tr.clientWidth/tr.scrollWidth,.08,1);prog.style.width=(w*100)+'%';prog.style.transform=`translateX(${(max>0?tr.scrollLeft/max:0)*(1/w-1)*100}%)`;
  $$(`[data-hs="${tr.id}"]`).forEach(b=>b.disabled=+b.dataset.d<0?tr.scrollLeft<4:tr.scrollLeft>max-4)};
 const inner=()=>{if(RM)return;const c=tr.getBoundingClientRect(),mid=c.left+c.width/2;tr.querySelectorAll('.hs-card img').forEach(im=>{const r=im.parentElement.getBoundingClientRect();im.style.translate=((r.left+r.width/2-mid)*-.07).toFixed(1)+'px 0'})};
 tr.addEventListener('scroll',()=>{upd();inner()},{passive:true});addEventListener('resize',upd);requestAnimationFrame(()=>{upd();inner()});
 let sx=0,sl=0,down=false,moved=false;
 tr.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse')return;down=true;moved=false;sx=e.clientX;sl=tr.scrollLeft});
 addEventListener('pointermove',e=>{if(!down)return;const dx=e.clientX-sx;if(Math.abs(dx)>5){moved=true;tr.classList.add('drag')}tr.scrollLeft=sl-dx});
 addEventListener('pointerup',()=>{if(!down)return;down=false;setTimeout(()=>tr.classList.remove('drag'),0)});
 tr.addEventListener('click',e=>{if(moved){e.preventDefault();e.stopPropagation();moved=false}},true)}
function tick(){const vh=innerHeight,y=scrollY;headerState();
 const de=document.documentElement;PROG.style.transform=`scaleX(${cl(y/Math.max(1,de.scrollHeight-vh)).toFixed(4)})`;
 if(!RM){const H=$('#hero');if(H){const q=cl(y/H.offsetHeight),sl=H.querySelector('.hero-slides'),hi=H.querySelector('.hero-in');sl.style.clipPath=`inset(${(q*8).toFixed(2)}% ${(q*5).toFixed(2)}% 0 ${(q*5).toFixed(2)}% round ${(q*40).toFixed(1)}px)`;hi.style.opacity=(1-q*1.25).toFixed(3);hi.style.transform=q>0?`translate3d(0,${(-q*90).toFixed(1)}px,0)`:''}
  const h=X.hp;if(h&&h.on){const r=h.sec.getBoundingClientRect(),q=cl(-r.top/Math.max(1,h.dist));h.tr.style.transform=`translate3d(${(-q*h.dist).toFixed(1)}px,0,0)`;const n=Math.min(PA.length,Math.floor(q*PA.length*.999)+1),hn=$('#hpN');if(hn)hn.textContent=pad2(n);const hb=$('#hpBar');if(hb)hb.style.transform=`scaleX(${Math.max(q,.03).toFixed(3)})`;
   const vw=innerWidth;h.panels.forEach(p=>{const pr=p.getBoundingClientRect();if(pr.right<0||pr.left>vw)return;p.querySelector('img').style.translate=((pr.left+pr.width/2-vw/2)*-.12).toFixed(1)+'px 0'})}
  $$('[data-sc]').forEach(v=>{const r=v.getBoundingClientRect();if(r.bottom<0||r.top>vh)return;const q=cl(1-(r.top-vh*.12)/(vh*.8));v.style.transform=`scale(${(.86+.14*q).toFixed(4)})`});
  const tl=$('#tl2');if(tl){const r=tl.getBoundingClientRect(),q=cl((vh*.62-r.top)/r.height);$('#tl2Fill').style.transform=`scaleY(${q.toFixed(4)})`;tl.querySelectorAll('.tl2-s').forEach(st=>st.classList.toggle('lit',st.getBoundingClientRect().top<vh*.62))}}
 for(const f of FILLS){const r=f.q.getBoundingClientRect();if(r.bottom<-50||r.top>vh+50)continue;const k=RM?1:cl((vh*.85-r.top)/(r.height+vh*.3)),n=Math.ceil(k*f.w.length*1.05);if(n!==f.n){f.w.forEach((w,i)=>w.classList.toggle('on',i<n));f.n=n}}
 if(!RM){for(const o of PAR){const r=o.el.parentElement.getBoundingClientRect();if(r.bottom<0||r.top>vh)continue;const c=(r.top+r.height/2-vh/2);o.el.style.transform=`translate3d(0,${(-c*o.k).toFixed(1)}px,0)`}
  if(X.banImg&&y<vh*1.2)X.banImg.style.transform=`translate3d(0,${(y*.25).toFixed(1)}px,0)`;
  if(X.plan){const r=X.plan.getBoundingClientRect();if(r.bottom>0&&r.top<vh){const q=cl(1-(r.top+r.height/2-vh*.4)/(vh*.7));X.plan.style.transform=`rotateX(${(14-14*q).toFixed(2)}deg)`}}}}
let ticking=false;addEventListener('scroll',()=>{if(ticking)return;ticking=true;requestAnimationFrame(()=>{ticking=false;tick()})},{passive:true});
let rz;addEventListener('resize',()=>{clearTimeout(rz);rz=setTimeout(()=>{hpSize();tick()},100)});

/* ---------- interactions ---------- */
const lb=$('#lb'),lbi=$('#lbi');let lbImages=[],lbIndex=0;
function showLb(i){if(!lbImages.length)return;lbIndex=(i+lbImages.length)%lbImages.length;const im=lbImages[lbIndex];lbi.removeAttribute('src');lbi.src=ORIG(im.currentSrc||im.src);lbi.alt=im.alt||'Gallery image';$('#lbCnt').textContent=`${pad2(lbIndex+1)} / ${pad2(lbImages.length)}`;$('#lbPrev').style.display=$('#lbNext').style.display=lbImages.length>1?'':'none'}
function closeLb(){lb.classList.remove('on');lbi.removeAttribute('src');lbImages=[]}
$('#lbClose').onclick=closeLb;$('#lbPrev').onclick=e=>{e.stopPropagation();showLb(lbIndex-1)};$('#lbNext').onclick=e=>{e.stopPropagation();showLb(lbIndex+1)};
document.addEventListener('click',e=>{const t=e.target;
 const pgb=t.closest('[data-pg]');if(pgb){pgShow(PG.k+ +pgb.dataset.pg);return}
 if(t.closest('#pgMainBtn')&&PG){lbImages=PG.th.map(b=>b.querySelector('img'));showLb(PG.k);lb.classList.add('on');return}
 if(t.tagName==='IMG'&&t.closest('.gal,.plan,.gal-scope')&&!t.classList.contains('broken')){const scope=t.closest('.gal,.plan,.gal-scope');lbImages=[...scope.querySelectorAll('img')].filter(im=>im.src&&!im.classList.contains('broken'));lbIndex=lbImages.indexOf(t);showLb(lbIndex);lb.classList.add('on');return}
 if(t===lb){closeLb();return}
 const a=t.closest('a[data-pr]');if(a){try{sessionStorage.setItem('pr',a.dataset.pr)}catch(_){};setTimeout(prefill,40)}
 const w=t.closest('[data-w]');if(w){$$('.wt button').forEach(b=>{b.classList.remove('on');b.setAttribute('aria-selected','false')});w.classList.add('on');w.setAttribute('aria-selected','true');const i=+w.dataset.w,d=WI[i];$('#wp').innerHTML=`<span class="big">${pad2(i+1)}</span><h3>${d[0]}</h3><p>${d[1]}</p>`}
 const hsb=t.closest('[data-hs]');if(hsb){const tr=document.getElementById(hsb.dataset.hs),c=tr.querySelector('.hs-card');tr.scrollBy({left:+hsb.dataset.d*((c?c.offsetWidth:300)+20),behavior:'smooth'})}
 if(t.classList.contains('rm')){const p=t.previousElementSibling;p.classList.toggle('open');t.textContent=p.classList.contains('open')?'Show less':'Read more'}
 if(t.closest('#mnav a')&&!t.closest('summary'))closeMenus();
 if(t.closest('.mega a'))openDD(false);
});
addEventListener('keydown',e=>{if(!lb.classList.contains('on')&&PG&&document.activeElement&&document.activeElement.closest&&document.activeElement.closest('.pg')){if(e.key==='ArrowLeft')pgShow(PG.k-1);if(e.key==='ArrowRight')pgShow(PG.k+1)}});
addEventListener('keydown',e=>{if(!lb.classList.contains('on'))return;if(e.key==='Escape')closeLb();else if(e.key==='ArrowLeft')showLb(lbIndex-1);else if(e.key==='ArrowRight')showLb(lbIndex+1)});
document.addEventListener('click',e=>{const y=e.target.closest('.yt');if(!y)return;
 const f=document.createElement('iframe');f.src='https://www.youtube.com/embed/'+y.dataset.yt+'?autoplay=1&rel=0';f.title='Charigan Group office video';
 f.allow='autoplay; encrypted-media; picture-in-picture';f.allowFullscreen=true;f.className='vid-frame';y.replaceWith(f)});
/* ---------- video gallery player ---------- */
const vlb=$('#vlb'),vlbv=$('#vlbv'),vlbErr=$('#vlbErr');let vgI=0;
function vgShow(i){vgI=(i+VGN)%VGN;vlbErr.style.display='none';vlbv.pause();vlbv.removeAttribute('src');vlbv.src=VGSRC(vgI);vlbv.load();
 $('#vlbCnt').textContent='Video '+String(vgI+1).padStart(2,'0')+' / '+String(VGN).padStart(2,'0');
 const p=vlbv.play();if(p&&p.catch)p.catch(()=>{})}
function vgClose(){vlb.classList.remove('on');vlbv.pause();vlbv.removeAttribute('src');vlbv.load();document.body.style.overflow=''}
vlbv.addEventListener('error',()=>{vlbErr.innerHTML='This video could not be played. <a href="'+VGSRC(vgI)+'" target="_blank" rel="noopener">Open the file directly</a>';vlbErr.style.display='block'});
$('#vlbClose').onclick=vgClose;$('#vlbPrev').onclick=e=>{e.stopPropagation();vgShow(vgI-1)};$('#vlbNext').onclick=e=>{e.stopPropagation();vgShow(vgI+1)};
vlb.addEventListener('click',e=>{if(e.target===vlb)vgClose()});
document.addEventListener('click',e=>{const c=e.target.closest('[data-vg]');if(!c)return;e.preventDefault();vlb.classList.add('on');document.body.style.overflow='hidden';vgShow(+c.dataset.vg)});
addEventListener('keydown',e=>{if(!vlb.classList.contains('on'))return;if(e.key==='Escape')vgClose();else if(e.key==='ArrowLeft')vgShow(vgI-1);else if(e.key==='ArrowRight')vgShow(vgI+1);else if(e.key==='Tab')e.preventDefault()});
addEventListener('hashchange',()=>{if(vlb.classList.contains('on'))vgClose()});
/* real duration on each card once the thumbnail's metadata loads */
document.addEventListener('loadedmetadata',e=>{const v=e.target,c=v.closest&&v.closest('.vph .vtime')?null:v.closest&&v.closest('.vph');if(!c||!isFinite(v.duration))return;const t=c.querySelector('.vtime');if(t&&t.lastChild){const d=Math.round(v.duration);t.lastChild.textContent=' '+Math.floor(d/60)+':'+String(d%60).padStart(2,'0')}},true);
const FORMSPREE='https://formspree.io/f/xnpvngbp';
document.addEventListener('submit',async e=>{const fm=e.target;if(!fm.classList||!fm.classList.contains('fm'))return;e.preventDefault();
 if(fm.dataset.busy)return;
 if(!fm.checkValidity()){const bad=fm.querySelector(':invalid');bad&&bad.focus();fm.reportValidity&&fm.reportValidity();return}
 let st=fm.querySelector('.fm-st');if(!st){st=document.createElement('p');st.className='fm-st';st.setAttribute('role','status');st.setAttribute('aria-live','polite');fm.querySelector('button[type=submit]').after(st)}
 const btn=fm.querySelector('button[type=submit]'),lbl=btn.innerHTML,d=new FormData(fm);
 const pr=(d.get('project')||'').toString().trim(),nm=((d.get('first_name')||'')+' '+(d.get('last_name')||'')).trim();
 d.set('_subject','Website enquiry'+(pr?' - '+pr:'')+(nm?' from '+nm:''));d.set('page',document.title+' ('+location.href+')');
 if(!d.get('email'))d.delete('email');
 fm.dataset.busy=1;btn.disabled=true;btn.innerHTML='Sending…';st.className='fm-st';st.textContent='';
 try{const r=await fetch(fm.getAttribute('action')||FORMSPREE,{method:'POST',body:d,headers:{Accept:'application/json'}});
  if(!r.ok){let j={};try{j=await r.json()}catch(_){}throw new Error((j.errors&&j.errors.map(x=>x.message).join(', '))||'Something went wrong')}
  fm.reset();prefill();st.className='fm-st ok';st.textContent='Thank you'+(nm?', '+nm.split(' ')[0]:'')+'. Your enquiry has been sent – our team will call you back shortly.';
 }catch(err){st.className='fm-st err';st.innerHTML='Sorry, we could not send your enquiry right now. Please try again, or call <a href="'+TELH+'">'+TEL+'</a> / <a href="'+WA+'" target="_blank" rel="noopener">WhatsApp us</a>.'}
 finally{delete fm.dataset.busy;btn.disabled=false;btn.innerHTML=lbl}});
function prefill(){let pr=null;try{pr=sessionStorage.getItem('pr')}catch(_){}
 if(!pr){const cp=PA.find(p=>p.id===current);if(cp)pr=cp.n}
 if(pr){$$('select[name=project]').forEach(s=>s.value=pr);try{sessionStorage.removeItem('pr')}catch(_){}}}
new MutationObserver(prefill).observe(app,{childList:true});
go();prefill();

/* ---------- project brochure viewer (any element with data-bro-open inside a [data-bro] block) ---------- */
(function(){
 const ICO={x:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M5 5l14 14M19 5L5 19"/></svg>',l:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M15 5l-7 7 7 7"/></svg>',r:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M9 5l7 7-7 7"/></svg>',dl:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" width="15" height="15" aria-hidden="true"><path d="M12 4v11M7 10l5 5 5-5M5 20h14"/></svg>'};
 let bv=null,B=null,pg=0,last=null;
 const src=k=>B.base+String(k+1).padStart(2,'0')+'.jpg';
 const twoUp=()=>innerWidth>900&&innerWidth>innerHeight*1.15;
 const spreadOf=k=>{if(!twoUp())return[k];if(k===0)return[0];if(k===B.n-1&&B.n%2===0)return[k];const a=k%2?k:k-1;return a+1<B.n?[a,a+1]:[a]};
 function build(){bv=document.createElement('div');bv.className='bv';bv.id='bv';bv.setAttribute('role','dialog');bv.setAttribute('aria-modal','true');bv.setAttribute('aria-label','Brochure viewer');
  bv.innerHTML=`<div class="bv-bar"><div class="bv-t"><small>Brochure</small><span id="bvT"></span></div><span class="bv-cnt" id="bvC"></span><a class="bv-dl" id="bvD" download>${ICO.dl}<span>Download PDF</span></a><button type="button" class="bv-x" id="bvX" aria-label="Close brochure">${ICO.x}</button></div><div class="bv-stage"><button type="button" class="bv-nav bv-prev" id="bvP" aria-label="Previous page">${ICO.l}</button><div class="bv-spread" id="bvS"></div><button type="button" class="bv-nav bv-next" id="bvN" aria-label="Next page">${ICO.r}</button></div><div class="bv-thumbs" id="bvTh"></div>`;
  document.body.appendChild(bv);
  bv.querySelector('#bvX').onclick=close;bv.querySelector('#bvP').onclick=()=>step(-1);bv.querySelector('#bvN').onclick=()=>step(1);
  bv.querySelector('#bvTh').onclick=e=>{const b=e.target.closest('button');if(b)show(+b.dataset.k)};
  bv.querySelector('.bv-stage').addEventListener('click',e=>{if(e.target.classList.contains('bv-stage')||e.target.id==='bvS')close()});
  let x0=null;const S=bv.querySelector('#bvS');
  S.addEventListener('touchstart',e=>{x0=e.touches[0].clientX},{passive:true});
  S.addEventListener('touchend',e=>{if(x0==null)return;const d=e.changedTouches[0].clientX-x0;x0=null;if(Math.abs(d)>45)step(d<0?1:-1)},{passive:true});
  addEventListener('resize',()=>{if(bv.classList.contains('on'))show(pg,true)})}
 function show(k,force){k=Math.max(0,Math.min(B.n-1,k));const sp=spreadOf(k),S=bv.querySelector('#bvS');
  if(!force&&S.dataset.k===sp.join(','))return;pg=sp[0];S.dataset.k=sp.join(',');S.classList.toggle('two',sp.length===2);
  S.innerHTML=sp.map(i=>`<img src="${src(i)}" alt="${B.t} – page ${i+1}" decoding="async">`).join('');
  S.querySelectorAll('img').forEach(im=>{const ok=()=>im.classList.add('ld');if(im.complete&&im.naturalWidth)ok();else{im.onload=ok;im.onerror=ok}});
  bv.querySelector('#bvC').textContent=sp.length===2?`${sp[0]+1}–${sp[1]+1} / ${B.n}`:`${sp[0]+1} / ${B.n}`;
  bv.querySelector('#bvP').disabled=sp[0]===0;bv.querySelector('#bvN').disabled=sp[sp.length-1]>=B.n-1;
  bv.querySelectorAll('#bvTh button').forEach((b,i)=>{const on=sp.includes(i);b.classList.toggle('on',on);if(on&&i===sp[0]){const t=b.parentElement;t.scrollTo({left:b.offsetLeft-t.clientWidth/2+b.offsetWidth,behavior:'smooth'})}});
  [sp[0]-2,sp[0]-1,sp[sp.length-1]+1,sp[sp.length-1]+2].forEach(i=>{if(i>=0&&i<B.n)new Image().src=src(i)})}
 function step(d){const sp=spreadOf(pg);show(d>0?sp[sp.length-1]+1:sp[0]-1)}
 function open(box,k){B={base:box.dataset.bro,n:+box.dataset.broN,pdf:box.dataset.broPdf,t:box.dataset.broT||'Brochure'};if(!bv)build();
  last=document.activeElement;bv.querySelector('#bvT').textContent=B.t;const d=bv.querySelector('#bvD');d.href=B.pdf;d.setAttribute('download',B.pdf.split('/').pop());
  bv.querySelector('#bvTh').innerHTML=Array.from({length:B.n},(_,i)=>`<button type="button" data-k="${i}" aria-label="Go to page ${i+1}"><img src="${src(i)}" alt="" loading="lazy" decoding="async"></button>`).join('');
  bv.querySelector('#bvS').dataset.k='';bv.classList.add('on');document.body.style.overflow='hidden';show(k||0,true);bv.querySelector('#bvX').focus({preventScroll:true})}
 function close(){if(!bv)return;bv.classList.remove('on');document.body.style.overflow='';if(last&&last.focus)last.focus({preventScroll:true})}
 document.addEventListener('click',e=>{const o=e.target.closest('[data-bro-open]');if(!o)return;const box=o.closest('[data-bro]');if(!box)return;e.preventDefault();open(box,+o.dataset.broOpen)});
 addEventListener('keydown',e=>{if(!bv||!bv.classList.contains('on'))return;if(e.key==='Escape'){e.stopPropagation();close()}else if(e.key==='ArrowRight'||e.key==='PageDown')step(1);else if(e.key==='ArrowLeft'||e.key==='PageUp')step(-1);else if(e.key==='Home')show(0);else if(e.key==='End')show(B.n-1)},true);
})();
