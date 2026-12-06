/* Edit this one file to replace proposed business details, prices and sessions.
   All bookings remain explicitly simulated until a real API is connected. */
window.STUDIO = {
  mode: 'preview',
  apiUrl: '',
  name: 'DARKSHELTER',
  host: 'DARKSHELTER',
  location: {el:'Μουτουλλάς · Μαραθάσα · Κύπρος',en:'Moutoullas · Marathasa · Cyprus'},
  meetingPlace: {el:'Καλοπαναγιώτης · Μαραθάσα · Κύπρος',en:'Kalopanayiotis · Marathasa · Cyprus'},
  email: 'hello@darkshelter.example',
  visitHours: {el:'Πέμπτη–Κυριακή · 10:00–18:00, με ραντεβού',en:'Thursday–Sunday · 10:00–18:00, by appointment'},
  mapUrl:'https://www.google.com/maps/search/?api=1&query=Moutoullas%2C%20Cyprus',
  timezone:'Europe/Nicosia',
  defaultLanguage:'en',
  prices:{club:220,clubPrivate:380,
    /* Private 4-hour darkroom session, total per booking, keyed 'adults-children' (children aged 12+). */
    darkroomSessions:{'1-0':140,'2-0':190,'2-1':215,'2-2':240}},
  sessions:[
    {id:'dr-20261205',type:'darkroom',date:'2026-12-05',start:'10:00',end:'14:00',capacity:4},
    {id:'club-20261212',type:'club',date:'2026-12-12',start:'09:00',end:'15:00',capacity:2},
    {id:'dr-20261219',type:'darkroom',date:'2026-12-19',start:'10:00',end:'14:00',capacity:4},
    {id:'club-20270109',type:'club',date:'2027-01-09',start:'09:00',end:'15:00',capacity:2},
    {id:'dr-20270116',type:'darkroom',date:'2027-01-16',start:'10:00',end:'14:00',capacity:4},
    {id:'club-20270123',type:'club',date:'2027-01-23',start:'09:00',end:'15:00',capacity:2}
  ],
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
