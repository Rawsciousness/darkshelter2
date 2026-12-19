/* Edit this one file to replace proposed business details, prices and sessions.
   All bookings remain explicitly simulated until a real API is connected. */
window.STUDIO = {
  mode: 'preview',
  apiUrl: '',
  name: 'DARKSHELTER',
  host: 'DARKSHELTER',
  location: {el:'Armarolla, Ανεφάνης 1, Καλοπαναγιώτης · Κύπρος',en:'Armarolla, Anefanis 1, Kalopanayiotis · Cyprus'},
  meetingPlace: {el:'Καλοπαναγιώτης · Μαραθάσα · Κύπρος',en:'Kalopanayiotis · Marathasa · Cyprus'},
  email: 'info@darkshelter.studio',
  phone: '+357-96530552',
  /* TODO when Stripe is live: change to 'Tuesday–Sunday · book online' / 'Τρίτη–Κυριακή · κράτηση online' */
  visitHours: {el:'Τρίτη–Κυριακή · κράτηση εκ των προτέρων',en:'Tuesday–Sunday · book in advance'},
  mapUrl:'https://www.google.com/maps/search/?api=1&query=Armarolla%2C%20Anefanis%201%2C%20Kalopanayiotis%2C%20Cyprus',
  timezone:'Europe/Nicosia',
  defaultLanguage:'en',
  prices:{club:180,clubPrivate:250,
    /* Darkroom, 4 hours. Weekend: one booking takes the whole session (private 1 adult, semi-private 2 adults);
       each child aged 12+ adds a fixed amount. Friday: shared, price per person, adults only. */
    darkroom:{one:170,two:240,child:20,shared:120},
    /* From film to print: camera the day before, 1 roll of b&w film and developing, per person */
    filmPackage:{adult:30,child:20},
    /* Darkroom rental: price per booking (up to 2 people) */
    hire:{four:55,eight:90}},
  /* Weekly timetable (0=Sunday … 6=Saturday). Monday closed; Darkroom rental Tue & Thu afternoons, Wed full day (returning renters).
     Dates are generated automatically weeksAhead into the future; list any closed dates in closed. */
  timetable:[
    {day:3,type:'club',start:'09:00',end:'15:00',capacity:2},
    {day:5,type:'darkroom',shared:true,start:'14:00',end:'18:00',capacity:2,minimum:2,decideDaysBefore:2},
    {day:6,type:'darkroom',start:'14:00',end:'18:00',capacity:4},
    {day:0,type:'darkroom',start:'14:00',end:'18:00',capacity:4},
    /* Darkroom rental (independent access). returningOnly: no first sessions that day. */
    {day:2,type:'hire',start:'14:00',end:'18:00',hours:4,capacity:2},
    {day:3,type:'hire',start:'09:00',end:'17:00',hours:8,capacity:2,returningOnly:true},
    {day:4,type:'hire',start:'14:00',end:'18:00',hours:4,capacity:2}
  ],
  weeksAhead:12,
  /* Camera rental: one day only. Season runs from the last Sunday of March (clocks forward)
     to the day before the last Sunday of October (clocks back). From film to print runs all year. */
  rentalDays:[2,4,5,6,0],
  collectSlots:['08:00','08:30','09:00','09:30'],
  returnRental:'18:30–20:30',
  returnFilm:'18:30–19:30',
  /* Extra closed days, e.g. '2027-08-15'. Christmas Day, New Year's Day and Orthodox Easter Sunday are closed automatically. */
  closed:[],
  /* Extra lenses: rented at Armarolla, shown under cameras with the same mount. */
  lenses:[
    {mount:'FD',name:'Vivitar 24mm f/2 Auto Wide-Angle',desc:{en:'wide',el:'πλατυγώνιος'},day:4},
    {mount:'FD',name:'Canon New FD 28mm f/2.8',desc:{en:'wide',el:'πλατυγώνιος'},day:4},
    {mount:'FD',name:'Canon FD 50mm f/1.4 S.S.C.',desc:{en:'bright standard lens',el:'φωτεινός κανονικός φακός'},day:5},
    {mount:'FD',name:'Canon FD 100mm f/2.8',desc:{en:'portraits',el:'για πορτρέτα'},day:4},
    {mount:'FD',name:'Canon FD 70–210mm f/4',desc:{en:'zoom telephoto',el:'τηλεφακός zoom'},day:5},
    {mount:'MD',name:'Tokina RMC 17mm f/3.5',desc:{en:'ultra-wide',el:'υπερ-ευρυγώνιος'},day:5},
    {mount:'MD',name:'Minolta MD 28mm f/2.8',desc:{en:'wide',el:'πλατυγώνιος'},day:4},
    {mount:'MD',name:'Minolta MD Macro Rokkor-X 50mm f/3.5',desc:{en:'close-ups (macro)',el:'κοντινά (macro)'},day:5},
    {mount:'M42',name:'Auto Exaktar 35mm f/2.8',desc:{en:'wide',el:'πλατυγώνιος'},day:4},
    {mount:'M42',name:'Auto Rikenon 50mm f/2.8',desc:{en:'compact standard lens',el:'μικρός κανονικός φακός'},day:3},
    {mount:'M42',name:'Fujinon 55mm f/2.2',desc:{en:'standard lens',el:'κανονικός φακός'},day:3},
    {mount:'M42',name:'Helios-44-2 58mm f/2',desc:{en:'classic swirly background',el:'κλασικό «στροβιλιστό» φόντο'},day:3},
    {mount:'M42',name:'Pentacon auto 135mm f/2.8',desc:{en:'telephoto, portraits',el:'τηλεφακός, πορτρέτα'},day:4}
  ],
  studioCamera:{id:'hasselblad-553elx',name:'Hasselblad 553 ELX',image:'cameras',position:'50% 50%'},
  rentDiscount:0.15,
  cameras:[
    {id:'zenit11',mount:'M42',format:'35mm',image:'cameras',position:'20% 62%',name:{el:'Zenit 11',en:'Zenit 11'},lens:{mm:'Helios-44M-4 58mm f/2',type:'standard'},day:10,deposit:0,available:true,
      description:{el:'Ανθεκτική σοβιετική SLR με ενσωματωμένο φωτόμετρο. Απλή, βαριά και δύσκολο να χαλάσει.',en:'A sturdy Soviet SLR with a built-in light meter. Simple, heavy and hard to break.'}},
    {id:'srt-super',mount:'MD',format:'35mm',image:'cameras',position:'83% 42%',name:{el:'Minolta SRT Super',en:'Minolta SRT Super'},lens:{mm:'MD Rokkor 50mm f/1.7',type:'standard'},day:12,deposit:0,available:true,
      description:{el:'Κλασική μεταλλική Minolta με φωτόμετρο βελόνας. Πλήρως χειροκίνητη και εύκολη για να μάθεις.',en:'A classic all-metal Minolta with a match-needle light meter. Fully manual, and easy to learn on.'}},
    {id:'xd7',mount:'MD',format:'35mm',image:'cameras',position:'40% 55%',name:{el:'Minolta XD7',en:'Minolta XD7'},lens:{mm:'MD Rokkor 50mm f/1.7',type:'standard'},day:17,deposit:0,available:true,
      description:{el:'Μια εκλεπτυσμένη Minolta με προτεραιότητα διαφράγματος και ταχύτητας, ή πλήρως χειροκίνητη όταν το θέλεις.',en:'A refined Minolta with aperture and shutter priority, or full manual when you want it.'}},
    {id:'ae1p',mount:'FD',format:'35mm',image:'cameras',position:'60% 45%',name:{el:'Canon AE-1 Program',en:'Canon AE-1 Program'},lens:{mm:'FD 50mm f/1.8',type:'standard'},day:17,deposit:0,available:true,
      description:{el:'Μια από τις πιο αγαπημένες SLR φιλμ. Αυτόματη έκθεση με το πρόγραμμα ή πλήρως χειροκίνητη, εύκολη από την πρώτη φορά.',en:'One of the best-loved film SLRs. Program mode sets the exposure for you, or go fully manual. Easy from the first roll.'}},
    {id:'yashica-lm',format:'120',image:'cameras',position:'53% 16%',name:{el:'Yashica LM',en:'Yashica LM'},lens:{mm:'80mm f/3.5',type:'standard'},day:17,deposit:0,available:true,
      description:{el:'Δίδυμη ρεφλέξ μηχανή με σταθερό φακό 80mm. Κοιτάς από ψηλά και παίρνεις δώδεκα τετράγωνα καρέ ανά ρολό.',en:'A twin-lens reflex with a fixed 80mm lens. Look down into the finder for twelve square frames per roll.'}},
    {id:'mat124g',format:'120',image:'cameras',position:'53% 16%',name:{el:'Yashica Mat-124G',en:'Yashica Mat-124G'},lens:{mm:'80mm f/3.5',type:'standard'},day:25,deposit:0,available:true,
      description:{el:'Δίδυμη ρεφλέξ με σταθερό φακό 80mm και ενσωματωμένο φωτόμετρο. Δώδεκα τετράγωνα καρέ ανά ρολό.',en:'A twin-lens reflex with a fixed 80mm lens and a built-in light meter. Twelve square frames per roll.'}},
    {id:'holga',format:'toy',film:'120',image:'cameras',position:'50% 50%',name:{el:'Holga 120N',en:'Holga 120N'},lens:{mm:'60mm f/8',type:'standard'},day:8,count:2,deposit:0,available:true,
      description:{el:'Πλαστικός φακός, διαρροές φωτός και ονειρικό βινιετάρισμα. Τετράγωνα καρέ σε φιλμ 120, και κάθε ρολό μια μικρή έκπληξη.',en:'A plastic lens, light leaks and dreamy vignettes. Square frames on 120 film, and every roll a small surprise.'}}
  ]
};
/* Closed days: Christmas Day, New Year's Day, Orthodox Easter Sunday, plus the closed list. */
(function(S){const pad=n=>String(n).padStart(2,'0');const easter=y=>{const a=y%4,b=y%7,c=y%19,d=(19*c+15)%30,e=(2*a+4*b-d+34)%7,m=Math.floor((d+e+114)/31),day=((d+e+114)%31)+1;const t=new Date(Date.UTC(y,m-1,day)+13*864e5);return `${t.getUTCFullYear()}-${pad(t.getUTCMonth()+1)}-${pad(t.getUTCDate())}`;};
  S.isClosed=iso=>{const md=iso.slice(5);return md==='12-25'||md==='01-01'||iso===easter(+iso.slice(0,4))||S.closed.includes(iso);};})(window.STUDIO);
/* Build the session list from the timetable. */
(function(S){const pad=n=>String(n).padStart(2,'0'),now=new Date(),start=new Date(Date.UTC(now.getFullYear(),now.getMonth(),now.getDate())),out=[];
  for(let i=0;i<S.weeksAhead*7;i++){const d=new Date(start.getTime()+i*864e5),iso=`${d.getUTCFullYear()}-${pad(d.getUTCMonth()+1)}-${pad(d.getUTCDate())}`;if(S.isClosed(iso))continue;
    for(const t of S.timetable)if(t.day===d.getUTCDay()){const {day,...rest}=t;out.push({id:(t.type==='club'?'club':t.type==='hire'?'hire':t.shared?'sh':'dr')+'-'+iso.replace(/-/g,''),date:iso,...rest});}}
  S.sessions=out;})(window.STUDIO);
