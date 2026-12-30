"use strict";
/* FanVerse — fan community / fandom hub (original fictional brand, Dhaka).
   Every universe, band, team and character here is invented for FanVerse.
   All state lives in the browser via localStorage (fv_ prefix). Passwords are
   kept only as per-user salted iterated hashes, never in plain text, and are
   never sent anywhere. */
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s??"").replace(/[&<>\"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const taka=n=>"৳"+Math.round(n).toLocaleString("en-IN");
const num=n=>n>=1000?(n/1000).toFixed(n>=10000?0:1).replace(/\.0$/,"")+"k":String(n);
const store={get(k,d){try{const v=localStorage.getItem("fv_"+k);return v?JSON.parse(v):d}catch(e){return d}},
 set(k,v){try{localStorage.setItem("fv_"+k,JSON.stringify(v))}catch(e){}}};
const img=f=>"images/"+f+".jpg";
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7);
function hashPw(pw,salt){let h1=0xdeadbeef^salt.length,h2=0x41c6ce57^salt.length;const s=salt+"::"+pw;
 for(let r=0;r<400;r++){for(let i=0;i<s.length;i++){const ch=s.charCodeAt(i);
  h1=Math.imul(h1^ch,2654435761);h2=Math.imul(h2^ch,1597334677)}
  h1=Math.imul(h1^(h1>>>16),2246822507)^Math.imul(h2^(h2>>>13),3266489909);
  h2=Math.imul(h2^(h2>>>16),2246822507)^Math.imul(h1^(h1>>>13),3266489909)}
 return (h2>>>0).toString(16).padStart(8,"0")+(h1>>>0).toString(16).padStart(8,"0")}
const AV_COLORS=["#7c3aed","#ff6b5e","#0ea5a4","#ec4899","#f59e0b","#2563eb","#16a34a","#9333ea"];
const avColor=name=>AV_COLORS[[...String(name)].reduce((a,c)=>a+c.charCodeAt(0),0)%AV_COLORS.length];
const initials=name=>String(name).trim().split(/\s+/).slice(0,2).map(w=>w[0]).join("").toUpperCase();
const avatar=(name,size=36)=>`<span class="avatar" style="background:${avColor(name)};width:${size}px;height:${size}px;font-size:${Math.round(size*.38)}px">${esc(initials(name))}</span>`;

/* ---------------- catalogue data (all fictional) ---------------- */
const CATS=["Series & Film","Anime & Animation","Books & Comics","Gaming","Music","Sports"];
const COMMUNITIES=[
 {id:"starfall",name:"Starfall Chronicles",cat:"Series & Film",img:"comm-starfall",members:48200,posts:3910,activity:98,founded:2021,tagline:"The generation-ship saga that broke every streaming record we invented a chart for.",
  about:"Starfall Chronicles follows the crew of the generation ship Meridian as they chase a signal older than their own civilisation. Three seasons in, this community runs episode watch parties every Friday, a spoiler-safe theory lab, and the famous Captain Voss appreciation thread (41,000 replies and counting).",
  rules:["Spoiler-tag anything from the current season for 72 hours after release.","Theory posts must cite the episode and timestamp.","No ship-war baiting — every pairing thread stays friendly.","Fan art must be your own work or credited with the artist's permission."],
  mods:[["Nusrat Jahan","Head moderator"],["Arif Chowdhury","Theory lab lead"],["Mei Lin Tan","Watch party host"]]},
 {id:"neon",name:"Neon Requiem",cat:"Anime & Animation",img:"comm-neon",members:36750,posts:2844,activity:94,founded:2022,tagline:"Rain-soaked neo-Kyoto, a retired street racer, and a soundtrack fans tattoo on themselves.",
  about:"Neon Requiem is the cult anime about courier-turned-racer Yuna Kade delivering one last package across a flooded neon capital. Fans here subtitle-check every episode, rank the opening themes, and run a monthly fan-art wall that the studio itself reposts.",
  rules:["Mark episode spoilers until the official simulcast + 48 hours.","Credit fan artists by name and link, always.","Keep manga-vs-anime debates in the weekly thread.","No selling unlicensed prints in the community."],
  mods:[["Kenji Watanabe","Head moderator"],["Sara Ahmed","Fan-art wall curator"]]},
 {id:"ashen",name:"The Ashen Crown",cat:"Books & Comics",img:"comm-ashen",members:29840,posts:1976,activity:87,founded:2020,tagline:"Nine heirs, one burnt throne, and a book club that reads a chapter a day.",
  about:"Mira Solace's Ashen Crown trilogy turned a generation of readers into map-drawers and family-tree keepers. Our chapter-a-day read-along is on its fourth full cycle, and the great 'Who lit the beacon?' debate has its own pinned evidence board.",
  rules:["Chapter threads are spoiler-zoned by chapter number — respect the tags.","Book-vs-screen adaptation talk goes in the adaptation corner.","Quote sparingly; paraphrase long passages.","Be kind to first-time readers. We were all new once."],
  mods:[["Priya Nair","Read-along host"],["Tomas Rivera","Lore archivist"]]},
 {id:"pixel",name:"Pixel Racers GP",cat:"Gaming",img:"comm-pixel",members:41320,posts:3305,activity:96,founded:2021,tagline:"Anti-gravity kart chaos, weekly cups, and a ranked ladder with real bragging rights.",
  about:"Pixel Racers GP is the anti-gravity racer where a well-timed drift beats any unlock. This community runs the Sunday Grand Cup, time-trial leaderboards for all 24 tracks, setup-sharing threads and beginner lobbies where nobody gets lapped-shamed.",
  rules:["No exploit or glitch tutorials for ranked play.","GG or silence — post-race salt goes in the vent thread.","Share setups with track + patch version.","Tournament sign-ups close 24 hours before race day."],
  mods:[["Diego Fuentes","Tournament director"],["Arif Chowdhury","Leaderboard keeper"]]},
 {id:"radio",name:"Midnight Radio Club",cat:"Music",img:"comm-radio",members:18460,posts:1204,activity:79,founded:2023,tagline:"For the lo-fi collective The Paper Satellites and everyone who studies at 2 a.m.",
  about:"The Paper Satellites release one tape a season, recorded in a Mirpur rooftop studio, and the Midnight Radio Club is where those tapes get dissected track by track. Expect vinyl listening nights, source-hunting threads and the annual monsoon mixtape exchange.",
  rules:["Support the artists — no download links to paid releases.","Mixtape exchange partners ship within two weeks.","Credit track sources when you identify them.","Keep the 2 a.m. thread cosy; no drama after midnight."],
  mods:[["Sara Ahmed","Listening night host"],["Nusrat Jahan","Mixtape exchange lead"]]},
 {id:"harbour",name:"Harbour Hearts",cat:"Series & Film",img:"comm-harbour",members:22130,posts:1518,activity:82,founded:2022,tagline:"The gentle coastal drama about a ferry, a bakery, and second chances.",
  about:"Harbour Hearts is comfort television: one ferry route, one harbour bakery, and a village that adopts everyone who steps off the boat. Fans trade episode recipes, plan pilgrimages to the (fictional) Port Saffron set town, and cry together every season finale.",
  rules:["Finale threads stay spoiler-free in titles, always.","Recipe posts must include your own photo of the bake.","Set-visit photos welcome; respect filming locations.","Kindness is the whole point of this show. Keep it that way."],
  mods:[["Mei Lin Tan","Head moderator"],["Priya Nair","Recipe keeper"]]},
 {id:"wolves",name:"Iron Wolves FC",cat:"Sports",img:"comm-wolves",members:33980,posts:2612,activity:92,founded:2019,tagline:"Northgate's loudest stand, wherever in the world you're watching from.",
  about:"Iron Wolves FC play in a converted steelworks stadium and defend like their lives depend on it. The South Stand travels well: this community organises watch parties in 14 cities, runs the prediction league, and produces the famous pre-match banner designs.",
  rules:["Rival banter yes, abuse no. Know the line.","Match threads open one hour before kick-off.","No ticket touting — face value or free, or it gets removed.","Prediction league entries lock at kick-off."],
  mods:[["Tomas Rivera","Prediction league admin"],["Diego Fuentes","Away-day organiser"]]},
 {id:"moons",name:"Paper Moons Book Club",cat:"Books & Comics",img:"comm-moons",members:15670,posts:986,activity:74,founded:2023,tagline:"One beloved book a month, read slowly and talked about properly.",
  about:"Paper Moons picks one book a month — fantasy, memoir, graphic novels, the occasional 900-page brick — and reads it together with weekly discussion prompts. Members vote on next month's pick, swap annotated copies, and meet in cafés in six cities.",
  rules:["Discussion prompts are chapter-bounded; tag beyond that.","Vote once per pick; campaigning is encouraged, bribery with cake also.","Annotated-copy swaps: post tracking when you ship.","All reading speeds welcome. DNF is a valid review."],
  mods:[["Priya Nair","Club founder"],["Sara Ahmed","Café meetup lead"]]},
 {id:"velvet",name:"Velvet Static",cat:"Music",img:"comm-velvet",members:27410,posts:1893,activity:89,founded:2021,tagline:"The indie band that sells out warehouses and still answers fan mail by hand.",
  about:"Velvet Static went from garage demos to festival main stages without changing their hand-written setlists. Fans here trade live recordings (band-approved), organise charity ticket pools, and run the lyric-annotation project covering all four albums.",
  rules:["Only band-approved live recordings may be shared.","Ticket pools are face-value, verified members only.","Lyric annotations need a source or a clear 'interpretation' tag.","Respect the band's privacy off stage."],
  mods:[["Kenji Watanabe","Lyric project lead"],["Mei Lin Tan","Ticket pool admin"]]},
 {id:"dragonfruit",name:"Dragonfruit Diaries",cat:"Anime & Animation",img:"comm-dragonfruit",members:19850,posts:1347,activity:84,founded:2022,tagline:"A night-market slice-of-life anime with the best food animation ever drawn.",
  about:"Dragonfruit Diaries follows twin sisters running a night-market stall in the floating city of Lianhu. Every episode ends with a recipe; this community cooks them all, rates the market-stall designs, and maintains the definitive episode-to-dish index.",
  rules:["Recipe attempts need a photo — triumph or disaster, both welcome.","Episode spoilers tagged for one week.","Fan merchandise sales only in the monthly market thread.","Keep food debates friendly; both twins' recipes are valid."],
  mods:[["Mei Lin Tan","Recipe index keeper"],["Nusrat Jahan","Market thread host"]]},
 {id:"clockwork",name:"Clockwork Vale",cat:"Gaming",img:"comm-clockwork",members:24590,posts:1711,activity:86,founded:2020,tagline:"The steampunk city-builder where every gear you place changes the weather.",
  about:"Clockwork Vale lets you wind up a brass-and-canvas city where the clocktower you build literally sets the seasons. Builders here share district blueprints, compete in the monthly themed-city challenge, and keep the mod library tidy and safe.",
  rules:["Blueprints must list required mods and game version.","Challenge entries are one per member, screenshots unedited.","Mod support goes in the help desk thread.","Credit blueprint remixers — build on, don't pass off."],
  mods:[["Arif Chowdhury","Challenge judge"],["Kenji Watanabe","Mod librarian"]]},
 {id:"saffron",name:"Saffron League Watchers",cat:"Sports",img:"comm-saffron",members:31240,posts:2230,activity:91,founded:2021,tagline:"T20 nights, rooftop screens, and a fantasy league with a trophy made of a teapot.",
  about:"The Saffron League is our beloved fictional T20 tournament — eight city teams, monsoon-season scheduling, and finishes that defy physics. Watchers run rooftop screenings, a fantasy league, and the legendary Golden Teapot trophy for the season's best predictor.",
  rules:["Fantasy teams lock at the toss.","No betting links or tip-selling, ever.","Screening hosts post capacity honestly.","Celebrate great cricket from any team."],
  mods:[["Diego Fuentes","Fantasy admin"],["Tomas Rivera","Screening coordinator"]]}
];
const commById=id=>COMMUNITIES.find(c=>c.id===id);

const CREATORS=[
 {id:"nusrat",name:"Nusrat Jahan",role:"Fan Artist",photo:"portrait-nusrat",followers:28400,works:142,comm:"starfall",city:"Dhaka",scene:"scene-drawing",
  bio:"Nusrat paints Starfall Chronicles crew portraits in gouache and posts the process every Sunday. Her Captain Voss series was exhibited at FanVerse Con and now hangs in three members' living rooms.",
  specialties:["Gouache portraits","Episode posters","Process videos"]},
 {id:"arif",name:"Arif Chowdhury",role:"Theory Writer & Video Essayist",photo:"portrait-arif",followers:19750,works:88,comm:"clockwork",city:"Chattogram",scene:"scene-writing",
  bio:"Arif writes the long-read theory essays everyone bookmarks and nobody finishes in one sitting. His Clockwork Vale weather-system breakdown is required reading for new builders.",
  specialties:["Lore essays","Video breakdowns","Blueprint guides"]},
 {id:"mei",name:"Mei Lin Tan",role:"Cosplayer & Prop Maker",photo:"portrait-mei",followers:34120,works:67,comm:"neon",city:"Kuala Lumpur",scene:"scene-sewing",
  bio:"Mei Lin builds Neon Requiem jackets with working light piping and teaches prop-making to beginners every month. Her Yuna Kade courier bag pattern has been downloaded 40,000 times.",
  specialties:["Light-up costumes","Foam props","Sewing patterns"]},
 {id:"diego",name:"Diego Fuentes",role:"Streamer & Tournament Host",photo:"portrait-diego",followers:45900,works:310,comm:"pixel",city:"Mexico City",scene:"scene-camera",
  bio:"Diego commentates the Sunday Grand Cup like it's a cup final and coaches beginner lobbies on Thursdays. Famous for the 'drift or cry' catchphrase and genuinely kind post-race interviews.",
  specialties:["Live commentary","Beginner coaching","Highlight reels"]},
 {id:"priya",name:"Priya Nair",role:"Fan Fiction Author",photo:"portrait-priya",followers:22340,works:54,comm:"ashen",city:"Kochi",scene:"scene-writing",
  bio:"Priya's Ashen Crown continuation 'The Ninth Heir' runs to 210,000 words and a comments section that reads like a book club. She beta-reads for twelve other writers and still updates every Friday.",
  specialties:["Long-form fiction","Beta reading","Writing sprints"]},
 {id:"kenji",name:"Kenji Watanabe",role:"AMV Editor & Animator",photo:"portrait-kenji",followers:26810,works:93,comm:"velvet",city:"Osaka",scene:"scene-camera",
  bio:"Kenji cuts Velvet Static live footage into animated music videos frame by frame. His 'Static Bloom' edit opened the band's warehouse show and made half the audience cry before the first song.",
  specialties:["AMV editing","2D animation","Lyric videos"]},
 {id:"sara",name:"Sara Ahmed",role:"Illustrator & Zine Maker",photo:"portrait-sara",followers:15480,works:119,comm:"radio",city:"Dhaka",scene:"scene-drawing",
  bio:"Sara illustrates Midnight Radio Club tape covers and binds a quarterly fan zine by hand. Each issue sells out in a day; the waiting list has its own waiting list.",
  specialties:["Tape-cover art","Hand-bound zines","Sticker design"]},
 {id:"tomas",name:"Tomas Rivera",role:"Banner Designer & Photographer",photo:"portrait-tomas",followers:12960,works:76,comm:"wolves",city:"Valencia",scene:"scene-camera",
  bio:"Tomas designs the Iron Wolves South Stand banners and photographs away days on film. His banner archive documents nine seasons of tifos, rain and improbable comebacks.",
  specialties:["Tifo design","Film photography","Matchday posters"]}
];
const creatorById=id=>CREATORS.find(c=>c.id===id);

const EVENTS=[
 {id:"ev-starfall-finale",title:"Starfall Chronicles Season Finale Watch Party",type:"Watch Party",comm:"starfall",img:"event-watchparty",date:"2027-01-09",time:"8:00 PM",venue:"FanVerse Hall, Dhanmondi, Dhaka",seats:120,taken:96,price:350,host:"Mei Lin Tan",
  desc:"The Meridian reaches the signal source. Big screen, spoiler-safe seating zones, theory bingo cards at the door and a post-episode panel with our theory lab. Doors open an hour early for the costume photo wall."},
 {id:"ev-con-2027",title:"FanVerse Con 2027 — Two Days, Every Universe",type:"Convention",comm:"neon",img:"event-convention",date:"2027-02-13",time:"10:00 AM",venue:"International Convention City, Dhaka",seats:800,taken:612,price:1200,host:"FanVerse Team",
  desc:"Our flagship convention returns: creator alley with 60 fan artists, costume showcase, gaming arena, screening rooms for every community, and the Golden Teapot trophy ceremony live on the main stage."},
 {id:"ev-pixel-cup",title:"Pixel Racers GP — Sunday Grand Cup (Online)",type:"Tournament",comm:"pixel",img:"comm-pixel",date:"2027-01-04",time:"7:30 PM",venue:"Online — lobby code sent after RSVP",seats:64,taken:51,price:0,host:"Diego Fuentes",
  desc:"Sixteen racers per heat, four heats, one champion. Beginner bracket runs alongside the main cup so first-timers race people at their level. Diego commentates the final live."},
 {id:"ev-velvet-listening",title:"Velvet Static 'Warehouse Tapes' Listening Night",type:"Listening Party",comm:"velvet",img:"event-concert",date:"2027-01-16",time:"9:00 PM",venue:"Rooftop at Banani 11, Dhaka",seats:80,taken:63,price:500,host:"Kenji Watanabe",
  desc:"The unreleased Warehouse Tapes played front to back on a proper sound system, followed by the lyric-annotation team's live deep-dive. Bring a blanket; we provide the chai."},
 {id:"ev-moons-cafe",title:"Paper Moons Café Meetup — January Pick",type:"Meetup",comm:"moons",img:"event-meetup",date:"2027-01-11",time:"4:00 PM",venue:"Bookworm Café, Gulshan, Dhaka",seats:30,taken:22,price:0,host:"Priya Nair",
  desc:"We discuss the first half of January's pick over coffee, swap annotated copies, and vote on February's book. New members get a free bookmark and the good seat by the window."},
 {id:"ev-quiz-night",title:"The Great Fandom Quiz Night",type:"Quiz Night",comm:"ashen",img:"comm-moons",date:"2027-01-23",time:"7:00 PM",venue:"FanVerse Hall, Dhanmondi, Dhaka",seats:100,taken:74,price:250,host:"Arif Chowdhury",
  desc:"Teams of four, six rounds, one round per universe. Questions range from 'name that opening theme' to deep-lore map rounds. Winning team takes the Brass Compass trophy and eternal glory."},
 {id:"ev-wolves-derby",title:"Iron Wolves Derby Day — South Stand Screening",type:"Watch Party",comm:"wolves",img:"comm-wolves",date:"2027-01-18",time:"10:45 PM",venue:"FanVerse Hall, Dhanmondi, Dhaka",seats:150,taken:131,price:300,host:"Tomas Rivera",
  desc:"Derby night on the big screen with the banner crew. Prediction league double points, half-time banner-unveiling for the new tifo design, and singing practice for the new chant before kick-off."},
 {id:"ev-dragonfruit-cook",title:"Dragonfruit Diaries Cook-Along: Episode 9 Feast",type:"Meetup",comm:"dragonfruit",img:"comm-dragonfruit",date:"2027-01-25",time:"5:00 PM",venue:"Community Kitchen, Mirpur, Dhaka",seats:24,taken:19,price:650,host:"Mei Lin Tan",
  desc:"We cook the full Episode 9 night-market feast together — lantern dumplings, dragonfruit cooler and the famous twin-sister noodle pull. Ingredients included; aprons provided; dignity optional."}
];
const eventById=id=>EVENTS.find(e=>e.id===id);

const PRODUCTS=[
 {id:"tee-starfall",name:"Starfall Chronicles 'Meridian Crew' Tee",cat:"Apparel",img:"merch-tees",price:850,old:1100,rating:4.8,sold:1240,comm:"starfall",desc:"Heavyweight cotton tee with the Meridian mission patch printed over the heart and the signal coordinates down the spine."},
 {id:"hoodie-neon",name:"Neon Requiem Courier Hoodie",cat:"Apparel",img:"merch-hoodies",price:1650,old:2100,rating:4.9,sold:860,comm:"neon",desc:"Rain-dark fleece hoodie with reflective courier stripes, exactly like Yuna's delivery jacket. Kangaroo pocket sized for a package — or snacks."},
 {id:"poster-ashen",name:"The Ashen Crown Map Poster (A2)",cat:"Posters",img:"merch-posters",price:550,old:750,rating:4.7,sold:2030,comm:"ashen",desc:"The nine-heir realm map, printed on matte archival paper with every burnt border and disputed beacon marked."},
 {id:"pins-verse",name:"FanVerse Universe Pin Set (6)",cat:"Pins & Badges",img:"merch-pins",price:420,old:600,rating:4.8,sold:3110,comm:"moons",desc:"Six enamel pins, one per universe family: star, racer flag, crown, vinyl, wolf and paper moon. Butterfly clutches included."},
 {id:"vinyl-paper",name:"The Paper Satellites — 'Monsoon Tape' Vinyl",cat:"Music",img:"merch-vinyl",price:2400,old:2900,rating:5.0,sold:430,comm:"radio",desc:"The rooftop sessions pressed on translucent amber vinyl. Sara Ahmed's cover art, hand-numbered sleeve, download card inside."},
 {id:"tee-wolves",name:"Iron Wolves South Stand Tee",cat:"Apparel",img:"merch-tees",price:790,old:990,rating:4.7,sold:1580,comm:"wolves",desc:"Steel-grey tee with the South Stand banner artwork across the chest. Pre-shrunk, because derby day is emotional enough."},
 {id:"poster-neon",name:"Neon Requiem Rain District Poster",cat:"Posters",img:"merch-posters",price:520,old:700,rating:4.8,sold:1745,comm:"neon",desc:"The flooded Rain District at blue hour, courier bike lights reflecting off the water. Matte finish, no glare under room lights."},
 {id:"hoodie-clockwork",name:"Clockwork Vale Brassworks Hoodie",cat:"Apparel",img:"merch-hoodies",price:1580,old:1950,rating:4.6,sold:640,comm:"clockwork",desc:"Brass-gear chest print with the Vale clocktower on the back. The hood lining is printed with the district blueprint grid."},
 {id:"pins-dragonfruit",name:"Dragonfruit Diaries Stall Pins (4)",cat:"Pins & Badges",img:"merch-pins",price:340,old:480,rating:4.9,sold:2210,comm:"dragonfruit",desc:"Lantern dumpling, dragonfruit cooler, twin-sister noodle bowl and the floating-market lantern — four glossy enamel pins."},
 {id:"vinyl-velvet",name:"Velvet Static — 'Warehouse Tapes' Vinyl",cat:"Music",img:"merch-vinyl",price:2650,old:3200,rating:4.9,sold:515,comm:"velvet",desc:"Live warehouse recordings on smoky violet vinyl with the hand-written setlist reproduced inside the gatefold."},
 {id:"poster-starfall",name:"Starfall Chronicles Signal Poster",cat:"Posters",img:"merch-posters",price:580,old:780,rating:4.8,sold:1320,comm:"starfall",desc:"The Meridian silhouetted against the signal nebula, with the episode-one coordinates hidden in the star field."},
 {id:"tee-moons",name:"Paper Moons Book Club Tee",cat:"Apparel",img:"merch-tees",price:720,old:920,rating:4.7,sold:940,comm:"moons",desc:"Cream tee with the paper-moon bookmark design and this year's twelve picks listed down the back like a tour shirt."}
];
const productById=id=>PRODUCTS.find(p=>p.id===id);

const SEED_POSTS=[
 {id:"p1",comm:"starfall",author:"Nusrat Jahan",title:"Captain Voss knew about the signal in episode one — frame-by-frame proof",body:"Rewatch the opening bridge scene at 04:12. Voss glances at the comms panel a full two seconds before the alert sounds, and her hand is already on the mute switch. She was expecting it. Full breakdown with timestamps inside — bring your counter-theories.",topic:"Theory",likes:1842,time:"2h ago",comments:[["Arif Chowdhury","The mute-switch detail is devastating. Season 1 Voss was playing a longer game than all of us."],["Mei Lin Tan","I checked three times. She absolutely reaches before the alert. What else did we miss?"]]},
 {id:"p2",comm:"pixel",author:"Diego Fuentes",title:"Sunday Grand Cup final heat — full replay and the drift that decided it",body:"Heat four came down to the harbour hairpin on lap three. Watch the inside line at 11:40 — that's the cleanest anti-gravity drift we've seen all season. Beginner bracket highlights are in the second half; those racers are coming for all of us.",topic:"Tournament",likes:1204,time:"4h ago",comments:[["Kenji Watanabe","That hairpin line should be illegal in twelve districts."],["Sara Ahmed","Beginner bracket final was closer than the main event and I will die on this hill."]]},
 {id:"p3",comm:"ashen",author:"Priya Nair",title:"Chapter-a-day read-along, cycle four: who lit the beacon? Evidence board updated",body:"We're at the beacon chapter again and the evidence board now has 63 pinned clues. My current ranking: the lighthouse keeper's daughter (strong), the ninth heir (obvious, therefore suspicious), and the horse (never ruled out). Add your exhibits.",topic:"Discussion",likes:967,time:"6h ago",comments:[["Tomas Rivera","The horse has an alibi and you know it."],["Nusrat Jahan","63 clues and the answer is still 'read the footnotes'. Mira Solace is ruthless."]]},
 {id:"p4",comm:"neon",author:"Mei Lin Tan",title:"Finished the courier jacket with working light piping — pattern inside",body:"Three months, two burnt fingertips, one very patient sewing machine. The light piping runs off a coin-cell pack in the hem and survives a full convention day. Full pattern, wiring diagram and mistakes-to-avoid list attached for anyone brave enough.",topic:"Fan Art",likes:2310,time:"8h ago",comments:[["Sara Ahmed","The hem battery pack is genius. Stealing this for the zine launch outfit."],["Diego Fuentes","Wore a jacket like this once. Felt unstoppable. 10/10 would courier again."]]},
 {id:"p5",comm:"velvet",author:"Kenji Watanabe",title:"Lyric annotation project: all four albums done, here's what we learned",body:"1,400 annotations later: Velvet Static have hidden a continuous story across four albums, one verse per record, in the bridges. The full annotated archive is live, and the bridge-story reading order is pinned at the top.",topic:"Deep Dive",likes:1455,time:"12h ago",comments:[["Priya Nair","A story hidden in bridges. Of course. Bridges connect things. I need to lie down."],["Arif Chowdhury","Cross-checked against the warehouse recordings — the live versions change two words. Two very important words."]]},
 {id:"p6",comm:"wolves",author:"Tomas Rivera",title:"New South Stand tifo design — vote on the final banner",body:"Three designs survived the sketch round: the steelworks skyline, the wolf made of scarves, and the 94th-minute equaliser freeze-frame. Voting closes Thursday; the winning banner gets unveiled at derby screening night.",topic:"Community",likes:876,time:"1d ago",comments:[["Diego Fuentes","Scarf wolf. It is not close. Scarf wolf forever."],["Mei Lin Tan","Skyline, but I respect the scarf wolf voters' passion."]]},
 {id:"p7",comm:"dragonfruit",author:"Mei Lin Tan",title:"Cooked the entire Episode 9 feast — lantern dumplings nearly broke me",body:"Four hours, eleven dishes, one noodle pull that went everywhere except the bowl. The dragonfruit cooler is genuinely the best drink in the show's recipe index. Photos of triumph and disaster inside; cook-along tickets for the group attempt are live.",topic:"Recipes",likes:1102,time:"1d ago",comments:[["Nusrat Jahan","The dumpling pleats! Restaurant quality. The noodle incident, however, is art."],["Priya Nair","Signing up for the cook-along purely to watch someone else attempt the pull."]]},
 {id:"p8",comm:"clockwork",author:"Arif Chowdhury",title:"Monthly challenge results: the city that runs on monsoon rain",body:"This month's themed-city challenge asked for a district powered by a single weather system. The winner built a monsoon-harvesting canal city where the clocktower rings only when it rains. Blueprint links and judge notes inside.",topic:"Challenge",likes:743,time:"2d ago",comments:[["Kenji Watanabe","A clock that rings in the rain. Poetry you can download."],["Sara Ahmed","My desert city placed ninth and I'm framing the judge's comment anyway."]]},
 {id:"p9",comm:"radio",author:"Sara Ahmed",title:"Monsoon mixtape exchange — partners assigned, ship by the 20th",body:"All 84 exchange partners are assigned. Remember: one tape or playlist card, one handwritten note, ship within two weeks. Last year's exchange produced three friendships, one band, and a legendary 2 a.m. rooftop listening session.",topic:"Community",likes:654,time:"2d ago",comments:[["Nusrat Jahan","My partner is in Chattogram! Already recording side A."],["Tomas Rivera","Handwritten note drafted. It is mostly about rain."]]},
 {id:"p10",comm:"harbour",author:"Priya Nair",title:"Baked the harbour bakery's cardamom buns — recipe tested three ways",body:"The show never gives exact quantities, so I tested the cardamom buns three ways: ferry-café style, bakery-window style, and the finale's wedding batch. Verdict: double the cardamom, rest the dough overnight, thank me later.",topic:"Recipes",likes:921,time:"3d ago",comments:[["Mei Lin Tan","Overnight rest changed everything. My kitchen smells like Port Saffron."],["Sara Ahmed","Wedding batch for a Tuesday. No regrets."]]},
 {id:"p11",comm:"saffron",author:"Diego Fuentes",title:"Fantasy league mid-season report: the teapot is anyone's",body:"Eight rounds in and the Golden Teapot race has four managers within 30 points. The rooftop screening crew's auto-pick team is somehow third. Full standings, transfer tips and the case for captaining a night-watchman inside.",topic:"Fantasy League",likes:588,time:"3d ago",comments:[["Tomas Rivera","Auto-pick in third is a crime against analysis."],["Arif Chowdhury","Captained the night-watchman. He scored 4. We move."]]},
 {id:"p12",comm:"moons",author:"Priya Nair",title:"February pick vote: three finalists, one very heated comments section",body:"Finalists: a 900-page brick about a lighthouse dynasty, a graphic novel told entirely in market-stall signs, and a memoir by a ferry captain. Campaign speeches in the comments; cake-based bribery remains legal under club rules.",topic:"Book Club",likes:497,time:"4d ago",comments:[["Sara Ahmed","Graphic novel. My eyes need a month off from bricks."],["Nusrat Jahan","Ferry captain memoir and I'll bring the cake."]]}
];
const TOPICS=["All Topics","Theory","Discussion","Fan Art","Tournament","Deep Dive","Community","Recipes","Challenge","Fantasy League","Book Club"];

const POLLS=[
 {id:"poll-day",q:"Poll of the day: which finale are you counting down to hardest?",opts:["Starfall Chronicles — the signal answered","Neon Requiem — the last delivery","Harbour Hearts — the wedding episode","Velvet Static — Warehouse Tapes live"],votes:[4210,2875,1980,2415]},
 {id:"poll-venue",q:"FanVerse Con 2027: which hall should get the bigger stage?",opts:["Creator Alley & costume showcase","Gaming arena & tournaments","Screening rooms & watch parties","Music stage & listening lounge"],votes:[3120,2740,2285,1690]},
 {id:"poll-merch",q:"Next merch drop: what should we make first?",opts:["Clockwork Vale blueprint tote","Dragonfruit Diaries apron","Iron Wolves scarf (scarf wolf edition)","Paper Moons annotated-copy slipcase"],votes:[1540,1985,2610,1120]}
];
const QUIZ=[
 {q:"In Starfall Chronicles, what is the name of the generation ship?",opts:["Meridian","Vigil","Longshore","Aurora Nine"],a:0,why:"The crew of the Meridian chase a signal older than their civilisation."},
 {q:"Yuna Kade, hero of Neon Requiem, works as a…",opts:["Street racer only","Courier in a flooded neon capital","Radio host","Ferry captain"],a:1,why:"Yuna is a courier-turned-racer delivering one last package across neo-Kyoto."},
 {q:"How many heirs contest the throne in The Ashen Crown?",opts:["Seven","Nine","Twelve","Three"],a:1,why:"Nine heirs, one burnt throne — and a very busy evidence board."},
 {q:"Pixel Racers GP races are best described as…",opts:["Underwater time trials","Anti-gravity kart chaos","Horse-drawn grand prix","Paper-plane sprints"],a:1,why:"Anti-gravity drift racing across 24 tracks."},
 {q:"The Paper Satellites record their seasonal tapes in…",opts:["A Berlin bunker","A Mirpur rooftop studio","A lighthouse","A moving train"],a:1,why:"One tape a season, recorded on a Mirpur rooftop."},
 {q:"Harbour Hearts is set around which two places?",opts:["A ferry route and a harbour bakery","A ski lodge and a post office","A space station and a diner","A castle and a market"],a:0,why:"One ferry, one bakery, one village that adopts everyone."},
 {q:"Iron Wolves FC play their home matches in…",opts:["A floating stadium","A converted steelworks","A rooftop arena","A forest clearing"],a:1,why:"The steelworks stadium gives the South Stand its famous echo."},
 {q:"In Clockwork Vale, what does your clocktower control?",opts:["Taxes","The seasons and weather","Train schedules","Nothing, it's decorative"],a:1,why:"The clocktower you build literally sets the seasons."},
 {q:"Dragonfruit Diaries' twin sisters run…",opts:["A night-market stall","A dragon stable","A bookshop","A radio station"],a:0,why:"A night-market stall in the floating city of Lianhu."},
 {q:"The Saffron League Watchers' fantasy trophy is…",opts:["A brass compass","The Golden Teapot","A silver scarf","A crystal bat"],a:1,why:"The Golden Teapot — fiercely contested every season."}
];
const TIERS=[
 {id:"fan",name:"Fan",price:0,tagline:"Everything you need to find your people.",features:["Join unlimited communities","Post, comment and vote in polls","RSVP to free events","Quiz leaderboard entry","Merch shop access"]},
 {id:"superfan",name:"Superfan",price:299,tagline:"For fans who never miss a watch party.",pop:true,features:["Everything in Fan","Early RSVP window for ticketed events","15% off all merch, always","Superfan badge on every post","Monthly creator Q&A sessions","Priority seating at FanVerse Hall"]},
 {id:"legend",name:"Legend",price:799,tagline:"The full convention-season treatment.",features:["Everything in Superfan","FanVerse Con weekend pass included","Guest-list spot at one event monthly","Legend badge + profile banner","First access to limited merch drops","Annual printed FanVerse yearbook"]}
];
const ARTICLES=[
 {id:"con-recap",title:"FanVerse Con 2026: 4,800 fans, one scarf wolf, zero empty seats",cat:"Events",img:"event-convention",date:"18 Dec 2026",read:"6 min read",author:"FanVerse Team",
  body:["The doors opened at ten and the creator alley queue was already around the block. By noon, every screening room had a waiting list, the gaming arena had a champion nobody predicted, and the Iron Wolves banner crew had unveiled the scarf wolf to a standing ovation.",
  "What made the weekend work was not scale but density: every hall belonged to a community, and every community brought its rituals with it. Paper Moons ran a silent reading corner that stayed full for two days. The Midnight Radio Club's listening lounge needed a one-in-one-out policy by Saturday evening.",
  "FanVerse Con 2027 moves to a bigger venue with the same recipe: communities first, spectacle second. Early RSVPs for Superfan and Legend members open this month, and creator alley applications close at the end of January."]},
 {id:"creator-spotlight-nusrat",title:"Creator spotlight: Nusrat Jahan paints the crew of the Meridian",cat:"Creators",img:"scene-drawing",date:"12 Dec 2026",read:"4 min read",author:"Sara Ahmed",
  body:["Every Sunday, Nusrat Jahan posts a new gouache portrait of a Starfall Chronicles crew member — painted live, mistakes and all. The series began as a warm-up exercise and became the community's most-shared ritual.",
  "'I paint the version of the character the show hasn't shown us yet,' she says. 'Voss at breakfast. The engineer asleep on the coolant pipes. Fans fill in the rest.' Her Captain Voss triptych exhibited at FanVerse Con sold within the hour; prints fund her community art-supply library in Mirpur.",
  "Nusrat's advice to new fan artists is characteristically direct: post the rough version, credit your references, and finish the series you start. The Meridian has 214 named crew. She is on portrait 96."]},
 {id:"watch-party-guide",title:"How to host a watch party people actually show up to",cat:"Guides",img:"event-watchparty",date:"5 Dec 2026",read:"5 min read",author:"Mei Lin Tan",
  body:["After hosting forty watch parties, I can tell you the secret is not the screen size. It is the seating plan. Put the theorists together, the criers near the tissues, and the first-timers where they can ask questions without pausing the episode for everyone.",
  "Spoiler zones matter more than snacks. Label them, enforce them kindly, and give latecomers a recap buddy instead of a group rewind. Theory bingo cards turn quiet guests into loud ones by the second act.",
  "Finally: end with a ritual. A group photo, a prediction jar, a rating out of ten shouted in unison. People return for rituals, not resolutions."]},
 {id:"teapot-history",title:"The Golden Teapot: a brief history of our most contested trophy",cat:"Community",img:"comm-saffron",date:"28 Nov 2026",read:"4 min read",author:"Diego Fuentes",
  body:["It began as a joke prize for the Saffron League fantasy winner: a brass teapot from a New Market stall, engraved by hand. Three seasons later, managers plan transfers around it and the rooftop screening crew polish it before every final.",
  "The teapot's mythology grew with each upset — the auto-pick team that finished third, the night-watchman captaincy that scored four, the final-round comeback from 90 points down. Every winner's name is etched under the lid.",
  "This season's race is the closest yet, with four managers inside 30 points. The teapot, as ever, will decide whose analysis was genius and whose was noise."]},
 {id:"merch-behind-scenes",title:"Behind the merch: how community designs become real products",cat:"Shop",img:"merch-tees",date:"20 Nov 2026",read:"5 min read",author:"FanVerse Team",
  body:["Every FanVerse product starts as a community post. The scarf wolf was a banner sketch; the Meridian tee began as a mission-patch doodle in the Starfall theory lab. Designs that survive a community vote go to production sampling with Dhaka garment makers we have worked with for three years.",
  "We print in small batches, pay designers a royalty on every unit, and retire designs rather than discounting them into oblivion. When a drop sells out, the designer decides whether it returns.",
  "The next drop is being voted on right now in the poll hub. Current leader: a certain scarf, in wolf form."]},
 {id:"new-communities",title:"Three new communities joined FanVerse this season",cat:"News",img:"hero-festival",date:"14 Nov 2026",read:"3 min read",author:"FanVerse Team",
  body:["Clockwork Vale builders, Dragonfruit Diaries cooks and the Midnight Radio Club all crossed 15,000 members this season — and each brought a ritual the rest of us immediately stole. Blueprint Fridays, recipe indexes and the mixtape exchange are now FanVerse-wide traditions.",
  "Growth has not diluted the house rules: spoiler tags, credited fan art, face-value tickets, kindness as a moderation standard. New communities adopt the charter on day one and add their own flavour on top.",
  "If your fandom is not here yet, the community proposal form opens again in February. Bring 200 founding members and a ritual worth stealing."]}
];
const TESTIMONIALS=[
 {name:"Farhana Islam",role:"Starfall Chronicles member, Dhaka",text:"I joined for the finale watch party and stayed for the theory lab. My bingo card lost, my predictions were wrong, and I have never had a better Friday night."},
 {name:"Rahim Uddin",role:"Pixel Racers GP beginner bracket",text:"Diego's beginner lobbies are the first gaming space where being slow got me coaching instead of mockery. I won my first heat last Sunday."},
 {name:"Ananya Das",role:"Paper Moons Book Club, Kolkata chapter",text:"The chapter prompts make me read slowly for the first time in years. Our café meetup has a waiting list and the annotated-copy swaps feel like letters from friends."},
 {name:"Vikram Menon",role:"Superfan member since 2024",text:"Early RSVPs alone pay for the membership — FanVerse Con sold out in a day. The merch discount and creator Q&As are just the bonus round."}
];
const FAQS=[
 {q:"Is FanVerse free to join?",a:"Yes. The Fan tier is free forever: join unlimited communities, post and comment, vote in polls, enter quizzes and RSVP to free events. Superfan (৳299/month) and Legend (৳799/month) add early event access, merch discounts and convention perks."},
 {q:"Are the series, bands and teams on FanVerse real?",a:"FanVerse communities gather around original fictional universes created for this platform — Starfall Chronicles, Neon Requiem, Iron Wolves FC and friends. The fans, events, creators and friendships are the real part."},
 {q:"How do watch parties and events work?",a:"Find an event on the Events page and RSVP to reserve your seat. Ticketed events are paid at RSVP by bKash, Nagad or card; free events just need your name on the list. Your RSVPs appear in your dashboard, and you can cancel up to 24 hours before doors."},
 {q:"How does merch delivery work?",a:"Orders ship within 2 working days from Dhaka. Delivery is ৳60 inside Dhaka and ৳120 elsewhere in Bangladesh, free on orders over ৳2,000. You will see your order status in your dashboard from packing to delivered."},
 {q:"Can I return or exchange merch?",a:"Yes — unworn items can be exchanged within 14 days, and any manufacturing defect is replaced free. Start from your dashboard order history or message us through the contact page with your order number."},
 {q:"What are the community rules?",a:"Every community follows the FanVerse charter: spoiler-tag new releases, credit fan artists, face-value tickets only, and kindness as the moderation standard. Each community adds its own rules on its page, enforced by named moderators."},
 {q:"How do I become a featured creator?",a:"Post your work in your community and build a following. Creators with consistent, credited, original work are invited to the Creators directory each season. Creator alley applications for FanVerse Con open every November."},
 {q:"Can I cancel my membership?",a:"Anytime, from your dashboard. Paid tiers stay active until the end of the current month, and your communities, posts and badges remain — you simply return to the free Fan tier."}
];

/* ---------------- state ---------------- */
const session=()=>store.get("session",null);
const users=()=>store.get("users",[]);
const currentUser=()=>{const s=session();return s?users().find(u=>u.email===s)||null:null};
const joined=()=>store.get("joined",["starfall","pixel"]);
const cart=()=>store.get("cart",[]);
const cartCount=()=>cart().reduce((a,i)=>a+i.qty,0);
function toast(msg){let t=$("#toast");if(!t){t=document.createElement("div");t.id="toast";document.body.appendChild(t)}
 t.textContent=msg;t.classList.add("show");clearTimeout(t._h);t._h=setTimeout(()=>t.classList.remove("show"),3200)}
function requireLogin(next){if(currentUser())return true;
 toast("Log in first — it takes a minute, and your fandom awaits.");
 setTimeout(()=>location.href="login.html?next="+encodeURIComponent(next||location.pathname.split("/").pop()),700);return false}
const allPosts=()=>[...store.get("myPosts",[]),...SEED_POSTS];
const postState=id=>store.get("postState",{})[id]||{liked:false,saved:false,extraLikes:0,myComments:[]};
function setPostState(id,patch){const all=store.get("postState",{});all[id]={...postState(id),...patch};store.set("postState",all)}
const rsvps=()=>store.get("rsvps",[]);
const follows=()=>store.get("follows",[]);
const orders=()=>store.get("orders",[]);
const pollVotes=()=>store.get("pollVotes",{});
const quizScores=()=>store.get("quizScores",[]);
const membership=()=>store.get("membership","fan");
function seatsLeft(ev){const mine=rsvps().filter(r=>r.eventId===ev.id).reduce((a,r)=>a+r.seats,0);
 return ev.seats-ev.taken-mine}
const fmtDate=d=>new Date(d+"T00:00:00").toLocaleDateString("en-GB",{weekday:"short",day:"numeric",month:"short",year:"numeric"});

/* ---------------- layout ---------------- */
const NAV=[["index.html","Home"],["communities.html","Communities"],["feed.html","Feed"],["events.html","Events"],["creators.html","Creators"],["shop.html","Shop"],["quiz.html","Quiz & Polls"],["blog.html","Journal"]];
function header(active){const u=currentUser();const theme=document.documentElement.dataset.theme;
 return `<header class="topbar"><div class="wrap topbar-in">
  <a class="logo" href="index.html"><span class="logo-badge">★</span>Fan<span class="grad-text">Verse</span></a>
  <button class="icon-btn burger" id="burger" aria-label="Menu">☰</button>
  <nav class="nav" id="mainNav">${NAV.map(([h,l])=>`<a href="${h}" class="${active===h?"active":""}">${l}</a>`).join("")}</nav>
  <div class="top-actions">
   <button class="icon-btn" id="themeBtn" aria-label="Toggle theme" title="Dark / light">${theme==="dark"?"☀️":"🌙"}</button>
   <button class="icon-btn" id="cartBtn" aria-label="Cart" title="Merch cart">🛒${cartCount()?`<span class="cart-count">${cartCount()}</span>`:""}</button>
   ${u?`<a class="avatar-chip" href="dashboard.html">${avatar(u.name)}<span>${esc(u.name.split(" ")[0])}</span></a>`
      :`<a class="btn ghost small" href="login.html">Log in</a><a class="btn small" href="signup.html">Join free</a>`}
  </div></div></header>`}
function footer(){return `<footer><div class="wrap">
 <div class="foot-grid">
  <div><a class="logo" href="index.html" style="color:#fff"><span class="logo-badge">★</span>FanVerse</a>
   <p style="margin-top:12px;color:#d8c2ea;font-size:.95rem">Where every fandom finds its people. 190,000+ fans, 12 universes, one very loud group chat energy — organised.</p>
   <form class="news-form" id="newsForm"><input type="email" id="newsEmail" placeholder="Email for the weekly fan letter" aria-label="Email"><button class="btn small" type="submit">Subscribe</button></form></div>
  <div><h4>Explore</h4><a href="communities.html">Communities</a><a href="feed.html">Discussion feed</a><a href="events.html">Events & watch parties</a><a href="creators.html">Fan creators</a><a href="quiz.html">Quiz & polls</a></div>
  <div><h4>FanVerse</h4><a href="about.html">About us</a><a href="membership.html">Membership</a><a href="blog.html">Journal</a><a href="shop.html">Merch shop</a><a href="dashboard.html">My dashboard</a></div>
  <div><h4>Support</h4><a href="faq.html">FAQ</a><a href="contact.html">Contact us</a><a href="login.html">Log in</a><a href="signup.html">Create account</a><a href="forgot.html">Reset password</a></div>
 </div>
 <div class="foot-bottom"><span>© 2026 FanVerse, Dhanmondi, Dhaka. All universes, bands and teams here are original fiction.</span><span>Made by fans, for fans ★</span></div>
</div></footer>
<div class="drawer-bg" id="drawerBg"></div>
<aside class="drawer" id="cartDrawer" aria-label="Shopping cart"></aside>
<div class="modal-bg" id="modalBg"><div class="modal" id="modalBox"></div></div>`}
function render(active,html){$("#app").innerHTML=header(active)+html+footer();bindChrome()}
function bindChrome(){
 $("#themeBtn").onclick=()=>{const t=document.documentElement.dataset.theme==="dark"?"light":"dark";
  document.documentElement.dataset.theme=t;store.set("theme",t);
  $("#themeBtn").textContent=t==="dark"?"☀️":"🌙";toast(t==="dark"?"Dark mode on — perfect for finale night.":"Light mode on — fresh as a new episode.")};
 const burger=$("#burger");if(burger)burger.onclick=()=>$("#mainNav").classList.toggle("open");
 $("#cartBtn").onclick=openCart;
 $("#drawerBg").onclick=closeCart;
 $("#modalBg").addEventListener("click",e=>{if(e.target.id==="modalBg")closeModal()});
 const nf=$("#newsForm");if(nf)nf.onsubmit=e=>{e.preventDefault();const em=$("#newsEmail").value.trim();
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em)){toast("That email looks off — check it and try again.");return}
  const list=store.get("newsletter",[]);if(!list.includes(em))list.push(em);store.set("newsletter",list);
  $("#newsEmail").value="";toast("Subscribed! The fan letter lands every Friday.")};
}
function openModal(html){$("#modalBox").innerHTML=html;$("#modalBg").classList.add("open")}
function closeModal(){$("#modalBg").classList.remove("open")}
function openCart(){renderCart();$("#cartDrawer").classList.add("open");$("#drawerBg").classList.add("open")}
function closeCart(){$("#cartDrawer").classList.remove("open");$("#drawerBg").classList.remove("open")}
function cartTotals(){const items=cart().map(i=>({...productById(i.id),qty:i.qty})).filter(i=>i.name);
 const sub=items.reduce((a,i)=>a+i.price*i.qty,0);
 const promo=store.get("promo","")==="FANVERSE15"?Math.round(sub*.15):0;
 const ship=sub===0?0:(sub-promo>=2000?0:60);
 return {items,sub,promo,ship,total:sub-promo+ship}}
function renderCart(){const {items,sub,promo,ship,total}=cartTotals();
 $("#cartDrawer").innerHTML=`<div class="drawer-head"><h3>🛒 Your merch cart</h3><button class="icon-btn" onclick="closeCart()" aria-label="Close">✕</button></div>
 <div class="drawer-body">${items.length?items.map(i=>`<div class="cart-row">
   <img src="${img(i.img)}" alt="${esc(i.name)}">
   <div style="flex:1"><b style="font-size:.95rem">${esc(i.name)}</b>
    <div style="color:var(--muted);font-size:.88rem">${taka(i.price)} each</div>
    <div style="display:flex;justify-content:space-between;align-items:center;margin-top:7px">
     <span class="qty"><button onclick="changeQty('${i.id}',-1)" aria-label="Decrease">−</button><b>${i.qty}</b><button onclick="changeQty('${i.id}',1)" aria-label="Increase">+</button></span>
     <b>${taka(i.price*i.qty)}</b></div></div>
   <button class="icon-btn" style="width:32px;height:32px" onclick="removeFromCart('${i.id}')" aria-label="Remove">🗑</button></div>`).join("")
  :`<div class="empty"><span class="big">🎒</span>Your cart is empty.<br>The merch shop has opinions about that.<br><br><a class="btn small" href="shop.html">Browse merch</a></div>`}
 </div>
 ${items.length?`<div class="drawer-foot">
  <div style="display:flex;gap:8px;margin-bottom:13px"><input class="input" id="promoInput" placeholder="Promo code (try FANVERSE15)" style="flex:1;border-radius:999px" value="${esc(store.get("promo",""))}">
  <button class="btn ghost small" onclick="applyPromo()">Apply</button></div>
  <div class="kv"><span>Subtotal</span><b>${taka(sub)}</b></div>
  ${promo?`<div class="kv"><span>Promo FANVERSE15 (−15%)</span><b style="color:var(--teal)">−${taka(promo)}</b></div>`:""}
  <div class="kv"><span>Delivery (Dhaka)</span><b>${ship?taka(ship):"Free"}</b></div>
  <div class="kv" style="font-size:1.08rem"><span>Total</span><b>${taka(total)}</b></div>
  <a class="btn" style="width:100%;justify-content:center;margin-top:13px" href="checkout.html">Checkout →</a>
  <p style="text-align:center;color:var(--muted);font-size:.85rem;margin-top:9px">bKash · Nagad · Card — free delivery over ৳2,000</p></div>`:""}`}
function addToCart(id,qty=1){const c=cart();const row=c.find(i=>i.id===id);
 if(row)row.qty+=qty;else c.push({id,qty});store.set("cart",c);
 const p=productById(id);toast(`Added to cart: ${p.name}`);refreshCartBadge();openCart()}
function changeQty(id,d){let c=cart();const row=c.find(i=>i.id===id);if(!row)return;
 row.qty+=d;if(row.qty<1)c=c.filter(i=>i.id!==id);store.set("cart",c);renderCart();refreshCartBadge()}
function removeFromCart(id){store.set("cart",cart().filter(i=>i.id!==id));renderCart();refreshCartBadge();toast("Removed from cart.")}
function applyPromo(){const code=($("#promoInput").value||"").trim().toUpperCase();
 if(code==="FANVERSE15"){store.set("promo",code);toast("Promo applied — 15% off. Superfan energy!")}
 else{store.set("promo","");toast("That code isn't valid. Hint: FANVERSE15 works.")}
 renderCart()}
function refreshCartBadge(){const b=$("#cartBtn");if(!b)return;
 b.innerHTML="🛒"+(cartCount()?`<span class="cart-count">${cartCount()}</span>`:"")}

/* ---------------- shared cards ---------------- */
const commCard=c=>{const isJ=joined().includes(c.id);return `<article class="card">
 <a href="community.html?id=${c.id}"><img class="thumb" src="${img(c.img)}" alt="${esc(c.name)} community artwork" loading="lazy"></a>
 <div class="card-body">
  <div class="chip-row"><span class="chip violet">${esc(c.cat)}</span><span class="chip coral">🔥 ${c.activity}% active</span></div>
  <h3><a href="community.html?id=${c.id}">${esc(c.name)}</a></h3><p>${esc(c.tagline)}</p>
  <div class="meta-row"><span>👥 ${num(c.members)} members</span><span>💬 ${num(c.posts)} posts</span><span>Since ${c.founded}</span></div>
  <div style="display:flex;gap:8px;margin-top:6px">
   <button class="btn small ${isJ?"ghost":""}" onclick="toggleJoin('${c.id}',this)">${isJ?"✓ Joined":"Join community"}</button>
   <a class="btn ghost small" href="community.html?id=${c.id}">Visit →</a></div>
 </div></article>`};
function toggleJoin(id,btn){if(!requireLogin())return;let j=joined();const c=commById(id);
 if(j.includes(id)){j=j.filter(x=>x!==id);toast(`Left ${c.name}. The door stays open.`)}
 else{j.push(id);toast(`Welcome to ${c.name}! Say hello in the feed.`)}
 store.set("joined",j);
 if(btn){const isJ=j.includes(id);btn.textContent=isJ?"✓ Joined":"Join community";btn.classList.toggle("ghost",isJ)}
 const jc=$("#joinCount");if(jc)jc.textContent=j.length;
 if(location.pathname.endsWith("community.html"))viewCommunity();
 if(location.pathname.endsWith("dashboard.html"))viewDashboard()}
const eventCard=e=>{const left=seatsLeft(e);const mine=rsvps().some(r=>r.eventId===e.id);
 return `<article class="card">
 <a href="event.html?id=${e.id}"><img class="thumb" src="${img(e.img)}" alt="${esc(e.title)}" loading="lazy"></a>
 <div class="card-body">
  <div class="chip-row"><span class="chip">${esc(e.type)}</span><span class="chip teal">${e.price?taka(e.price):"Free entry"}</span>${mine?`<span class="chip coral">✓ You're in</span>`:""}</div>
  <h3><a href="event.html?id=${e.id}">${esc(e.title)}</a></h3>
  <p>${esc(e.desc.slice(0,110))}…</p>
  <div class="meta-row"><span>📅 ${fmtDate(e.date)}</span><span>🕗 ${e.time}</span><span>🎟 ${left>0?left+" seats left":"Full"}</span></div>
  <div style="margin-top:6px"><a class="btn small ${left>0?"":"ghost"}" href="event.html?id=${e.id}">${mine?"View my RSVP":left>0?"RSVP now":"Join waitlist"}</a></div>
 </div></article>`};
const creatorCard=c=>{const fol=follows().includes(c.id);return `<article class="card" style="text-align:center">
 <div class="card-body" style="align-items:center;padding-top:24px">
  <a href="creator.html?id=${c.id}"><img src="${img(c.photo)}" alt="Portrait of ${esc(c.name)}" style="width:96px;height:96px;border-radius:50%;object-fit:cover;border:4px solid var(--amber)"></a>
  <h3><a href="creator.html?id=${c.id}">${esc(c.name)}</a></h3>
  <span class="chip violet">${esc(c.role)}</span>
  <p>${esc(c.bio.slice(0,105))}…</p>
  <div class="meta-row" style="justify-content:center"><span>👥 ${num(c.followers+(fol?1:0))} followers</span><span>🎨 ${c.works} works</span><span>📍 ${esc(c.city)}</span></div>
  <button class="btn small ${fol?"ghost":""}" style="margin-top:8px" onclick="toggleFollow('${c.id}',this)">${fol?"✓ Following":"Follow"}</button>
 </div></article>`};
function toggleFollow(id,btn){if(!requireLogin())return;let f=follows();const c=creatorById(id);
 if(f.includes(id)){f=f.filter(x=>x!==id);toast(`Unfollowed ${c.name}.`)}
 else{f.push(id);toast(`Following ${c.name} — new works will find you first.`)}
 store.set("follows",f);
 if(btn){const on=f.includes(id);btn.textContent=on?"✓ Following":"Follow";btn.classList.toggle("ghost",on)}}
const productCard=p=>`<article class="card">
 <img class="thumb" src="${img(p.img)}" alt="${esc(p.name)}" loading="lazy">
 <div class="card-body">
  <div class="chip-row"><span class="chip">${esc(p.cat)}</span><span class="chip teal">★ ${p.rating} · ${num(p.sold)} sold</span></div>
  <h3>${esc(p.name)}</h3><p>${esc(p.desc)}</p>
  <div style="display:flex;justify-content:space-between;align-items:center;margin-top:auto">
   <span class="price">${taka(p.price)}<span class="old">${taka(p.old)}</span></span>
   <button class="btn small" onclick="addToCart('${p.id}')">Add to cart</button></div>
 </div></article>`;
function postCard(p,showComm=true){const st=postState(p.id);const c=commById(p.comm);
 const comments=[...p.comments.map(([a,t])=>({a,t})),...st.myComments];
 return `<article class="post" id="post-${p.id}">
 <div class="post-head">${avatar(p.author,42)}<div class="who"><b>${esc(p.author)}</b>
  <span>${esc(p.time)}${showComm&&c?` · in <a href="community.html?id=${c.id}" style="color:var(--violet);font-weight:800">${esc(c.name)}</a>`:""}</span></div>
  <span class="chip" style="margin-left:auto">${esc(p.topic)}</span></div>
 <h3>${esc(p.title)}</h3><p>${esc(p.body)}</p>
 <div class="post-actions">
  <button class="act ${st.liked?"on":""}" onclick="likePost('${p.id}')">❤️ ${num(p.likes+st.extraLikes)}</button>
  <button class="act" onclick="toggleComments('${p.id}')">💬 ${comments.length} comments</button>
  <button class="act ${st.saved?"on":""}" onclick="savePost('${p.id}')">${st.saved?"🔖 Saved":"🔖 Save"}</button>
  <button class="act" onclick="sharePost('${p.id}')">↗ Share</button>
 </div>
 <div id="comments-${p.id}" style="display:none">
  ${comments.map(cm=>`<div class="comment">${avatar(cm.a,34)}<div><b style="font-size:.92rem">${esc(cm.a)}</b><p>${esc(cm.t)}</p></div></div>`).join("")||`<p style="color:var(--muted);padding:10px 0">No comments yet — start the discussion.</p>`}
  <form class="comment-form" onsubmit="return addComment(event,'${p.id}')">
   <input class="input" style="border-radius:999px" placeholder="Add your take…" maxlength="280" aria-label="Add a comment">
   <button class="btn small" type="submit">Post</button></form>
 </div></article>`}
function likePost(id){if(!requireLogin())return;const st=postState(id);
 setPostState(id,{liked:!st.liked,extraLikes:st.extraLikes+(st.liked?-1:1)});refreshPost(id)}
function savePost(id){if(!requireLogin())return;const st=postState(id);
 setPostState(id,{saved:!st.saved});toast(st.saved?"Removed from your saved posts.":"Saved — find it in your dashboard.");refreshPost(id)}
function sharePost(id){const url=location.origin+location.pathname+"#post-"+id;
 if(navigator.clipboard)navigator.clipboard.writeText(url).catch(()=>{});
 toast("Link copied — share the fandom love.")}
function toggleComments(id){const el=$("#comments-"+id);if(el)el.style.display=el.style.display==="none"?"block":"none"}
function addComment(ev,id){ev.preventDefault();if(!requireLogin())return false;
 const input=ev.target.querySelector("input");const text=input.value.trim();if(!text)return false;
 const st=postState(id);const u=currentUser();
 setPostState(id,{myComments:[...st.myComments,{a:u.name,t:text}]});
 refreshPost(id,true);toast("Comment posted. The thread thanks you.");return false}
function refreshPost(id,openComments){const p=allPosts().find(x=>x.id===id);const el=$("#post-"+id);
 if(p&&el){el.outerHTML=postCard(p,!location.pathname.endsWith("community.html"));
  if(openComments)toggleComments(id)}}
function pollCard(poll){const my= pollVotes()[poll.id];const total=poll.votes.reduce((a,b)=>a+b,0)+(my!==undefined?1:0);
 return `<div class="side-card" style="margin:0"><h3>🗳 ${esc(poll.q)}</h3>
 ${poll.opts.map((o,i)=>{const v=poll.votes[i]+(my===i?1:0);const pct=Math.round(v/total*100);
  return `<button class="poll-opt ${my===i?"picked":""}" onclick="votePoll('${poll.id}',${i})">
   <span class="bar" style="width:${my!==undefined?pct:0}%"></span>
   <span><span>${esc(o)}${my===i?" ✓":""}</span><span>${my!==undefined?pct+"%":""}</span></span></button>`}).join("")}
 <p style="color:var(--muted);font-size:.87rem">${num(total)} votes${my!==undefined?" · thanks for voting!":" · tap an option to vote"}</p></div>`}
function votePoll(id,i){if(!requireLogin())return;const v=pollVotes();v[id]=i;store.set("pollVotes",v);
 toast("Vote counted. Democracy, but make it fandom.");
 const page=location.pathname.split("/").pop();
 if(page==="index.html"||page===""||page==="quiz.html")route()}

/* ---------------- views: home / communities / community / feed ---------------- */
function viewHome(){const trending=[...COMMUNITIES].sort((a,b)=>b.activity-a.activity).slice(0,3);
 const upcoming=[...EVENTS].sort((a,b)=>a.date.localeCompare(b.date)).slice(0,3);
 const topCreators=[...CREATORS].sort((a,b)=>b.followers-a.followers).slice(0,4);
 render("index.html",`
 <section class="hero"><div class="wrap hero-grid">
  <div><span class="eyebrow">★ 190,000+ fans already home</span>
   <h1>Every fandom deserves <span class="grad-text">its people.</span></h1>
   <p class="lead">FanVerse is the home for the series, bands, games and books you can't stop thinking about — watch parties, theory labs, creator alleys, merch drops and meetups, all organised by community.</p>
   <div class="hero-cta"><a class="btn" href="communities.html">Find your community →</a><a class="btn ghost" href="events.html">Upcoming events</a></div>
   <div class="hero-stats"><div><b>12</b><span>fan universes</span></div><div><b>190k+</b><span>members</span></div><div><b>340+</b><span>events hosted</span></div><div><b>4.9★</b><span>member rating</span></div></div>
  </div>
  <div class="hero-photo"><img src="${img("hero-festival")}" alt="Festival crowd celebrating under streamers and stage lights">
   <div class="sticker s1">🎉 FanVerse Con 2027 — RSVPs open</div>
   <div class="sticker s2">🔥 Starfall finale party: 24 seats left</div></div>
 </div></section>
 <div class="marquee"><div class="marquee-track">${Array(2).fill(COMMUNITIES.map(c=>`<span>★ ${esc(c.name.toUpperCase())}</span>`).join("")).join("")}</div></div>
 <section class="block"><div class="wrap">
  <div class="sec-head"><div><h2>Trending communities</h2><p>The universes with the loudest group-chat energy this week.</p></div>
  <a class="btn ghost small" href="communities.html">All 12 communities →</a></div>
  <div class="grid c3">${trending.map(commCard).join("")}</div>
 </div></section>
 <section class="block"><div class="wrap">
  <div class="sec-head"><div><h2>Live from the feed</h2><p>Theories, fan art and tournament drama — fresh from the communities.</p></div>
  <a class="btn ghost small" href="feed.html">Open the feed →</a></div>
  <div class="grid c2">${SEED_POSTS.slice(0,2).map(p=>postCard(p)).join("")}</div>
 </div></section>
 <section class="block"><div class="wrap">
  <div class="sec-head"><div><h2>Watch parties & events</h2><p>Big screens, quiz nights and a convention that sells out every year.</p></div>
  <a class="btn ghost small" href="events.html">All events →</a></div>
  <div class="grid c3">${upcoming.map(eventCard).join("")}</div>
 </div></section>
 <section class="block"><div class="wrap"><div class="grid c2" style="align-items:start">
  ${pollCard(POLLS[0])}
  <div class="side-card" style="margin:0;background:var(--grad);color:#fff;border:none">
   <h3 style="color:#fff">🏆 The Great Fandom Quiz</h3>
   <p style="color:#ffe9f5">Ten questions across every universe. Perfect scorers join the Legend wall in the dashboard hall of fame.</p>
   <p style="margin:12px 0"><b>${quizScores().length?`Your best: ${Math.max(...quizScores().map(s=>s.score))}/10`:"You haven't played yet — the leaderboard awaits."}</b></p>
   <a class="btn" style="background:#fff;color:var(--plum);box-shadow:none" href="quiz.html">Play the quiz →</a></div>
 </div></div></section>
 <section class="block"><div class="wrap">
  <div class="sec-head"><div><h2>Creators fans follow</h2><p>Fan artists, writers, cosplayers and commentators making the universes bigger.</p></div>
  <a class="btn ghost small" href="creators.html">All creators →</a></div>
  <div class="grid c4">${topCreators.map(creatorCard).join("")}</div>
 </div></section>
 <section class="block"><div class="wrap">
  <div class="sec-head"><div><h2>Loved by loud, proud fans</h2></div></div>
  <div class="grid c4">${TESTIMONIALS.map(t=>`<div class="testi"><div class="stars">★★★★★</div><p>“${esc(t.text)}”</p>
   <div style="display:flex;gap:10px;align-items:center;margin-top:14px">${avatar(t.name,38)}<div><b style="font-size:.94rem">${esc(t.name)}</b><br><span style="color:var(--muted);font-size:.83rem">${esc(t.role)}</span></div></div></div>`).join("")}</div>
  <div class="cta-band"><h2>Your people are already here.</h2>
   <p style="max-width:34rem;margin:0 auto 20px">Join free in a minute, pick your universes, and never watch a finale alone again. Superfan members get early event access and 15% off merch.</p>
   <a class="btn" href="signup.html">Create my free account</a> <a class="btn" href="membership.html" style="margin-left:8px">Compare memberships</a></div>
 </div></section>`)}
let commFilter={q:"",cat:"All",sort:"members",view:"grid"};
function viewCommunities(){render("communities.html",`
 <div class="wrap"><div class="page-head"><span class="eyebrow">12 universes · 190k fans</span>
 <h1>Find your <span class="grad-text">community</span></h1>
 <p>Series, anime, books, gaming, music and sport — every community has its own feed, events, moderators and rituals. Join as many as your heart can hold.</p></div>
 <div class="toolbar" style="margin-top:24px">
  <label class="search-box">🔍<input id="commSearch" placeholder="Search communities… e.g. anime, racing, book club" value="${esc(commFilter.q)}"></label>
  <select class="input" id="commSort" aria-label="Sort communities">
   <option value="members" ${commFilter.sort==="members"?"selected":""}>Most members</option>
   <option value="activity" ${commFilter.sort==="activity"?"selected":""}>Most active</option>
   <option value="posts" ${commFilter.sort==="posts"?"selected":""}>Most posts</option>
   <option value="name" ${commFilter.sort==="name"?"selected":""}>Name A–Z</option></select>
  <div class="view-toggle"><button id="viewGrid" class="${commFilter.view==="grid"?"on":""}">▦ Grid</button><button id="viewList" class="${commFilter.view==="list"?"on":""}">☰ List</button></div>
 </div>
 <div class="filter-pills" id="commCats">${["All",...CATS].map(c=>`<button class="pill ${commFilter.cat===c?"on":""}" data-cat="${esc(c)}">${esc(c)}</button>`).join("")}</div>
 <div id="commResults"></div></div>`);
 const draw=()=>{let list=COMMUNITIES.filter(c=>(commFilter.cat==="All"||c.cat===commFilter.cat)&&
   (c.name+" "+c.cat+" "+c.tagline).toLowerCase().includes(commFilter.q.toLowerCase()));
  list.sort((a,b)=>commFilter.sort==="name"?a.name.localeCompare(b.name):b[commFilter.sort]-a[commFilter.sort]);
  $("#commResults").innerHTML=list.length?
   `<p style="color:var(--muted);font-weight:700;margin-bottom:14px">${list.length} communit${list.length===1?"y":"ies"} found</p>
    <div class="grid ${commFilter.view==="list"?"c2 list-view":"c3"}">${list.map(commCard).join("")}</div>`
   :`<div class="empty"><span class="big">🛸</span>No community matches that search yet.<br>Try another universe — or propose a new one from the contact page.</div>`};
 draw();
 $("#commSearch").oninput=e=>{commFilter.q=e.target.value;draw()};
 $("#commSort").onchange=e=>{commFilter.sort=e.target.value;draw()};
 $$("#commCats .pill").forEach(b=>b.onclick=()=>{commFilter.cat=b.dataset.cat;
  $$("#commCats .pill").forEach(x=>x.classList.toggle("on",x===b));draw()});
 $("#viewGrid").onclick=()=>{commFilter.view="grid";viewCommunities()};
 $("#viewList").onclick=()=>{commFilter.view="list";viewCommunities()}}
function viewCommunity(){const id=new URLSearchParams(location.search).get("id")||"starfall";
 const c=commById(id);if(!c){view404();return}
 const isJ=joined().includes(c.id);
 const posts=allPosts().filter(p=>p.comm===c.id);
 const evs=EVENTS.filter(e=>e.comm===c.id);
 const related=COMMUNITIES.filter(x=>x.cat===c.cat&&x.id!==c.id).slice(0,2);
 document.title=c.name+" Community — FanVerse";
 render("communities.html",`<div class="wrap">
 <div class="detail-hero"><img src="${img(c.img)}" alt="${esc(c.name)} community banner">
  <div class="shade"><div><span class="chip">${esc(c.cat)}</span>
   <h1>${esc(c.name)}</h1><p class="sub">${esc(c.tagline)}</p></div></div></div>
 <div class="layout"><div>
  <div class="side-card"><h3>About this community</h3><p style="color:var(--muted)">${esc(c.about)}</p>
   <div style="display:flex;gap:10px;margin-top:16px;flex-wrap:wrap">
    <button class="btn" onclick="toggleJoin('${c.id}',this)">${isJ?"✓ Joined — tap to leave":"Join this community"}</button>
    <a class="btn ghost" href="events.html">Community events</a></div></div>
  <div class="composer"><h3 style="margin-bottom:10px">✍️ Start a discussion</h3>
   <form onsubmit="return createPost(event,'${c.id}')">
    <div class="field"><input class="input" name="title" placeholder="Post title — make it count" maxlength="110" required></div>
    <div class="field"><textarea class="input" name="body" placeholder="Your theory, review, fan art story or hot take…" maxlength="900" required></textarea></div>
    <div style="display:flex;gap:10px;flex-wrap:wrap">
     <select class="input" name="topic" style="border-radius:999px">${TOPICS.slice(1).map(t=>`<option>${t}</option>`).join("")}</select>
     <button class="btn small" type="submit">Post to ${esc(c.name)}</button></div></form></div>
  <h2 style="margin:8px 0 16px">Community feed</h2>
  <div style="display:grid;gap:18px">${posts.length?posts.map(p=>postCard(p,false)).join(""):`<div class="empty"><span class="big">💬</span>No posts yet — yours could be the first legend of this feed.</div>`}</div>
  ${related.length?`<h2 style="margin:34px 0 16px">Fans also gather in</h2><div class="grid c2">${related.map(commCard).join("")}</div>`:""}
 </div>
 <aside>
  <div class="side-card"><h3>Community stats</h3>
   <div class="kv"><span>Members</span><b>${c.members.toLocaleString("en-IN")}</b></div>
   <div class="kv"><span>Posts</span><b>${c.posts.toLocaleString("en-IN")}</b></div>
   <div class="kv"><span>Activity this week</span><b>🔥 ${c.activity}%</b></div>
   <div class="kv"><span>Founded</span><b>${c.founded}</b></div>
   <div class="kv"><span>Your status</span><b>${isJ?"Member ✓":"Not joined yet"}</b></div></div>
  <div class="side-card"><h3>Moderators</h3>
   ${c.mods.map(([n,r])=>`<div class="member-row">${avatar(n,40)}<div><b style="font-size:.95rem">${esc(n)}</b><span>${esc(r)}</span></div></div>`).join("")}</div>
  <div class="side-card"><h3>House rules</h3><ol class="rules">${c.rules.map(r=>`<li>${esc(r)}</li>`).join("")}</ol></div>
  ${evs.length?`<div class="side-card"><h3>Upcoming here</h3>${evs.map(e=>`<div class="member-row"><span style="font-size:1.3rem">🎟</span><div><a href="event.html?id=${e.id}"><b style="font-size:.94rem">${esc(e.title)}</b></a><span>${fmtDate(e.date)} · ${seatsLeft(e)} seats left</span></div></div>`).join("")}</div>`:""}
 </aside></div></div>`)}
function createPost(ev,commId){ev.preventDefault();if(!requireLogin())return false;
 const f=ev.target;const title=f.title.value.trim(),body=f.body.value.trim();
 if(title.length<6){toast("Give your post a slightly longer title.");return false}
 if(body.length<12){toast("Add a little more to your post — fans love detail.");return false}
 const u=currentUser();
 const post={id:"u"+uid(),comm:commId,author:u.name,title,body,topic:f.topic.value,likes:0,time:"Just now",comments:[]};
 store.set("myPosts",[post,...store.get("myPosts",[])]);
 toast("Posted! Your community can see it now.");
 if(location.pathname.endsWith("community.html"))viewCommunity();else viewFeed();
 return false}
let feedFilter={topic:"All Topics",comm:"all",q:""};
function viewFeed(){render("feed.html",`<div class="wrap">
 <div class="page-head"><span class="eyebrow">Every universe, one stream</span>
 <h1>The discussion <span class="grad-text">feed</span></h1>
 <p>Theories, fan art, recipes and tournament drama from all 12 communities. Like, comment, save — and add your own take.</p></div>
 <div class="toolbar" style="margin-top:24px">
  <label class="search-box">🔍<input id="feedSearch" placeholder="Search posts, authors, topics…" value="${esc(feedFilter.q)}"></label>
  <select class="input" id="feedComm" aria-label="Filter by community">
   <option value="all">All communities</option>
   ${COMMUNITIES.map(c=>`<option value="${c.id}" ${feedFilter.comm===c.id?"selected":""}>${esc(c.name)}</option>`).join("")}</select>
 </div>
 <div class="filter-pills" id="feedTopics">${TOPICS.map(t=>`<button class="pill ${feedFilter.topic===t?"on":""}" data-t="${esc(t)}">${esc(t)}</button>`).join("")}</div>
 <div class="composer"><h3 style="margin-bottom:10px">✍️ Post to a community</h3>
  <form onsubmit="return createPost(event,document.getElementById('postComm').value)">
   <div class="field"><input class="input" name="title" placeholder="Post title" maxlength="110" required></div>
   <div class="field"><textarea class="input" name="body" placeholder="What's the take, theory or triumph?" maxlength="900" required></textarea></div>
   <div style="display:flex;gap:10px;flex-wrap:wrap">
    <select class="input" id="postComm" style="border-radius:999px">${COMMUNITIES.map(c=>`<option value="${c.id}">${esc(c.name)}</option>`).join("")}</select>
    <select class="input" name="topic" style="border-radius:999px">${TOPICS.slice(1).map(t=>`<option>${t}</option>`).join("")}</select>
    <button class="btn small" type="submit">Publish post</button></div></form></div>
 <div id="feedResults" style="display:grid;gap:18px;padding-bottom:20px"></div></div>`);
 const draw=()=>{const list=allPosts().filter(p=>
   (feedFilter.topic==="All Topics"||p.topic===feedFilter.topic)&&
   (feedFilter.comm==="all"||p.comm===feedFilter.comm)&&
   (p.title+" "+p.body+" "+p.author).toLowerCase().includes(feedFilter.q.toLowerCase()));
  $("#feedResults").innerHTML=list.length?list.map(p=>postCard(p)).join("")
   :`<div class="empty"><span class="big">🌌</span>No posts match those filters.<br>Clear the search or start the thread yourself above.</div>`};
 draw();
 $("#feedSearch").oninput=e=>{feedFilter.q=e.target.value;draw()};
 $("#feedComm").onchange=e=>{feedFilter.comm=e.target.value;draw()};
 $$("#feedTopics .pill").forEach(b=>b.onclick=()=>{feedFilter.topic=b.dataset.t;
  $$("#feedTopics .pill").forEach(x=>x.classList.toggle("on",x===b));draw()})}

/* ---------------- views: events / creators / shop / checkout ---------------- */
let eventFilter={q:"",type:"All"};
function viewEvents(){const types=["All",...new Set(EVENTS.map(e=>e.type))];
 render("events.html",`<div class="wrap">
 <div class="page-head"><span class="eyebrow">Watch parties · meetups · convention</span>
 <h1>Events worth <span class="grad-text">leaving home for</span></h1>
 <p>Finale screenings, quiz nights, cook-alongs and FanVerse Con. RSVP reserves your seat instantly — ticketed events accept bKash, Nagad and card.</p></div>
 <div class="toolbar" style="margin-top:24px">
  <label class="search-box">🔍<input id="evSearch" placeholder="Search events, venues, hosts…" value="${esc(eventFilter.q)}"></label></div>
 <div class="filter-pills" id="evTypes">${types.map(t=>`<button class="pill ${eventFilter.type===t?"on":""}" data-t="${esc(t)}">${esc(t)}</button>`).join("")}</div>
 <div id="evResults" style="padding-bottom:20px"></div></div>`);
 const draw=()=>{const list=EVENTS.filter(e=>(eventFilter.type==="All"||e.type===eventFilter.type)&&
   (e.title+" "+e.venue+" "+e.host).toLowerCase().includes(eventFilter.q.toLowerCase()))
   .sort((a,b)=>a.date.localeCompare(b.date));
  $("#evResults").innerHTML=list.length?`<div class="grid c3">${list.map(eventCard).join("")}</div>`
   :`<div class="empty"><span class="big">🎟</span>No events match that search.<br>Try a different type — new events drop every week.</div>`};
 draw();
 $("#evSearch").oninput=e=>{eventFilter.q=e.target.value;draw()};
 $$("#evTypes .pill").forEach(b=>b.onclick=()=>{eventFilter.type=b.dataset.t;
  $$("#evTypes .pill").forEach(x=>x.classList.toggle("on",x===b));draw()})}
function viewEvent(){const id=new URLSearchParams(location.search).get("id");
 const e=eventById(id);if(!e){view404();return}
 const c=commById(e.comm);const left=seatsLeft(e);
 const mine=rsvps().find(r=>r.eventId===e.id);
 document.title=e.title+" — FanVerse";
 render("events.html",`<div class="wrap">
 <div class="detail-hero"><img src="${img(e.img)}" alt="${esc(e.title)}">
  <div class="shade"><div><span class="chip">${esc(e.type)}</span> <span class="chip teal">${e.price?taka(e.price)+" per seat":"Free entry"}</span>
   <h1>${esc(e.title)}</h1><p class="sub">Hosted by ${esc(e.host)} · ${c?esc(c.name):""} community</p></div></div></div>
 <div class="layout"><div>
  <div class="side-card"><h3>About this event</h3><p style="color:var(--muted)">${esc(e.desc)}</p>
   <div style="margin-top:16px">
    <div class="kv"><span>📅 Date</span><b>${fmtDate(e.date)}</b></div>
    <div class="kv"><span>🕗 Starts</span><b>${e.time} (doors 1 hour early)</b></div>
    <div class="kv"><span>📍 Venue</span><b>${esc(e.venue)}</b></div>
    <div class="kv"><span>🎟 Seats</span><b>${left>0?left+" of "+e.seats+" remaining":"Sold out"}</b></div>
    <div class="kv"><span>👥 Community</span><b>${c?`<a href="community.html?id=${c.id}" style="color:var(--violet)">${esc(c.name)}</a>`:"FanVerse"}</b></div>
   </div></div>
  <div class="side-card"><h3>Good to know</h3><ol class="rules">
   <li>Your RSVP name must match the name you give at the door.</li>
   <li>Cancel free of charge up to 24 hours before doors, from your dashboard.</li>
   <li>Costumes welcome at every event. Spoiler etiquette applies everywhere.</li>
   <li>Photos are taken for the Journal — tell the host if you'd rather stay out of frame.</li></ol></div>
 </div>
 <aside><div class="side-card"><h3>${mine?"✓ You're on the list":"Reserve your seat"}</h3>
  ${mine?`<p style="color:var(--muted)">You reserved <b>${mine.seats} seat${mine.seats>1?"s":""}</b> under <b>${esc(mine.name)}</b>${mine.paid?` · paid ${taka(mine.paid)} via ${esc(mine.method)}`:" · free entry"}.</p>
   <p style="margin-top:10px"><span class="chip coral">Booking ref: ${esc(mine.ref)}</span></p>
   <button class="btn ghost" style="width:100%;justify-content:center;margin-top:16px" onclick="cancelRsvp('${e.id}')">Cancel my RSVP</button>
   <a class="btn" style="width:100%;justify-content:center;margin-top:10px" href="dashboard.html">View in dashboard</a>`
  :left>0?`<form onsubmit="return submitRsvp(event,'${e.id}')">
   <div class="field"><label>Your name</label><input class="input" name="name" placeholder="Name for the door list" required value="${esc(currentUser()?.name||"")}"></div>
   <div class="field"><label>Seats</label><select class="input" name="seats" id="rsvpSeats" onchange="updateRsvpTotal('${e.id}')">
     ${[1,2,3,4,5,6].filter(n=>n<=left).map(n=>`<option value="${n}">${n} seat${n>1?"s":""}</option>`).join("")}</select></div>
   ${e.price?`<div class="field"><label>Pay with</label><div class="pay-methods" id="rsvpPay">
     ${["bKash","Nagad","Card"].map((m,i)=>`<button type="button" class="pay-opt ${i===0?"on":""}" data-m="${m}" onclick="pickPay(this)">${m==="Card"?"💳 Card":m==="bKash"?"📱 bKash":"📱 Nagad"}</button>`).join("")}</div>
     <input class="input" name="payref" placeholder="Mobile number / card last 4 digits" required></div>`:""}
   <div class="kv" style="font-size:1.05rem"><span>Total</span><b id="rsvpTotal">${e.price?taka(e.price):"Free"}</b></div>
   <button class="btn" style="width:100%;justify-content:center;margin-top:14px" type="submit">${e.price?"Pay & RSVP":"RSVP — save my seat"}</button>
   <p style="color:var(--muted);font-size:.85rem;text-align:center;margin-top:9px">${membership()!=="fan"?"Your membership early-access window is active.":"Superfan & Legend members RSVP first for sold-out events."}</p></form>`
  :`<p style="color:var(--muted)">This event is sold out. Join the waitlist and we'll message you the moment a seat opens.</p>
   <button class="btn" style="width:100%;justify-content:center;margin-top:14px" onclick="joinWaitlist('${e.id}')">Join the waitlist</button>`}
 </div>
 <div class="side-card"><h3>More events</h3>
  ${EVENTS.filter(x=>x.id!==e.id).slice(0,3).map(x=>`<div class="member-row"><span style="font-size:1.25rem">🎟</span><div><a href="event.html?id=${x.id}"><b style="font-size:.93rem">${esc(x.title)}</b></a><span>${fmtDate(x.date)} · ${x.price?taka(x.price):"Free"}</span></div></div>`).join("")}
 </div></aside></div></div>`)}
function pickPay(btn){btn.parentElement.querySelectorAll(".pay-opt").forEach(b=>b.classList.toggle("on",b===btn))}
function updateRsvpTotal(id){const e=eventById(id);const n=+$("#rsvpSeats").value;
 $("#rsvpTotal").textContent=e.price?taka(e.price*n):"Free"}
function submitRsvp(ev,id){ev.preventDefault();if(!requireLogin())return false;
 const e=eventById(id);const f=ev.target;const seats=+f.seats.value;
 if(seats>seatsLeft(e)){toast("Not enough seats left — try fewer.");return false}
 const method=e.price?(f.querySelector(".pay-opt.on")?.dataset.m||"bKash"):"Free";
 const ref="FV-"+uid().toUpperCase().slice(0,8);
 store.set("rsvps",[...rsvps(),{eventId:id,seats,name:f.name.value.trim(),paid:e.price*seats,method,ref,at:new Date().toISOString()}]);
 toast(`Seat reserved! Booking ref ${ref} — see you at ${e.title.slice(0,34)}…`);
 viewEvent();return false}
function cancelRsvp(id){store.set("rsvps",rsvps().filter(r=>r.eventId!==id));
 toast("RSVP cancelled. Your seat goes to the waitlist — good karma.");viewEvent()}
function joinWaitlist(id){if(!requireLogin())return;
 const w=store.get("waitlist",[]);if(!w.includes(id)){w.push(id);store.set("waitlist",w)}
 toast("You're on the waitlist. We'll shout the moment a seat opens.")}
function viewCreators(){render("creators.html",`<div class="wrap">
 <div class="page-head"><span class="eyebrow">Artists · writers · cosplayers · streamers</span>
 <h1>Fan creators <span class="grad-text">worth following</span></h1>
 <p>The people who make every universe bigger: gouache portraits, 210,000-word fan fiction, light-up courier jackets and commentary that turns kart races into cup finals.</p></div>
 <div class="toolbar" style="margin-top:24px"><label class="search-box">🔍<input id="creatorSearch" placeholder="Search creators, crafts, cities…"></label></div>
 <div id="creatorResults" style="padding-bottom:20px"></div></div>`);
 const draw=q=>{const list=CREATORS.filter(c=>(c.name+" "+c.role+" "+c.city+" "+c.specialties.join(" ")).toLowerCase().includes(q.toLowerCase()));
  $("#creatorResults").innerHTML=list.length?`<div class="grid c4">${list.map(creatorCard).join("")}</div>`
   :`<div class="empty"><span class="big">🎨</span>No creator matches that search yet.</div>`};
 draw("");$("#creatorSearch").oninput=e=>draw(e.target.value)}
function viewCreator(){const id=new URLSearchParams(location.search).get("id");
 const c=creatorById(id);if(!c){view404();return}
 const fol=follows().includes(c.id);const comm=commById(c.comm);
 document.title=c.name+" — Fan Creator on FanVerse";
 render("creators.html",`<div class="wrap">
 <div class="detail-hero"><img src="${img(c.scene)}" alt="${esc(c.name)} at work">
  <div class="shade"><div style="display:flex;gap:18px;align-items:end;flex-wrap:wrap">
   <img src="${img(c.photo)}" alt="Portrait of ${esc(c.name)}" style="width:110px;height:110px;border-radius:50%;object-fit:cover;border:5px solid var(--amber)">
   <div><span class="chip">${esc(c.role)}</span><h1>${esc(c.name)}</h1>
   <p class="sub">📍 ${esc(c.city)} · home community: ${comm?esc(comm.name):""}</p></div></div></div></div>
 <div class="layout"><div>
  <div class="side-card"><h3>About ${esc(c.name.split(" ")[0])}</h3><p style="color:var(--muted)">${esc(c.bio)}</p>
   <div class="chip-row" style="margin-top:14px">${c.specialties.map(s=>`<span class="chip violet">${esc(s)}</span>`).join("")}</div></div>
  <h2 style="margin:6px 0 16px">Recent works & posts</h2>
  <div style="display:grid;gap:18px">${allPosts().filter(p=>p.author===c.name).map(p=>postCard(p)).join("")||
   `<div class="empty"><span class="big">🎨</span>${esc(c.name.split(" ")[0])}'s latest works are showcased in the ${comm?esc(comm.name):""} community feed.</div>`}</div>
 </div>
 <aside><div class="side-card"><h3>Creator stats</h3>
  <div class="kv"><span>Followers</span><b>${(c.followers+(fol?1:0)).toLocaleString("en-IN")}</b></div>
  <div class="kv"><span>Published works</span><b>${c.works}</b></div>
  <div class="kv"><span>Home community</span><b>${comm?`<a href="community.html?id=${comm.id}" style="color:var(--violet)">${esc(comm.name)}</a>`:"—"}</b></div>
  <button class="btn" style="width:100%;justify-content:center;margin-top:16px" onclick="toggleFollow('${c.id}',this);setTimeout(viewCreator,50)">${fol?"✓ Following":"Follow "+esc(c.name.split(" ")[0])}</button>
  <a class="btn ghost" style="width:100%;justify-content:center;margin-top:10px" href="creators.html">All creators</a></div>
 <div class="side-card"><h3>More creators</h3>
  ${CREATORS.filter(x=>x.id!==c.id).slice(0,3).map(x=>`<div class="member-row"><img src="${img(x.photo)}" alt="" style="width:40px;height:40px;border-radius:50%;object-fit:cover"><div><a href="creator.html?id=${x.id}"><b style="font-size:.94rem">${esc(x.name)}</b></a><span>${esc(x.role)}</span></div></div>`).join("")}
 </div></aside></div></div>`)}
let shopFilter={cat:"All",q:"",sort:"popular"};
function viewShop(){const cats=["All",...new Set(PRODUCTS.map(p=>p.cat))];
 render("shop.html",`<div class="wrap">
 <div class="page-head"><span class="eyebrow">Community-designed · designer royalties on every sale</span>
 <h1>The merch <span class="grad-text">shop</span></h1>
 <p>Tees, hoodies, posters, pins and vinyl designed by FanVerse creators. Use code <b>FANVERSE15</b> for 15% off. Delivery ৳60 in Dhaka, free over ৳2,000.</p></div>
 <div class="toolbar" style="margin-top:24px">
  <label class="search-box">🔍<input id="shopSearch" placeholder="Search merch…" value="${esc(shopFilter.q)}"></label>
  <select class="input" id="shopSort" aria-label="Sort products">
   <option value="popular">Most popular</option><option value="priceAsc">Price: low to high</option>
   <option value="priceDesc">Price: high to low</option><option value="rating">Top rated</option></select></div>
 <div class="filter-pills" id="shopCats">${cats.map(c=>`<button class="pill ${shopFilter.cat===c?"on":""}" data-c="${esc(c)}">${esc(c)}</button>`).join("")}</div>
 <div id="shopResults" style="padding-bottom:20px"></div></div>`);
 const draw=()=>{let list=PRODUCTS.filter(p=>(shopFilter.cat==="All"||p.cat===shopFilter.cat)&&
   (p.name+" "+p.desc).toLowerCase().includes(shopFilter.q.toLowerCase()));
  list.sort((a,b)=>shopFilter.sort==="priceAsc"?a.price-b.price:shopFilter.sort==="priceDesc"?b.price-a.price:
   shopFilter.sort==="rating"?b.rating-a.rating:b.sold-a.sold);
  $("#shopResults").innerHTML=list.length?`<div class="grid c3">${list.map(productCard).join("")}</div>`
   :`<div class="empty"><span class="big">🛍</span>Nothing matches that search. The scarf wolf believes in you anyway.</div>`};
 draw();
 $("#shopSearch").oninput=e=>{shopFilter.q=e.target.value;draw()};
 $("#shopSort").onchange=e=>{shopFilter.sort=e.target.value;draw()};
 $$("#shopCats .pill").forEach(b=>b.onclick=()=>{shopFilter.cat=b.dataset.c;
  $$("#shopCats .pill").forEach(x=>x.classList.toggle("on",x===b));draw()})}
function viewCheckout(){const {items,sub,promo,ship,total}=cartTotals();const u=currentUser();
 if(!items.length){render("shop.html",`<div class="wrap"><div class="page-head"><h1>Checkout</h1></div>
  <div class="empty" style="margin:30px 0 50px"><span class="big">🎒</span>Your cart is empty, so there's nothing to check out yet.<br><br>
  <a class="btn" href="shop.html">Browse the merch shop</a></div></div>`);return}
 render("shop.html",`<div class="wrap">
 <div class="page-head"><span class="eyebrow">Almost yours</span><h1>Checkout</h1>
 <p>Pay with bKash, Nagad or card. Orders ship within 2 working days from Dhaka.</p></div>
 <div class="layout" style="margin-top:24px"><div>
  <form id="checkoutForm" onsubmit="return submitOrder(event)">
   <div class="side-card"><h3>Delivery details</h3>
    <div class="field" id="f-name"><label>Full name</label><input class="input" name="name" value="${esc(u?.name||"")}" placeholder="Your name"><p class="err">Please enter your name.</p></div>
    <div class="field" id="f-phone"><label>Mobile number</label><input class="input" name="phone" placeholder="01XXXXXXXXX"><p class="err">Enter a valid Bangladeshi mobile number (11 digits).</p></div>
    <div class="field" id="f-address"><label>Delivery address</label><textarea class="input" name="address" placeholder="House, road, area, city"></textarea><p class="err">Please enter your delivery address.</p></div>
    <div class="field"><label>Delivery zone</label><select class="input" name="zone" id="zoneSel" onchange="updateZone()">
     <option value="60">Inside Dhaka — ৳60</option><option value="120">Outside Dhaka — ৳120</option></select></div></div>
   <div class="side-card"><h3>Payment</h3>
    <div class="pay-methods" id="payMethods">
     ${["bKash","Nagad","Card"].map((m,i)=>`<button type="button" class="pay-opt ${i===0?"on":""}" data-m="${m}" onclick="pickPay(this)">${m==="Card"?"💳 Card":m==="bKash"?"📱 bKash":"📱 Nagad"}</button>`).join("")}</div>
    <div class="field" id="f-payref"><label>Payment number / card last 4</label><input class="input" name="payref" placeholder="01XXXXXXXXX or last 4 digits"><p class="err">Enter the number you're paying from.</p></div>
    <p style="color:var(--muted);font-size:.88rem">You'll get a payment request on that number. Your order is confirmed once payment lands — usually within minutes.</p></div>
   <button class="btn" style="width:100%;justify-content:center" type="submit">Place order · <span id="orderTotalBtn">${taka(total)}</span></button>
  </form></div>
 <aside><div class="side-card"><h3>Order summary</h3>
  ${items.map(i=>`<div class="cart-row"><img src="${img(i.img)}" alt=""><div style="flex:1"><b style="font-size:.92rem">${esc(i.name)}</b>
   <div style="color:var(--muted);font-size:.87rem">${taka(i.price)} × ${i.qty}</div></div><b>${taka(i.price*i.qty)}</b></div>`).join("")}
  <div class="kv"><span>Subtotal</span><b>${taka(sub)}</b></div>
  ${promo?`<div class="kv"><span>Promo FANVERSE15</span><b style="color:var(--teal)">−${taka(promo)}</b></div>`:""}
  <div class="kv"><span>Delivery</span><b id="shipVal">${ship?taka(ship):"Free"}</b></div>
  <div class="kv" style="font-size:1.1rem"><span>Total</span><b id="grandTotal">${taka(total)}</b></div>
  <a class="btn ghost small" style="margin-top:12px" href="shop.html">← Keep shopping</a></div></aside>
 </div></div>`)}
function updateZone(){const {sub,promo}=cartTotals();const zone=+$("#zoneSel").value;
 const ship=sub-promo>=2000?0:zone;const total=sub-promo+ship;
 $("#shipVal").textContent=ship?taka(ship):"Free";
 $("#grandTotal").textContent=taka(total);$("#orderTotalBtn").textContent=taka(total)}
function submitOrder(ev){ev.preventDefault();if(!requireLogin("checkout.html"))return false;
 const f=ev.target;let ok=true;
 const check=(id,valid)=>{$("#f-"+id).classList.toggle("invalid",!valid);if(!valid)ok=false};
 check("name",f.name.value.trim().length>=3);
 check("phone",/^01[3-9]\d{8}$/.test(f.phone.value.trim()));
 check("address",f.address.value.trim().length>=10);
 check("payref",f.payref.value.trim().length>=4);
 if(!ok){toast("A few fields need attention — they're marked in coral.");return false}
 const {items,sub,promo}=cartTotals();const zone=+f.zone.value;
 const ship=sub-promo>=2000?0:zone;const total=sub-promo+ship;
 const method=f.querySelector(".pay-opt.on")?.dataset.m||"bKash";
 const order={id:"FV-ORD-"+uid().toUpperCase().slice(0,8),items:items.map(i=>({name:i.name,qty:i.qty,price:i.price})),
  total,method,name:f.name.value.trim(),phone:f.phone.value.trim(),address:f.address.value.trim(),
  status:"Confirmed — packing",at:new Date().toISOString()};
 store.set("orders",[order,...orders()]);store.set("cart",[]);store.set("promo","");
 openModal(`<div style="text-align:center"><div style="font-size:3rem">🎉</div>
  <h2 style="margin:8px 0">Order confirmed!</h2>
  <p style="color:var(--muted)">Order <b>${order.id}</b> · ${taka(total)} via ${esc(method)}.<br>
  We'll ship to ${esc(order.address)} within 2 working days and message ${esc(order.phone)} with tracking.</p>
  <div style="display:flex;gap:10px;justify-content:center;margin-top:20px;flex-wrap:wrap">
   <a class="btn" href="dashboard.html">Track in dashboard</a>
   <button class="btn ghost" onclick="closeModal();location.href='shop.html'">Keep shopping</button></div></div>`);
 refreshCartBadge();return false}

/* ---------------- views: membership / quiz / blog / info ---------------- */
function viewMembership(){const cur=membership();
 render("membership.html",`<div class="wrap">
 <div class="page-head" style="text-align:center"><span class="eyebrow">Cancel anytime · badges stay forever</span>
 <h1>Membership for every <span class="grad-text">level of loud</span></h1>
 <p style="margin:8px auto 0">Free forever for the essentials. Superfan and Legend add early event access, merch discounts and convention perks.</p></div>
 <div class="grid c3" style="margin:34px 0 10px">${TIERS.map(t=>`<article class="card tier ${t.pop?"pop":""}">
  ${t.pop?`<span class="pop-tag">MOST POPULAR</span>`:""}
  <div class="card-body" style="padding:26px">
   <span class="chip ${t.id==="fan"?"teal":t.id==="superfan"?"violet":"coral"}">${t.id==="fan"?"★":t.id==="superfan"?"★★":"★★★"} ${t.name}</span>
   <div style="margin-top:8px"><span class="price" style="font-size:2.1rem">${t.price?taka(t.price):"Free"}</span>
   <span style="color:var(--muted);font-weight:700">${t.price?" / month":" forever"}</span></div>
   <p>${esc(t.tagline)}</p>
   <ul>${t.features.map(f=>`<li>${esc(f)}</li>`).join("")}</ul>
   ${cur===t.id?`<button class="btn ghost" disabled>✓ Your current plan</button>`
    :`<button class="btn" onclick="joinTier('${t.id}')">${t.price?"Upgrade to "+t.name:"Switch to Fan"}</button>`}
  </div></article>`).join("")}</div>
 <div class="grid c2" style="margin:26px 0 30px;align-items:start">
  <div class="side-card" style="margin:0"><h3>How payment works</h3>
   <p style="color:var(--muted)">Paid tiers are billed monthly by bKash, Nagad or card. We send a payment request on your chosen number each month — no surprise charges, and cancelling takes one tap in your dashboard. Your plan stays active until the end of the paid month.</p></div>
  <div class="side-card" style="margin:0"><h3>Student & team pricing</h3>
   <p style="color:var(--muted)">Students get Superfan at ৳149/month with a valid student ID, and fan clubs of 10+ members get Legend features for the whole crew. Message us from the contact page and we'll set it up within a day.</p></div>
 </div></div>`)}
function joinTier(id){if(!requireLogin("membership.html"))return;
 const t=TIERS.find(x=>x.id===id);
 if(!t.price){store.set("membership","fan");toast("You're on the free Fan plan. Welcome home.");viewMembership();return}
 openModal(`<h2 style="margin-bottom:6px">Upgrade to ${t.name}</h2>
  <p style="color:var(--muted);margin-bottom:16px">${taka(t.price)}/month · cancel anytime · badge activates instantly.</p>
  <form onsubmit="return confirmTier(event,'${id}')">
   <div class="pay-methods">${["bKash","Nagad","Card"].map((m,i)=>`<button type="button" class="pay-opt ${i===0?"on":""}" data-m="${m}" onclick="pickPay(this)">${m==="Card"?"💳 Card":"📱 "+m}</button>`).join("")}</div>
   <div class="field"><label>Payment number / card last 4</label><input class="input" name="payref" placeholder="01XXXXXXXXX" required></div>
   <button class="btn" style="width:100%;justify-content:center" type="submit">Pay ${taka(t.price)} & upgrade</button>
   <button class="btn ghost" style="width:100%;justify-content:center;margin-top:9px" type="button" onclick="closeModal()">Maybe later</button>
  </form>`)}
function confirmTier(ev,id){ev.preventDefault();const t=TIERS.find(x=>x.id===id);
 const method=ev.target.querySelector(".pay-opt.on")?.dataset.m||"bKash";
 store.set("membership",id);
 store.set("membershipLog",[...store.get("membershipLog",[]),{tier:id,price:t.price,method,at:new Date().toISOString()}]);
 closeModal();toast(`Welcome to ${t.name}! Your badge is live and early access is on.`);
 viewMembership();return false}
let quizState=null;
function viewQuiz(){const scores=quizScores();
 render("quiz.html",`<div class="wrap">
 <div class="page-head"><span class="eyebrow">Trivia · polls · bragging rights</span>
 <h1>Quiz & <span class="grad-text">poll hub</span></h1>
 <p>Ten questions across every universe, plus the polls that decide merch drops and convention stages. Scores save to your dashboard.</p></div>
 <div class="layout" style="margin-top:26px"><div>
  <div class="side-card" id="quizBox"></div>
  <h2 style="margin:26px 0 16px">Community polls</h2>
  <div style="display:grid;gap:18px">${POLLS.slice(1).map(pollCard).join("")}</div>
 </div>
 <aside>${pollCard(POLLS[0])}
  <div class="side-card" style="margin-top:18px"><h3>🏆 Quiz leaderboard</h3>
   ${[["Nusrat Jahan",10],["Diego Fuentes",9],["Priya Nair",9],["Kenji Watanabe",8],["Mei Lin Tan",8]].map(([n,s],i)=>
    `<div class="member-row">${avatar(n,36)}<div style="flex:1"><b style="font-size:.94rem">${i+1}. ${n}</b><span>Best score</span></div><b>${s}/10</b></div>`).join("")}
   ${scores.length?`<div class="kv"><span>Your best</span><b>${Math.max(...scores.map(s=>s.score))}/10</b></div>
   <div class="kv"><span>Attempts</span><b>${scores.length}</b></div>`:`<p style="color:var(--muted);font-size:.92rem;margin-top:8px">Play once and your best score joins this board.</p>`}
  </div></aside></div></div>`);
 drawQuizStart()}
function drawQuizStart(){const box=$("#quizBox");if(!box)return;
 box.innerHTML=`<h3 style="font-size:1.3rem">★ The Great Fandom Quiz</h3>
 <p style="color:var(--muted);margin:8px 0 16px">Ten questions, one per universe family. No timer, no mercy — the Ashen Crown question has ended friendships.</p>
 <button class="btn" onclick="startQuiz()">Start the quiz →</button>`}
function startQuiz(){if(!requireLogin("quiz.html"))return;
 quizState={i:0,score:0,answered:false};drawQuizQ()}
function drawQuizQ(){const box=$("#quizBox");const {i,score}=quizState;const q=QUIZ[i];
 box.innerHTML=`<div style="display:flex;justify-content:space-between;font-weight:800;margin-bottom:10px">
  <span>Question ${i+1} of ${QUIZ.length}</span><span>Score: ${score}</span></div>
 <div class="progress"><i style="width:${i/QUIZ.length*100}%"></i></div>
 <h3 style="font-size:1.22rem;margin-bottom:16px">${esc(q.q)}</h3>
 <div id="quizOpts">${q.opts.map((o,j)=>`<button class="quiz-opt" onclick="answerQuiz(${j},this)">${"ABCD"[j]}. ${esc(o)}</button>`).join("")}</div>
 <div id="quizWhy"></div>`}
function answerQuiz(j,btn){if(quizState.answered)return;quizState.answered=true;
 const q=QUIZ[quizState.i];const right=j===q.a;if(right)quizState.score++;
 $$("#quizOpts .quiz-opt").forEach((b,k)=>{b.disabled=true;
  if(k===q.a)b.classList.add("right");else if(k===j)b.classList.add("wrong")});
 $("#quizWhy").innerHTML=`<p style="margin:6px 0 14px;color:var(--muted)"><b style="color:${right?"var(--teal)":"var(--coral)"}">${right?"Correct! ★":"Not quite."}</b> ${esc(q.why)}</p>
 <button class="btn" onclick="nextQuiz()">${quizState.i+1<QUIZ.length?"Next question →":"See my result"}</button>`}
function nextQuiz(){quizState.i++;quizState.answered=false;
 if(quizState.i<QUIZ.length){drawQuizQ();return}
 const score=quizState.score;
 store.set("quizScores",[...quizScores(),{score,at:new Date().toISOString()}]);
 const verdict=score===10?"Legend status. The wall of fame has your name on it.":
  score>=8?"Superfan brain confirmed. The theory lab wants you.":
  score>=5?"Solid fan knowledge — a few universes left to conquer.":
  "Every legend starts somewhere. The communities will happily educate you.";
 $("#quizBox").innerHTML=`<div style="text-align:center;padding:10px 0">
  <div style="font-size:3rem">${score>=8?"🏆":score>=5?"★":"🌱"}</div>
  <h3 style="font-size:1.7rem;margin:8px 0">You scored ${score}/10</h3>
  <p style="color:var(--muted);max-width:26rem;margin:0 auto 18px">${verdict}</p>
  <button class="btn" onclick="startQuiz()">Play again</button>
  <a class="btn ghost" href="dashboard.html" style="margin-left:8px">See score history</a></div>`;
 toast(`Quiz complete: ${score}/10 — saved to your dashboard.`)}
function viewBlog(){render("blog.html",`<div class="wrap">
 <div class="page-head"><span class="eyebrow">News · recaps · spotlights</span>
 <h1>The FanVerse <span class="grad-text">Journal</span></h1>
 <p>Convention recaps, creator spotlights, hosting guides and the ongoing mythology of a golden teapot.</p></div>
 <div class="grid c3" style="margin:30px 0 24px">${ARTICLES.map(a=>`<article class="card">
  <a href="article.html?id=${a.id}"><img class="thumb" src="${img(a.img)}" alt="${esc(a.title)}" loading="lazy"></a>
  <div class="card-body"><div class="chip-row"><span class="chip violet">${esc(a.cat)}</span><span class="chip">${a.read}</span></div>
  <h3><a href="article.html?id=${a.id}">${esc(a.title)}</a></h3>
  <p>${esc(a.body[0].slice(0,120))}…</p>
  <div class="meta-row"><span>✍️ ${esc(a.author)}</span><span>${a.date}</span></div>
  <a class="btn ghost small" style="align-self:flex-start;margin-top:6px" href="article.html?id=${a.id}">Read story →</a></div></article>`).join("")}</div></div>`)}
function viewArticle(){const id=new URLSearchParams(location.search).get("id");
 const a=ARTICLES.find(x=>x.id===id);if(!a){view404();return}
 document.title=a.title+" — FanVerse Journal";
 render("blog.html",`<div class="wrap"><article class="article-body">
 <div class="page-head" style="padding-top:34px"><span class="chip violet">${esc(a.cat)}</span>
 <h1 style="margin-top:12px">${esc(a.title)}</h1>
 <p>✍️ ${esc(a.author)} · ${a.date} · ${a.read}</p></div>
 <img src="${img(a.img)}" alt="${esc(a.title)}">
 ${a.body.map((p,i)=>i===1?`<h2>The heart of it</h2><p>${esc(p)}</p>`:`<p>${esc(p)}</p>`).join("")}
 <div class="side-card" style="margin-top:26px"><h3>Enjoyed this story?</h3>
  <p style="color:var(--muted)">The fan letter rounds up the week's best posts, events and merch drops every Friday.</p>
  <form class="news-form" style="max-width:420px" onsubmit="return subscribeInline(event)">
   <input type="email" placeholder="Your email" aria-label="Email" style="background:var(--card);color:var(--ink);border-color:var(--line)">
   <button class="btn small" type="submit">Subscribe</button></form></div>
 <h2 style="margin:30px 0 16px">More from the Journal</h2>
 <div class="grid c2">${ARTICLES.filter(x=>x.id!==a.id).slice(0,2).map(x=>`<article class="card">
  <a href="article.html?id=${x.id}"><img class="thumb" src="${img(x.img)}" alt="" loading="lazy"></a>
  <div class="card-body"><span class="chip violet">${esc(x.cat)}</span>
  <h3><a href="article.html?id=${x.id}">${esc(x.title)}</a></h3>
  <div class="meta-row"><span>${x.date}</span><span>${x.read}</span></div></div></article>`).join("")}</div>
 </article></div>`)}
function subscribeInline(ev){ev.preventDefault();const em=ev.target.querySelector("input").value.trim();
 if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em)){toast("That email looks off — check it and try again.");return false}
 const list=store.get("newsletter",[]);if(!list.includes(em))list.push(em);store.set("newsletter",list);
 ev.target.reset();toast("Subscribed! See you Friday.");return false}
function viewAbout(){render("about.html",`<div class="wrap">
 <div class="page-head"><span class="eyebrow">Since 2019 · Dhanmondi, Dhaka</span>
 <h1>Built by fans who got <span class="grad-text">tired of watching alone</span></h1>
 <p>FanVerse started as a twelve-person watch-party group in a Dhanmondi living room. The finale ended, nobody wanted to leave, and someone said: imagine this, but for every fandom, organised. So we built it.</p></div>
 <img src="${img("hero-festival")}" alt="Fans celebrating together at a festival" style="border-radius:26px;margin:28px 0;aspect-ratio:21/9;object-fit:cover;width:100%">
 <div class="stat-grid">
  <div class="stat"><b>190k+</b><span>members worldwide</span></div>
  <div class="stat"><b>12</b><span>fan universes</span></div>
  <div class="stat"><b>340+</b><span>events hosted</span></div>
  <div class="stat"><b>14</b><span>cities with meetups</span></div></div>
 <div class="grid c2" style="align-items:start;padding-bottom:14px">
  <div class="side-card" style="margin:0"><h3>What we believe</h3><ol class="rules">
   <li><b>Fandom is a place, not a feed.</b> Communities have moderators, rituals and house rules — not just posts.</li>
   <li><b>Creators get paid.</b> Merch designers earn royalties; creator alley is free for fan artists.</li>
   <li><b>Kindness is infrastructure.</b> Spoiler tags and credited art are enforced like safety rails, because they are.</li>
   <li><b>Original universes, real friendships.</b> Our worlds are invented; the people are gloriously real.</li></ol></div>
  <div class="side-card" style="margin:0"><h3>The team</h3>
   ${[["Nusrat Jahan","Community director"],["Arif Chowdhury","Events & tournaments"],["Mei Lin Tan","Creator partnerships"],["Diego Fuentes","Broadcast & quiz nights"]].map(([n,r])=>
   `<div class="member-row">${avatar(n,42)}<div><b style="font-size:.96rem">${n}</b><span>${r}</span></div></div>`).join("")}
   <a class="btn" style="margin-top:14px" href="contact.html">Work with us →</a></div>
 </div>
 <div class="cta-band"><h2>Come find your people.</h2>
 <p style="max-width:32rem;margin:0 auto 20px">Free to join, twelve universes deep, and the kettle is always on in the Paper Moons café thread.</p>
 <a class="btn" href="signup.html">Join FanVerse free</a></div></div>`)}
function viewContact(){render("contact.html",`<div class="wrap">
 <div class="page-head"><span class="eyebrow">Replies within one working day</span>
 <h1>Talk to the <span class="grad-text">FanVerse team</span></h1>
 <p>Events, partnerships, moderation appeals, order help or a new community proposal — this inbox reaches a human.</p></div>
 <div class="layout" style="margin-top:26px"><div>
  <form class="side-card" onsubmit="return submitContact(event)">
   <div class="field" id="c-name"><label>Your name</label><input class="input" name="name" placeholder="Full name" value="${esc(currentUser()?.name||"")}"><p class="err">Please enter your name.</p></div>
   <div class="field" id="c-email"><label>Email</label><input class="input" name="email" placeholder="you@example.com" value="${esc(currentUser()?.email||"")}"><p class="err">Enter a valid email so we can reply.</p></div>
   <div class="field"><label>Topic</label><select class="input" name="topic">
    <option>General question</option><option>Events & RSVPs</option><option>Merch order help</option>
    <option>Membership & billing</option><option>Moderation appeal</option><option>New community proposal</option>
    <option>Partnerships & press</option></select></div>
   <div class="field" id="c-msg"><label>Message</label><textarea class="input" name="message" rows="5" placeholder="Tell us everything — order numbers and event names help us move faster."></textarea><p class="err">Please write a message (at least 20 characters).</p></div>
   <button class="btn" type="submit">Send message →</button></form></div>
 <aside>
  <div class="side-card"><h3>Visit us</h3>
   <div class="kv"><span>📍 FanVerse Hall</span><b>Road 7, Dhanmondi, Dhaka</b></div>
   <div class="kv"><span>🕗 Office hours</span><b>Sat–Thu, 10 AM – 8 PM</b></div>
   <div class="kv"><span>✉️ Email</span><b>hello@fanverse.example</b></div>
   <div class="kv"><span>📞 Phone</span><b>+880 1XXX-XXXXXX</b></div></div>
  <div class="side-card"><h3>Quick answers</h3>
   <p style="color:var(--muted)">Delivery times, refunds, membership cancellation and community rules are covered in the FAQ.</p>
   <a class="btn ghost small" style="margin-top:12px" href="faq.html">Read the FAQ →</a></div>
 </aside></div></div>`)}
function submitContact(ev){ev.preventDefault();const f=ev.target;let ok=true;
 const check=(id,valid)=>{$("#c-"+id).classList.toggle("invalid",!valid);if(!valid)ok=false};
 check("name",f.name.value.trim().length>=3);
 check("email",/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.value.trim()));
 check("msg",f.message.value.trim().length>=20);
 if(!ok){toast("A few fields need attention before sending.");return false}
 store.set("contactMsgs",[...store.get("contactMsgs",[]),
  {name:f.name.value.trim(),email:f.email.value.trim(),topic:f.topic.value,message:f.message.value.trim(),at:new Date().toISOString()}]);
 f.reset();toast("Message sent! We reply within one working day.");return false}
function viewFaq(){render("faq.html",`<div class="wrap">
 <div class="page-head"><span class="eyebrow">Good questions, straight answers</span>
 <h1>Frequently asked <span class="grad-text">questions</span></h1>
 <p>Membership, events, merch delivery and the house rules that keep every universe friendly.</p></div>
 <div style="max-width:820px;margin:30px auto 30px">
 ${FAQS.map((f,i)=>`<div class="faq-item ${i===0?"open":""}">
  <button class="faq-q" onclick="this.parentElement.classList.toggle('open')">${esc(f.q)}<span>▾</span></button>
  <div class="faq-a">${esc(f.a)}</div></div>`).join("")}
 <div class="empty" style="margin-top:22px"><span class="big">💌</span>Still curious about something?<br><br>
 <a class="btn" href="contact.html">Message the team</a></div></div></div>`)}

/* ---------------- views: auth / dashboard / 404 ---------------- */
function authShell(title,sub,formHtml,alt){render("",`<div class="wrap"><div class="auth-wrap">
 <div style="text-align:center;margin-bottom:14px"><span class="logo-badge" style="display:inline-grid;width:52px;height:52px;font-size:1.5rem">★</span></div>
 <h1 style="text-align:center">${title}</h1><p class="sub" style="text-align:center">${sub}</p>
 ${formHtml}<p class="auth-alt">${alt}</p></div></div>`)}
function viewLogin(){if(currentUser()){location.href="dashboard.html";return}
 const next=new URLSearchParams(location.search).get("next")||"dashboard.html";
 authShell("Welcome back, fan","Log in to your communities, RSVPs and saved posts.",`
 <form onsubmit="return submitLogin(event,'${esc(next)}')">
  <div class="field" id="l-email"><label>Email</label><input class="input" name="email" type="email" placeholder="you@example.com" autocomplete="email"><p class="err">Enter a valid email address.</p></div>
  <div class="field" id="l-pass"><label>Password</label><input class="input" name="password" type="password" placeholder="Your password" autocomplete="current-password"><p class="err">Enter your password.</p></div>
  <p id="loginError" style="color:var(--coral);font-weight:800;display:none;margin-bottom:12px"></p>
  <button class="btn" style="width:100%;justify-content:center" type="submit">Log in →</button>
  <p style="text-align:right;margin-top:12px"><a href="forgot.html" style="color:var(--violet);font-weight:800">Forgot password?</a></p>
 </form>`,`New to FanVerse? <a href="signup.html">Create a free account</a>`)}
function submitLogin(ev,next){ev.preventDefault();const f=ev.target;
 const email=f.email.value.trim().toLowerCase(),pw=f.password.value;
 $("#l-email").classList.toggle("invalid",!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email));
 $("#l-pass").classList.toggle("invalid",!pw);
 if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)||!pw)return false;
 const u=users().find(x=>x.email===email);
 const err=$("#loginError");
 if(!u){err.textContent="No account with that email yet — create one free below.";err.style.display="block";return false}
 if(hashPw(pw,u.salt)!==u.passHash){err.textContent="That password doesn't match. Try again or reset it.";err.style.display="block";return false}
 store.set("session",email);toast(`Welcome back, ${u.name.split(" ")[0]}! Your fandom missed you.`);
 location.href=next;return false}
function viewSignup(){if(currentUser()){location.href="dashboard.html";return}
 authShell("Join FanVerse free","One account for every universe. Pick your communities next.",`
 <form onsubmit="return submitSignup(event)">
  <div class="field" id="s-name"><label>Display name</label><input class="input" name="name" placeholder="What should fans call you?" autocomplete="name"><p class="err">Please enter a display name (at least 3 characters).</p></div>
  <div class="field" id="s-email"><label>Email</label><input class="input" name="email" type="email" placeholder="you@example.com" autocomplete="email"><p class="err">Enter a valid email address.</p></div>
  <div class="field" id="s-pass"><label>Password</label><input class="input" name="password" type="password" placeholder="At least 8 characters" autocomplete="new-password"><p class="err">Use at least 8 characters.</p></div>
  <div class="field" id="s-pass2"><label>Confirm password</label><input class="input" name="password2" type="password" placeholder="Same password again" autocomplete="new-password"><p class="err">Passwords don't match.</p></div>
  <div class="field"><label>Your first universe (optional)</label><select class="input" name="firstComm">
   <option value="">Decide later</option>${COMMUNITIES.map(c=>`<option value="${c.id}">${esc(c.name)}</option>`).join("")}</select></div>
  <p id="signupError" style="color:var(--coral);font-weight:800;display:none;margin-bottom:12px"></p>
  <button class="btn" style="width:100%;justify-content:center" type="submit">Create my account ★</button>
  <p style="color:var(--muted);font-size:.86rem;text-align:center;margin-top:12px">By joining you agree to the community charter: spoiler tags, credited art, kindness first.</p>
 </form>`,`Already a member? <a href="login.html">Log in</a>`)}
function submitSignup(ev){ev.preventDefault();const f=ev.target;
 const name=f.name.value.trim(),email=f.email.value.trim().toLowerCase();
 const pw=f.password.value,pw2=f.password2.value;let ok=true;
 const check=(id,valid)=>{$("#s-"+id).classList.toggle("invalid",!valid);if(!valid)ok=false};
 check("name",name.length>=3);
 check("email",/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email));
 check("pass",pw.length>=8);check("pass2",pw===pw2&&pw2.length>0);
 if(!ok)return false;
 if(users().some(u=>u.email===email)){const e=$("#signupError");
  e.textContent="That email already has an account — log in instead.";e.style.display="block";return false}
 const salt=uid()+uid();
 store.set("users",[...users(),{name,email,salt,passHash:hashPw(pw,salt),joinedAt:new Date().toISOString()}]);
 store.set("session",email);
 if(f.firstComm.value){const j=joined();if(!j.includes(f.firstComm.value)){j.push(f.firstComm.value);store.set("joined",j)}}
 toast(`Welcome to FanVerse, ${name.split(" ")[0]}! Pick your universes and say hello.`);
 location.href="communities.html";return false}
function viewForgot(){authShell("Reset your password","Enter your account email and choose a new password.",`
 <form onsubmit="return submitForgot(event)">
  <div class="field" id="fp-email"><label>Account email</label><input class="input" name="email" type="email" placeholder="you@example.com"><p class="err">Enter a valid email address.</p></div>
  <div class="field" id="fp-pass"><label>New password</label><input class="input" name="password" type="password" placeholder="At least 8 characters" autocomplete="new-password"><p class="err">Use at least 8 characters.</p></div>
  <p id="forgotMsg" style="font-weight:800;display:none;margin-bottom:12px"></p>
  <button class="btn" style="width:100%;justify-content:center" type="submit">Set new password</button>
 </form>`,`Remembered it after all? <a href="login.html">Log in</a>`)}
function submitForgot(ev){ev.preventDefault();const f=ev.target;
 const email=f.email.value.trim().toLowerCase(),pw=f.password.value;
 $("#fp-email").classList.toggle("invalid",!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email));
 $("#fp-pass").classList.toggle("invalid",pw.length<8);
 if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)||pw.length<8)return false;
 const all=users();const u=all.find(x=>x.email===email);const msg=$("#forgotMsg");
 if(!u){msg.style.color="var(--coral)";msg.textContent="No account with that email. Check the spelling or create a free account.";msg.style.display="block";return false}
 u.salt=uid()+uid();u.passHash=hashPw(pw,u.salt);store.set("users",all);
 msg.style.color="var(--teal)";msg.textContent="Password updated. Log in with your new password.";msg.style.display="block";
 toast("Password reset complete.");setTimeout(()=>location.href="login.html",1200);return false}
let dashTab="overview";
function viewDashboard(){const u=currentUser();
 if(!u){location.href="login.html?next=dashboard.html";return}
 const tier=TIERS.find(t=>t.id===membership());
 const myComms=COMMUNITIES.filter(c=>joined().includes(c.id));
 const myPosts=store.get("myPosts",[]);
 const saved=allPosts().filter(p=>postState(p.id).saved);
 const myRsvps=rsvps().map(r=>({...r,ev:eventById(r.eventId)})).filter(r=>r.ev);
 const myOrders=orders();const scores=quizScores();
 const tabs=[["overview","Overview"],["communities","My communities"],["posts","My posts"],["events","My RSVPs"],["orders","Orders"],["saved","Saved"],["settings","Profile & settings"]];
 let body="";
 if(dashTab==="overview"){body=`
  <div class="stat-grid">
   <div class="stat"><b>${myComms.length}</b><span>communities joined</span></div>
   <div class="stat"><b>${myPosts.length}</b><span>posts published</span></div>
   <div class="stat"><b>${myRsvps.length}</b><span>event RSVPs</span></div>
   <div class="stat"><b>${scores.length?Math.max(...scores.map(s=>s.score))+"/10":"—"}</b><span>best quiz score</span></div></div>
  <div class="grid c2" style="align-items:start">
   <div class="side-card" style="margin:0"><h3>Your next events</h3>
    ${myRsvps.length?myRsvps.slice(0,3).map(r=>`<div class="member-row"><span style="font-size:1.25rem">🎟</span><div><a href="event.html?id=${r.ev.id}"><b style="font-size:.94rem">${esc(r.ev.title)}</b></a><span>${fmtDate(r.ev.date)} · ${r.seats} seat${r.seats>1?"s":""} · ref ${esc(r.ref)}</span></div></div>`).join("")
    :`<p style="color:var(--muted)">No RSVPs yet. The finale watch party is filling fast.</p><a class="btn small" style="margin-top:12px" href="events.html">Browse events</a>`}</div>
   <div class="side-card" style="margin:0"><h3>Membership</h3>
    <p style="color:var(--muted)">You're on the <b>${tier.name}</b> plan${tier.price?` (${taka(tier.price)}/month)`:" (free)"}. ${tier.id==="fan"?"Superfan adds early event access and 15% off merch.":"Early access and your badge are active."}</p>
    <a class="btn small" style="margin-top:12px" href="membership.html">${tier.id==="legend"?"View plans":"Upgrade membership"}</a></div>
  </div>`}
 else if(dashTab==="communities"){body=myComms.length?`<div class="grid c3">${myComms.map(commCard).join("")}</div>`
  :`<div class="empty"><span class="big">🌌</span>You haven't joined a community yet.<br><br><a class="btn" href="communities.html">Find your people</a></div>`}
 else if(dashTab==="posts"){body=myPosts.length?`<div style="display:grid;gap:18px">${myPosts.map(p=>postCard(p)).join("")}</div>`
  :`<div class="empty"><span class="big">✍️</span>No posts yet. Your first theory is waiting.<br><br><a class="btn" href="feed.html">Write a post</a></div>`}
 else if(dashTab==="events"){body=myRsvps.length?`<div style="overflow-x:auto"><table class="tbl">
   <tr><th>Event</th><th>Date</th><th>Seats</th><th>Paid</th><th>Ref</th><th></th></tr>
   ${myRsvps.map(r=>`<tr><td><a href="event.html?id=${r.ev.id}" style="font-weight:800;color:var(--violet)">${esc(r.ev.title)}</a></td>
    <td>${fmtDate(r.ev.date)}</td><td>${r.seats}</td><td>${r.paid?taka(r.paid):"Free"}</td><td>${esc(r.ref)}</td>
    <td><button class="act" onclick="cancelRsvpDash('${r.ev.id}')">Cancel</button></td></tr>`).join("")}</table></div>`
  :`<div class="empty"><span class="big">🎟</span>No RSVPs yet.<br><br><a class="btn" href="events.html">Find an event</a></div>`}
 else if(dashTab==="orders"){body=myOrders.length?`<div style="display:grid;gap:16px">${myOrders.map(o=>`
   <div class="side-card" style="margin:0"><div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:8px">
    <b>${esc(o.id)}</b><span class="chip teal">${esc(o.status)}</span></div>
    ${o.items.map(i=>`<div class="kv"><span>${esc(i.name)} × ${i.qty}</span><b>${taka(i.price*i.qty)}</b></div>`).join("")}
    <div class="kv"><span>Paid via ${esc(o.method)} · ship to ${esc(o.address)}</span><b>${taka(o.total)}</b></div></div>`).join("")}</div>`
  :`<div class="empty"><span class="big">🛍</span>No orders yet. The merch shop misses you.<br><br><a class="btn" href="shop.html">Browse merch</a></div>`}
 else if(dashTab==="saved"){body=saved.length?`<div style="display:grid;gap:18px">${saved.map(p=>postCard(p)).join("")}</div>`
  :`<div class="empty"><span class="big">🔖</span>Nothing saved yet. Tap Save on any post and it lands here.<br><br><a class="btn" href="feed.html">Open the feed</a></div>`}
 else if(dashTab==="settings"){body=`<div class="grid c2" style="align-items:start">
  <form class="side-card" style="margin:0" onsubmit="return saveProfile(event)"><h3>Profile</h3>
   <div class="field"><label>Display name</label><input class="input" name="name" value="${esc(u.name)}" required></div>
   <div class="field"><label>Email (login)</label><input class="input" value="${esc(u.email)}" disabled></div>
   <div class="field"><label>Favourite universe</label><select class="input" name="fav">
    ${COMMUNITIES.map(c=>`<option value="${c.id}" ${store.get("favComm","starfall")===c.id?"selected":""}>${esc(c.name)}</option>`).join("")}</select></div>
   <button class="btn" type="submit">Save profile</button></form>
  <div class="side-card" style="margin:0"><h3>Account & data</h3>
   <div class="kv"><span>Membership</span><b>${tier.name}</b></div>
   <div class="kv"><span>Member since</span><b>${new Date(u.joinedAt).toLocaleDateString("en-GB",{month:"short",year:"numeric"})}</b></div>
   <div class="kv"><span>Quiz attempts</span><b>${scores.length}</b></div>
   <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:16px">
    <button class="btn ghost small" onclick="exportCsv()">⬇ Export my data (CSV)</button>
    <button class="btn ghost small" onclick="logout()">Log out</button></div>
   <p style="color:var(--muted);font-size:.88rem;margin-top:14px">Your password is stored only as a salted hash in this browser and is never sent anywhere.</p></div>
 </div>`}
 render("dashboard.html",`<div class="wrap">
 <div class="page-head" style="display:flex;gap:18px;align-items:center;flex-wrap:wrap">
  ${avatar(u.name,72)}
  <div><h1>Assalamu alaikum, ${esc(u.name.split(" ")[0])} ★</h1>
  <p>${tier.name} member · <span id="joinCount">${myComms.length}</span> communities · ${follows().length} creators followed</p></div>
  <button class="btn ghost" style="margin-left:auto" onclick="logout()">Log out</button></div>
 <div class="dash-tabs" style="margin-top:22px">${tabs.map(([id,l])=>
  `<button class="pill ${dashTab===id?"on":""}" onclick="dashTab='${id}';viewDashboard()">${l}</button>`).join("")}</div>
 <div style="padding-bottom:26px">${body}</div></div>`)}
function cancelRsvpDash(id){store.set("rsvps",rsvps().filter(r=>r.eventId!==id));
 toast("RSVP cancelled.");viewDashboard()}
function saveProfile(ev){ev.preventDefault();const f=ev.target;
 const all=users();const u=all.find(x=>x.email===session());
 if(u){u.name=f.name.value.trim()||u.name;store.set("users",all)}
 store.set("favComm",f.fav.value);toast("Profile saved. Looking sharp, fan.");viewDashboard();return false}
function logout(){store.set("session",null);toast("Logged out. Your communities will keep your seat warm.");
 location.href="index.html"}
function exportCsv(){const u=currentUser();const rows=[["type","detail","extra"]];
 COMMUNITIES.filter(c=>joined().includes(c.id)).forEach(c=>rows.push(["community",c.name,c.cat]));
 store.get("myPosts",[]).forEach(p=>rows.push(["post",p.title,p.topic]));
 rsvps().forEach(r=>{const e=eventById(r.eventId);rows.push(["rsvp",e?e.title:r.eventId,r.ref])});
 orders().forEach(o=>rows.push(["order",o.id,o.total]));
 quizScores().forEach(s=>rows.push(["quiz_score",s.score,s.at]));
 const csv=rows.map(r=>r.map(v=>`"${String(v).replace(/"/g,'""')}"`).join(",")).join("\n");
 const a=document.createElement("a");
 a.href=URL.createObjectURL(new Blob([csv],{type:"text/csv"}));
 a.download="fanverse-my-data.csv";a.click();URL.revokeObjectURL(a.href);
 toast("Your FanVerse data exported as CSV.")}
function view404(){render("",`<div class="wrap" style="text-align:center;padding:70px 18px 40px">
 <div style="font-size:4rem">🛸</div>
 <h1 style="font-size:2.4rem;font-weight:950;margin:12px 0">This page drifted into another universe</h1>
 <p style="color:var(--muted);max-width:30rem;margin:0 auto 24px">The link you followed doesn't exist in this timeline. Your communities, events and merch are all still exactly where you left them.</p>
 <a class="btn" href="index.html">Back to FanVerse home</a>
 <a class="btn ghost" href="communities.html" style="margin-left:8px">Browse communities</a></div>`)}

/* ---------------- router ---------------- */
function route(){const page=location.pathname.split("/").pop()||"index.html";
 const views={"index.html":viewHome,"":viewHome,"communities.html":viewCommunities,
  "community.html":viewCommunity,"feed.html":viewFeed,"events.html":viewEvents,"event.html":viewEvent,
  "creators.html":viewCreators,"creator.html":viewCreator,"shop.html":viewShop,"checkout.html":viewCheckout,
  "membership.html":viewMembership,"quiz.html":viewQuiz,"blog.html":viewBlog,"article.html":viewArticle,
  "about.html":viewAbout,"contact.html":viewContact,"faq.html":viewFaq,"login.html":viewLogin,
  "signup.html":viewSignup,"forgot.html":viewForgot,"dashboard.html":viewDashboard,"404.html":view404};
 (views[page]||view404)();window.scrollTo(0,0)}
document.addEventListener("DOMContentLoaded",route);
