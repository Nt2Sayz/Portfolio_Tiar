// Replace these clearly marked examples with your own work when ready.
window.PORTFOLIO_PROJECTS = [
  ...[
    ['sample-illustration', 'Art 01', 'Art_01.png', 'Illustration', 'pink', 1600/1920],
    ['art-02', 'Art 02', 'Art_02.png', 'Illustration', 'blue', 1600/2000],
    ['art-03', 'Art 03', 'Art_03.jpg', 'Illustration', 'yellow', 870/819],
    ['art-04', 'Art 04', 'Art_04.png', 'Illustration', 'pink', 1],
    ['art-05', 'Art 05', 'Art_05.jpg', 'Illustration', 'mint', 1500/2000],
    ['art-06', 'Art 06', 'Art_06.png', 'Illustration', 'blue', 2680/1370],
    ['art-07', 'Art 07', 'Art_07.png', 'Illustration', 'pink', 1500/1310],
    ['art-08', 'Art 08', 'Art_08.png', 'Illustration', 'yellow', 1088/1500],
    ['art-09', 'Art 09', 'Art_09.png', 'Illustration', 'mint', 1088/1500],
    ['art-10', 'Art 10', 'Art_10.png', 'Illustration', 'blue', 1],
    ['banner-00', 'Banner 00', 'Banner_00.jpg', 'Banner Illustration', 'pink', 2800/1200],
    ['banner-01', 'Banner 01', 'Banner_01.png', 'Banner Illustration', 'blue', 2800/1200],
    ['banner-02', 'Banner 02', 'Banner_02.jpg', 'Banner Illustration', 'yellow', 2800/1200],
    ['banner-03', 'Banner 03', 'Banner_03.jpg', 'Banner Illustration', 'mint', 2800/1200],
    ['banner-04', 'Banner 04', 'Banner_04.jpg', 'Banner Illustration', 'blue', 2800/1200],
    ['banner-05', 'Banner 05', 'Banner_05.jpg', 'Banner Illustration', 'pink', 2800/1200],
    ['banner-06', 'Banner 06', 'Banner_06.jpg', 'Banner Illustration', 'yellow', 2800/1200],
    ['banner-07', 'Banner 07', 'Banner_07.jpg', 'Banner Illustration', 'mint', 2800/1200],
    ['banner-08', 'Banner 08', 'Banner_08.png', 'Banner Illustration', 'blue', 2800/1200],
    ['banner-09', 'Banner 09', 'Banner_09.png', 'Banner Illustration', 'yellow', 2800/1200],
    ['banner-10', 'Banner 10', 'Banner_10.jpg', 'Banner Illustration', 'pink', 2800/1200],
    ['banner-11', 'Banner 11', 'Banner_11.png', 'Banner Illustration', 'mint', 2800/1200],
    ['character-01', 'Character Design 01', 'Character_Design_01.png', 'Character Design', 'blue', 1],
    ['character-02', 'Character Design 02', 'Character_Design_02.png', 'Character Design', 'pink', 2000/2620],
    ['character-03', 'Character Design 03', 'Character_Design_03.png', 'Character Design', 'yellow', 1350/1721],
    ['character-04', 'Character Design 04', 'Character_Design_04.png', 'Character Design', 'mint', 1008/1465],
    ['character-05', 'Character Design 05', 'Character_Design_05.png', 'Character Design', 'pink', 1500/1685],
    ['character-06', 'Character Design 06', 'Character_Design_06.png', 'Character Design', 'blue', 1700/2000],
    ['commission-01', 'Commission 01', 'Commission_01.png', 'Commission', 'yellow', 3840/2160],
    ['commission-02', 'Commission 02', 'Commission_02.png', 'Commission', 'mint', 3230/2160],
    ['commission-03', 'Commission 03', 'Commission_03.png', 'Commission', 'pink', 2400/1500],
    ['commission-04', 'Commission 04', 'Commission_04.png', 'Commission', 'blue', 1300/2100],
    ['commission-05', 'Commission 05', 'Commission_05.png', 'Commission', 'yellow', 1024/1600]
  ].map(([id, title, filename, type, tone, thumbRatio]) => ({
    id, title, category: 'illustration', type, year: 'Add year',
    description: 'Add project details here.', thumbnail: `assets/thumbnails/art/${filename.replace(/\.[^.]+$/, '.jpg')}`,
    coverImage: `assets/images/art/${filename}`, thumbRatio, gallery: [], video: '',
    software: [], role: [], genre: '', engine: '', process: [], credits: [], featured: id === 'sample-illustration', mark: '✿', tone
  })),
  {
    id: 'video-retrynow', title: 'いますぐ輪廻 - Retry Now', category: 'animation', type: 'University Project', year: '2025',
    description: 'งานนี้เป็นส่วนนึงของไฟนอลโปรเจค ในวิชาภาพและเสียง มีสมาชิกด้วยกันทั้งหมด 3 คน โดยหน้าที่ที่ได้รับก็จะเป็นการวาดรูปแยกพาร์ทตัวละครทั้งหมด ก่อนนำไปทำ Motion ตัดต่อเพิ่มพื้นหลังทั้งแบบ 2D ผสมกับ 3D ก่อนจะใส่เพลงและ Effect เพลงนี้จะมาในธีมของสาวน้อยเวทย์มนตร์ผู้กลับชาติมาเกิดวนเวียนซ้ำไปมา', thumbnail: 'https://img.youtube.com/vi/PqkkNYXuCRM/hqdefault.jpg', coverImage: '', gallery: [
      { src: 'assets/images/projects/retry-now/process/01.png', alt: 'Retry Now character design sheet', caption: 'Character design and separated parts' },
      { src: 'assets/images/projects/retry-now/process/02.png', alt: 'Retry Now character motion pose sheet', caption: 'Character motion pose exploration' },
      { src: 'assets/images/projects/retry-now/process/03.png', alt: 'Retry Now character action pose sheet', caption: 'Action poses for the animation' },
      { src: 'assets/images/projects/retry-now/process/04-after-effects.png', alt: 'Retry Now project timeline in After Effects', caption: 'Compositing and motion work in After Effects' },
      { src: 'assets/images/projects/retry-now/process/05-clip-studio.png', alt: 'Retry Now character artwork in Clip Studio Paint', caption: 'Character illustration in Clip Studio Paint' }
    ], video: 'https://youtu.be/PqkkNYXuCRM',
    software: ['Adobe After Effects / Clip Studio Paint'], role: ['Artist / Editor / VFX'], genre: '', engine: '', process: [], credits: [
      'なきそ - Music いますぐ輪廻 - Retry Now',
      'นัฐฆัมพร แก้ววันทา - 3D Background Modeler',
      'ศิรินทร์ บุญนาดี - UI Designer'], featured: false, mark: '▷', tone: 'pink'
  },
  {
    id: 'video-candy', title: 'キャンディークッキーチョコレート - Candy Cookie Chocolate', category: 'animation', type: 'Personal Project', year: '2026',
    description: 'งานนี้เป็นโปรเจคส่วนตัวที่สร้างขึ้นมาเพื่อแสดงความสามารถในการออกแบบตัวละครและเคลื่อนไหวด้วยเทคนิค Motion Graphics โดยใช้ตัวละครของตัวเองในการทำวิดีโอประกอบ โดยมาในธีมของการเสพติดขนมหวาน ลูกอม คุกกี้ และช็อคโกแลต', thumbnail: 'https://img.youtube.com/vi/8dR_BovsJ0I/hqdefault.jpg', coverImage: '', gallery: [
      { src: 'assets/images/projects/candy/process/01-character-poses-original.png', alt: 'Candy character pose sheet, original colors', caption: 'Character pose sheet, original colors' },
      { src: 'assets/images/projects/candy/process/02-character-poses-color.png', alt: 'Candy character pose sheet, color version', caption: 'Character pose sheet, color version' },
      { src: 'assets/images/projects/candy/process/03-after-effects.png', alt: 'Candy animation project timeline in After Effects', caption: 'Animation production in After Effects' },
      { src: 'assets/images/projects/candy/process/04-clip-studio.webp', alt: 'Candy scene artwork in Clip Studio Paint', caption: 'Scene illustration in Clip Studio Paint' }
    ], video: 'https://youtu.be/8dR_BovsJ0I',
    software: ['Adobe After Effects / Clip Studio Paint'], role: ['Artist / Editor / VFX'], genre: '', engine: '', process: [], credits: ['HALLO CEL - Music キャンディークッキーチョコレート - Candy Cookie Chocolate'], featured: false, mark: '▷', tone: 'pink'
  },
  {
    id: 'video-commission01', title: 'ループザルーム - Looping Room', category: 'animation', type: 'Commission', year: '2026',
    description: 'ผลงานนี้เป็นหนึ่งในโปรเจคที่ถูกว่าจ้าง ทำวิดีโอประกอบเพลง โดยทำทั้งการวาดภาพและตัดต่อด้วยเทคนิค Motion Graphics', thumbnail: 'https://img.youtube.com/vi/3BglmeYYl64/hqdefault.jpg', coverImage: '', gallery: [
      { src: 'assets/images/projects/commission01/process/01-character-designs.png', alt: 'Commission 01 character design sheet', caption: 'Character designs for Looping Room' },
      { src: 'assets/images/projects/commission01/process/02-after-effects.png', alt: 'Commission 01 project timeline in After Effects', caption: 'Animation production in After Effects' },
      { src: 'assets/images/projects/commission01/process/03-clip-studio.webp', alt: 'Commission 01 scene artwork in Clip Studio Paint', caption: 'Scene illustration in Clip Studio Paint' }
    ], video: 'https://youtu.be/3BglmeYYl64',
    software: ['Adobe After Effects / Clip Studio Paint'], role: ['Artist / Editor / VFX'], genre: '', engine: '', process: [], credits: ['ルシノ - Music ルシノ - Looping Room'], featured: false, mark: '▷', tone: 'blue'
  },
  {
    id: 'video-commission02', title: '雑魚 - Zako', category: 'animation', type: 'Commission', year: '2026',
    description: 'ผลงานนี้เป็นหนึ่งในโปรเจคที่ถูกว่าจ้าง ทำวิดีโอประกอบเพลง โดยทำทั้งการวาดภาพและตัดต่อด้วยเทคนิค Motion Graphics', thumbnail: 'https://img.youtube.com/vi/LPNDzbELLG0/hqdefault.jpg', coverImage: '', gallery: [
      { src: 'assets/images/projects/commission02/process/01-character-poses.png', alt: 'Commission 02 character pose sheet', caption: 'Character poses for Zako' },
      { src: 'assets/images/projects/commission02/process/02-after-effects.png', alt: 'Commission 02 project timeline in After Effects', caption: 'Animation production in After Effects' },
      { src: 'assets/images/projects/commission02/process/03-clip-studio.png', alt: 'Commission 02 scene artwork in Clip Studio Paint', caption: 'Scene illustration in Clip Studio Paint' }
    ], video: 'https://youtu.be/LPNDzbELLG0',
    software: ['Adobe After Effects / Clip Studio Paint'], role: ['Artist / Editor / VFX'], genre: '', engine: '', process: [], credits: ['柊マグネタイト - Music 雑魚 - Zako'], featured: false, mark: '▷', tone: 'yellow'
  },
  {
    id: 'video-tenshisama', title: 'てんしさまのいうとおり', category: 'animation', type: 'Personal Project', year: '2025',
    description: 'ผลงานนี้เป็นโปรเจคส่วนตัวที่ทำขึ้นเพื่อทดลองการทำ Frame by frame ผสมกับ Motion Graphics ประกอบกับเพลงสั้นๆจังหวะสนุกๆ', thumbnail: 'https://img.youtube.com/vi/9V8Zb2h1gbo/hqdefault.jpg', coverImage: '', gallery: [
      { src: 'assets/images/projects/tenshisama/process/01-character-poses.png', alt: 'Tenshisama character pose sheet', caption: 'Character pose and expression sheet' },
      { src: 'assets/images/projects/tenshisama/process/02-after-effects.png', alt: 'Tenshisama project timeline in After Effects', caption: 'Animation production in After Effects' },
      { src: 'assets/images/projects/tenshisama/process/03-clip-studio.webp', alt: 'Tenshisama scene artwork in Clip Studio Paint', caption: 'Scene illustration in Clip Studio Paint' }
    ], video: 'https://youtu.be/9V8Zb2h1gbo',
    software: ['Adobe After Effects / Clip Studio Paint'], role: ['Artist / Editor / VFX'], genre: '', engine: '', process: [], credits: ['桃寝ちのい - Music てんしさまのいうとおり'], featured: false, mark: '▷', tone: 'mint'
  },
  {
    id: 'video-kinsei', title: '金星のダンス', category: 'animation', type: 'University Project', year: '2025',
    description: 'งานนี้เป็นส่วนนึงของมิเทอมโปรเจค ในวิชาภาพและเสียงที่จัดทำขึ้นด้วยตัวคนเดียว ในงานจะใช้เทคนิด Motion Graphics ผ่านโปรแกรม After Effect โดยใช้ตัวละครของตัวเองมาประกอบภายในงานเพื่อเล่าเรื่องราวการผจญภัยสไตล์แฟนตาซีพร้อมไปกับจังหวะที่สนุกของเพลง', thumbnail: 'https://img.youtube.com/vi/ACAq2XNpM5A/hqdefault.jpg', coverImage: '', gallery: [
      { src: 'assets/images/projects/kinsei/process/01-character-art.png', alt: 'Kinsei character artwork', caption: 'Character artwork for Kinsei' },
      { src: 'assets/images/projects/kinsei/process/02-after-effects.png', alt: 'Kinsei project timeline in After Effects', caption: 'Animation production in After Effects' },
      { src: 'assets/images/projects/kinsei/process/03-clip-studio.webp', alt: 'Kinsei scene artwork in Clip Studio Paint', caption: 'Scene illustration in Clip Studio Paint' }
    ], video: 'https://youtu.be/ACAq2XNpM5A',
    software: ['Adobe After Effects / Clip Studio Paint'], role: ['Artist / Editor / VFX'], genre: '', engine: '', process: [], credits: [
      'ナユタン星人 - Music 金星のダンス',
      'Sou - Vocal'
    ], featured: false, mark: '▷', tone: 'mint'
  },
  {
    id: 'video-motion', title: 'Motion', category: 'animation', type: 'Personal Project', year: '2026',
    description: 'ผลงานนี้เป็นโปรเจคส่วนตัวที่สร้างขึ้นมาเพื่อแสดงความสามารถในการวาดแยกพาร์ทตัวละคร และเคลื่อนไหวด้วยเทคนิค Motion Graphics โดยใช้ตัวละครของตัวเองในการทำวิดีโอประกอบ', thumbnail: 'https://img.youtube.com/vi/N8HnhgBhk60/hqdefault.jpg', coverImage: '', gallery: [
      { src: 'assets/images/projects/motion/process/01-character-art.png', alt: 'Motion character artwork in an ornate frame', caption: 'Character artwork for Motion' },
      { src: 'assets/images/projects/motion/process/02-after-effects.png', alt: 'Motion project timeline in After Effects', caption: 'Animation production in After Effects' },
      { src: 'assets/images/projects/motion/process/03-clip-studio.webp', alt: 'Motion character illustration in Clip Studio Paint', caption: 'Character illustration in Clip Studio Paint' }
    ], video: 'https://youtube.com/shorts/N8HnhgBhk60',
    software: ['Adobe After Effects / Clip Studio Paint'], role: ['Artist / Editor / VFX'], genre: '', engine: '', process: [], credits: ['Myself <3'], featured: false, mark: '▷', tone: 'yellow'
  },
  {
    id: 'video-shoudai', title: 'ベノム／かいりきベア', category: 'animation', type: 'Personal Project', year: '2025',
    description: 'ผลงานนี้เป็นโปรเจคส่วนตัวที่ทำขึ้นเพื่อทดลองการทำ Motion Graphics กับ Visual Effects ประกอบกับเพลงสั้นๆจังหวะสนุกๆ', thumbnail: 'https://img.youtube.com/vi/K_PCf07w4_c/hqdefault.jpg', coverImage: '', gallery: [
      { src: 'assets/images/projects/shoudai/process/01-character-design.png', alt: 'Shoudai character design artwork', caption: 'Character design for Shoudai' },
      { src: 'assets/images/projects/shoudai/process/02-after-effects.png', alt: 'Shoudai project timeline in After Effects', caption: 'Animation production in After Effects' },
      { src: 'assets/images/projects/shoudai/process/03-clip-studio.webp', alt: 'Shoudai scene artwork in Clip Studio Paint', caption: 'Scene illustration in Clip Studio Paint' }
    ], video: 'https://youtu.be/K_PCf07w4_c',
    software: ['Adobe After Effects / Clip Studio Paint'], role: ['Artist / Editor / VFX'], genre: '', engine: '', process: [], credits: ['かいりきベア - Music ベノム'], featured: false, mark: '▷', tone: 'blue'
  },
  {
    id: 'video-commission', title: 'KAT x Aku P - Affection Addiction ', category: 'animation', type: 'Commission', year: '2025',
    description: 'ผลงานนี้เป็นหนึ่งในโปรเจคที่ถูกว่าจ้าง ทำวิดีโอประกอบเพลง โดยทำทั้งการวาดภาพและตัดต่อด้วยเทคนิค Motion Graphics', thumbnail: 'https://img.youtube.com/vi/6KvwAx-vrtM/hqdefault.jpg', coverImage: '', gallery: [
      { src: 'assets/images/projects/commission03/process/01-character-poses.png', alt: 'Commission 03 character pose sheet', caption: 'Character poses for Affection Addiction' },
      { src: 'assets/images/projects/commission03/process/02-character-artwork.png', alt: 'Commission 03 character artwork', caption: 'Character artwork for Affection Addiction' },
      { src: 'assets/images/projects/commission03/process/03-after-effects.png', alt: 'Commission 03 project timeline in After Effects', caption: 'Animation production in After Effects' },
      { src: 'assets/images/projects/commission03/process/04-clip-studio.webp', alt: 'Commission 03 scene artwork in Clip Studio Paint', caption: 'Scene illustration in Clip Studio Paint' }
    ], video: 'https://youtu.be/6KvwAx-vrtM',
    software: ['Adobe After Effects / Clip Studio Paint'], role: ['Artist / Editor / VFX'], genre: '', engine: '', process: [], credits: [
      'KAT x Aku P - Music Affection Addiction'
    ], featured: false, mark: '▷', tone: 'mint'
  },
  {
    id: 'lost-mage', title: 'Lost Mage', category: 'gamedev', type: 'University Project', year: '2025',
    description: '      เกมนี้เป็นส่วนหนึ่งของโปรเจคมิดเทอมที่ทำด้วยตัวคนเดียว โดยระบบเกมจะมีทั้งหมด 3 รูปแบบ คือ Mouse คลิกแล้วลาก , Top Down , Side Scroller \n\nโดยเกมจะมีเนื้อเรื่องเกี่ยวกับพ่อมดที่หลงทางและต้องตามหาเพื่อนๆของเขาให้เจอ โดยตัวเกมจะมีทั้งหมด 3 ด่านด้วยกัน พร้อมกับ 3 เรื่องราวฉากจบของเพื่อนๆแต่ละคนที่แตกต่างกัน',
    thumbnail: 'assets/thumbnails/gamedev/Lost_Mage.jpg', thumbRatio: 1359/785, coverImage: 'assets/images/gamedev/Lost_Mage_01.png',
    gallery: ['assets/images/gamedev/Lost_Mage_02.png', 'assets/images/gamedev/Lost_Mage_03.png', 'assets/images/gamedev/Lost_Mage_04.png', 'assets/images/gamedev/Lost_Mage_05.png', 'assets/images/gamedev/Lost_Mage_06.png'],
    video: '', playLink: 'https://nt2sayz.itch.io/lost-mage', software: ['Game Maker'], role: ['Artist / Programmer'], genre: '', engine: '', process: [], credits: [
      'Music - The final of Fantasy by xDeviruchi'], featured: true, mark: '✧', tone: 'mint'
  },
  {
    id: 'jamais-vu', title: 'Jamais Vu', category: 'gamedev', type: 'Game Jam', year: '2026',
    description: '      เกมนี้เป็นเกมแนว Point and Click โปรเจคนี้เป็นส่วนหนึ่งของกิจกรรม ICT Game Jam ของทางมหาวิทยาลัย โดยใช้เวลาในการพัฒนาทั้งหมด 48 ชั่วโมง โดยหัวข้อของกิจกรรมนี้คือ "Parallel", ทางเราได้รับเป็น Programmer หลักของโปรเจคเกมนี้ซึ่งได้ทำในส่วนของระบบเกมเพลย์ตั้งแต่ต้นจนจบ',
    thumbnail: 'assets/thumbnails/gamedev/JamaisVu.jpg', thumbRatio: 1919/1079, coverImage: 'assets/images/gamedev/JamaisVu_01.png',
    gallery: ['assets/images/gamedev/JamaisVu_02.png', 'assets/images/gamedev/JamaisVu_03.png', 'assets/images/gamedev/JamaisVu_04.png', 'assets/images/gamedev/JamaisVu_05.png', 'assets/images/gamedev/JamaisVu_06.png'],
    video: '', playLink: 'https://nt2sayz.itch.io/jamais-vu', software: ['Unity'], role: ['Game Designer / Programmer'], genre: '', engine: '', process: [], credits: [
  'มิญชญา พงษ์แก้ว - Artist / Sound Designer',
  'ศุภัสสรา สหายา - Artist / Sound Designer',
  'จอมขวัญ สุขไชยศรี - Artist',
  'มุขชญา เสาธงทอง - Artist'
], featured: false, mark: '◇', tone: 'blue'
  }
];
