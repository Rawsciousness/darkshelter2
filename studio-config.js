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
  visitHours: {el:'Τρίτη–Κυριακή · με ραντεβού',en:'Tuesday–Sunday · by appointment'},
  mapUrl:'https://www.google.com/maps/search/?api=1&query=Armarolla%2C%20Anefanis%201%2C%20Kalopanayiotis%2C%20Cyprus',
  timezone:'Europe/Nicosia',
  defaultLanguage:'en',
  prices:{club:220,clubPrivate:380,
    /* Darkroom, 4 hours. Weekend: one booking takes the whole session (private 1 adult, semi-private 2 adults);
       each child aged 12+ adds a fixed amount. Friday: shared, price per person, adults only. */
    darkroom:{one:170,two:240,child:20,shared:120},
    /* From film to print: camera the day before, 1 roll of b&w film and developing, per person */
    filmPackage:{adult:30,child:20},
    /* Darkroom rental: price per booking (up to 2 people) */
    hire:{four:55,eight:90}},
  /* Weekly timetable (0=Sunday … 6=Saturday). Monday closed; Tuesday & Thursday darkroom rental (by enquiry).
     Dates are generated automatically weeksAhead into the future; list any closed dates in closed. */
  timetable:[
    {day:3,type:'club',start:'09:00',end:'15:00',capacity:2},
    {day:5,type:'darkroom',shared:true,start:'14:00',end:'18:00',capacity:2,minimum:2,decideDaysBefore:2},
    {day:6,type:'darkroom',start:'14:00',end:'18:00',capacity:4},
    {day:0,type:'darkroom',start:'14:00',end:'18:00',capacity:4},
    /* Darkroom rental (independent access). returningOnly: no first sessions that day. */
    {day:2,type:'hire',start:'09:00',end:'17:00',hours:8,capacity:2},
    {day:3,type:'hire',start:'09:00',end:'17:00',hours:8,capacity:2,returningOnly:true},
    {day:4,type:'hire',start:'14:00',end:'18:00',hours:4,capacity:2},
    {day:5,type:'hire',start:'09:00',end:'13:00',hours:4,capacity:2},
    {day:6,type:'hire',start:'09:00',end:'13:00',hours:4,capacity:2},
    {day:0,type:'hire',start:'09:00',end:'13:00',hours:4,capacity:2}
  ],
  weeksAhead:12,
  closed:[],
  studioCamera:{id:'hasselblad-553elx',name:'Hasselblad 553 ELX',image:'cameras',position:'50% 50%'},
  rentDiscount:0.15,
  cameras:[
    {id:'zenit11',format:'35mm',image:'cameras',position:'20% 62%',name:{el:'Zenit 11',en:'Zenit 11'},lens:{mm:'Helios-44M-4 58mm f/2',type:'standard'},day:10,deposit:0,available:true,
      description:{el:'Ανθεκτική σοβιετική SLR με ενσωματωμένο φωτόμετρο. Απλή, βαριά και δύσκολο να χαλάσει.',en:'A sturdy Soviet SLR with a built-in light meter. Simple, heavy and hard to break.'}},
    {id:'srt-super',format:'35mm',image:'cameras',position:'83% 42%',name:{el:'Minolta SRT Super',en:'Minolta SRT Super'},lens:{mm:'MD Rokkor 50mm f/1.7',type:'standard'},day:12,deposit:0,available:true,
      description:{el:'Κλασική μεταλλική Minolta με φωτόμετρο βελόνας. Πλήρως χειροκίνητη και εύκολη για να μάθεις.',en:'A classic all-metal Minolta with a match-needle light meter. Fully manual, and easy to learn on.'}},
    {id:'xd7',format:'35mm',image:'cameras',position:'40% 55%',name:{el:'Minolta XD7',en:'Minolta XD7'},lens:{mm:'MD Rokkor 50mm f/1.7',type:'standard'},day:17,deposit:0,available:true,
      description:{el:'Μια εκλεπτυσμένη Minolta με προτεραιότητα διαφράγματος και ταχύτητας, ή πλήρως χειροκίνητη όταν το θέλεις.',en:'A refined Minolta with aperture and shutter priority, or full manual when you want it.'}},
    {id:'ae1p',format:'35mm',image:'cameras',position:'60% 45%',name:{el:'Canon AE-1 Program',en:'Canon AE-1 Program'},lens:{mm:'FD 50mm f/1.8',type:'standard'},day:17,deposit:0,available:true,
      description:{el:'Μια από τις πιο αγαπημένες SLR φιλμ. Αυτόματη έκθεση με το πρόγραμμα ή πλήρως χειροκίνητη, εύκολη από την πρώτη φορά.',en:'One of the best-loved film SLRs. Program mode sets the exposure for you, or go fully manual. Easy from the first roll.'}},
    {id:'yashica-lm',format:'120',image:'cameras',position:'53% 16%',name:{el:'Yashica LM',en:'Yashica LM'},lens:{mm:'80mm f/3.5',type:'standard'},day:17,deposit:0,available:true,
      description:{el:'Δίδυμη ρεφλέξ μηχανή με σταθερό φακό 80mm. Κοιτάς από ψηλά και παίρνεις δώδεκα τετράγωνα καρέ ανά ρολό.',en:'A twin-lens reflex with a fixed 80mm lens. Look down into the finder for twelve square frames per roll.'}},
    {id:'mat124g',format:'120',image:'cameras',position:'53% 16%',name:{el:'Yashica Mat-124G',en:'Yashica Mat-124G'},lens:{mm:'80mm f/3.5',type:'standard'},day:25,deposit:0,available:true,
      description:{el:'Δίδυμη ρεφλέξ με σταθερό φακό 80mm και ενσωματωμένο φωτόμετρο. Δώδεκα τετράγωνα καρέ ανά ρολό.',en:'A twin-lens reflex with a fixed 80mm lens and a built-in light meter. Twelve square frames per roll.'}},
    {id:'holga',format:'toy',film:'120',image:'cameras',position:'50% 50%',name:{el:'Holga 120N',en:'Holga 120N'},lens:{mm:'60mm f/8',type:'standard'},day:8,count:2,deposit:0,available:true,
      description:{el:'Πλαστικός φακός, διαρροές φωτός και ονειρικό βινιετάρισμα. Τετράγωνα καρέ σε φιλμ 120, και κάθε ρολό μια μικρή έκπληξη.',en:'A plastic lens, light leaks and dreamy vignettes. Square frames on 120 film, and every roll a small surprise.'}}
  ]
};
/* Build the session list from the timetable. */
(function(S){const pad=n=>String(n).padStart(2,'0'),now=new Date(),start=new Date(Date.UTC(now.getFullYear(),now.getMonth(),now.getDate())),out=[];
  for(let i=0;i<S.weeksAhead*7;i++){const d=new Date(start.getTime()+i*864e5),iso=`${d.getUTCFullYear()}-${pad(d.getUTCMonth()+1)}-${pad(d.getUTCDate())}`;if(S.closed.includes(iso))continue;
    for(const t of S.timetable)if(t.day===d.getUTCDay()){const {day,...rest}=t;out.push({id:(t.type==='club'?'club':t.type==='hire'?'hire':t.shared?'sh':'dr')+'-'+iso.replace(/-/g,''),date:iso,...rest});}}
  S.sessions=out;})(window.STUDIO);
