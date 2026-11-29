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
  cameras:[
    {id:'slr-a',format:'35mm',image:'cameras',position:'20% 62%',name:{el:'35mm SLR · Παράδειγμα Α',en:'35mm SLR · Example A'},lens:{mm:'50mm f/1.8',type:'standard'},day:18,weekend:35,deposit:0,available:true,
      description:{el:'Χειροκίνητη εστίαση, μέτρηση φωτός και 36 καρέ. Μια καλή αρχή για να γνωρίσεις το φιλμ.',en:'Manual focus, a light meter and 36 frames. A good place to begin your relationship with film.'}},
    {id:'slr-b',format:'35mm',image:'cameras',position:'83% 42%',name:{el:'35mm SLR · Παράδειγμα Β',en:'35mm SLR · Example B'},lens:{mm:'50mm f/1.7',type:'standard'},day:15,weekend:28,deposit:0,available:true,
      description:{el:'Ελαφριά και απλή. Μια μηχανή για μια βόλτα στο χωριό με ένα ρολό φιλμ.',en:'Light and simple. A camera for a walk through the village with a single roll of film.'}},
    {id:'slr-c',format:'35mm',image:'cameras',position:'40% 55%',name:{el:'35mm SLR · Παράδειγμα Γ',en:'35mm SLR · Example C'},lens:{mm:'55mm f/1.4',type:'standard'},day:20,weekend:38,deposit:0,available:true,
      description:{el:'Φωτεινός φακός για πορτρέτα και χαμηλό φως.',en:'A bright lens for portraits and low light.'}},
    {id:'medium',format:'120',image:'cameras',position:'53% 16%',name:{el:'Μεσαίο φορμά · 6×6',en:'Medium format · 6×6'},lens:{mm:'80mm f/3.5',type:'standard'},day:35,weekend:65,deposit:250,available:true,
      description:{el:'Το κάδρο φαίνεται από ψηλά. Δώδεκα τετράγωνες εικόνες ανά ρολό και χρόνος για κάθε λήψη.',en:'Look down into the finder. Twelve square frames per roll and a little more time for each one.'}}
    ,{id:'holga',format:'toy',film:'120',image:'cameras',position:'50% 50%',name:{el:'Holga 120N',en:'Holga 120N'},lens:{mm:'60mm f/8',type:'standard'},day:10,weekend:18,deposit:0,available:true,
      description:{el:'Πλαστικός φακός, διαρροές φωτός και ονειρικό βινιετάρισμα. Τετράγωνα καρέ σε φιλμ 120, και κάθε ρολό μια μικρή έκπληξη.',en:'A plastic lens, light leaks and dreamy vignettes. Square frames on 120 film, and every roll a small surprise.'}}
  ]
};
