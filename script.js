const links = [
  "https://surgeryreference.aofoundation.org/cmf/trauma/mandible/condylar-process-and-head-simple-and-complex/definition",
  "https://surgeryreference.aofoundation.org/cmf/trauma/mandible/further-reading/teeth-in-the-line-of-fracture",
  "https://www.sdcep.org.uk/media/33nfexkn/sdcep-anticoagulants-quick-reference-guide-2nd-edition.pdf",
  "https://companion.sdcep.org.uk/management-of-dental-patients-taking-anticoagulants-or-antiplatelet-drugs/treatment-recommendations/direct-oral-anticoagulants-doacs/higher-risk-of-bleeding-complications/",
  "https://sdcepdentalprescribing.nhs.scot/guidance/bacterial-infections/dental-abscess/",
  "https://www.sdcepdentalprescribing.nhs.scot/guidance/bacterial-infections/acute-periodontal-conditions/local-measures/",
  "https://www.msdmanuals.com/professional/ear-nose-and-throat-disorders/oral-and-pharyngeal-disorders/submandibular-space-infection?media=fu",
  "https://aaoms.org/wp-content/uploads/2024/03/mronj_position_paper.pdf",
  "https://www.aapd.org/globalassets/media/policies_guidelines/e_iadt-avulsion25.pdf"
];
const sources = ['AO Surgery Reference · Fraktur kondilus','AO Surgery Reference · Gigi pada garis fraktur','SDCEP · Antikoagulan, edisi kedua','SDCEP · DOAC dan risiko perdarahan tinggi','SDCEP · Abses dentoalveolar','SDCEP · Terapi lokal perikoronitis','MSD Manual · Infeksi ruang submandibula','AAOMS · MRONJ, pembaruan 2022','IADT · Avulsi gigi permanen'];
// Setiap baris berisi indeks sumber, topik, kasus, pertanyaan, opsi (kunci di awal), dan alasan.
const bank = [
[0,'Trauma mandibula','Setelah jatuh bertumpu pada dagu, pasien merasa gigi posterior kiri berkontak lebih dulu. Saat mengatup, gigi posterior kanan tetap terpisah dan garis tengah mandibula bergeser ke kiri. Oklusi sebelum trauma normal.',
'Mekanisme mana yang paling sesuai dengan ketiga temuan ini?',
['Pemendekan ramus kiri akibat fraktur kondilus kiri','Pemendekan ramus kanan akibat fraktur kondilus kanan','Pemendekan kedua ramus dengan derajat yang sama','Pelebaran simetris arkus akibat fraktur simfisis terisolasi','Pemanjangan efektif ramus kiri akibat distraksi fragmen'],
'Berkurangnya tinggi ramus membuat gigi sisi cedera berkontak lebih awal. Celah oklusal muncul di sisi berlawanan. Pergeseran garis tengah ke kiri juga menunjuk ke sisi kiri.'],
[1,'Klasifikasi fraktur','Pasien I mengalami fraktur angulus yang melewati ruang ligamen periodontal gigi 47 yang sudah erupsi. Pada pasien II, garis fraktur hanya mencapai daerah 48 yang sepenuhnya tertanam dalam tulang. Mukosa dan kulit kedua pasien utuh. Tidak ada jalur komunikasi lain.',
'Bagaimana klasifikasi kedua fraktur menurut AO?',
['I terbuka dan II tertutup','I tertutup dan II terbuka','Keduanya tertutup karena mukosa utuh','Keduanya terbuka karena melibatkan daerah bergigi','Klasifikasi memerlukan informasi pergeseran fragmen'],
'Ruang periodontal gigi yang sudah erupsi menyediakan jalur ke rongga mulut meski tidak tampak robekan. Pada pasien II, gigi belum erupsi dan jaringan penutupnya utuh sehingga fraktur tergolong tertutup.'],
[1,'Reduksi fraktur','Gigi 38 yang erupsi penuh berada pada garis fraktur angulus kiri. Gigi stabil, bebas karies dan infeksi, serta membantu memulihkan oklusi. Reduksi anatomis dapat dilakukan tanpa menggeser gigi. Pencabutan akan mengurangi tulang yang diperlukan untuk fiksasi.',
'Apa keputusan paling tepat saat reduksi dan fiksasi?',
['Pertahankan 38 dan pantau kondisi gigi selama penyembuhan','Cabut 38 karena setiap fraktur terbuka memerlukan ekstraksi','Cabut 38 setelah pemasangan pelat meski stabil','Lakukan perawatan saluran akar profilaksis sebelum reduksi','Tunda reduksi sampai vitalitas pulpa dapat dipastikan'],
'Gigi sehat yang membantu oklusi dan tidak menghalangi reduksi dapat dipertahankan. Kehilangan tulang saat ekstraksi dapat mengganggu fiksasi. Indikasi ekstraksi antara lain luksasi yang menghambat reduksi atau patologi aktif.'],
[2,'Hemostasis','Pasien dengan katup jantung mekanis menggunakan warfarin. INR stabil dan hasil pemeriksaan 12 jam lalu adalah 3,4, sesuai target pasien. Direncanakan ekstraksi sederhana satu gigi dengan luka terbatas. Tidak ada faktor risiko perdarahan tambahan.',
'Menurut SDCEP, bagaimana pengelolaan warfarin untuk tindakan ini?',
['Lanjutkan warfarin dan pastikan hemostasis lokal sebelum pasien pulang','Lewati satu dosis agar INR turun di bawah 3,0','Tunggu sampai INR turun di bawah 2,0 sebelum ekstraksi','Ganti warfarin dengan heparin untuk satu kali ekstraksi','Berikan vitamin K hingga INR mendekati normal'],
'SDCEP menggunakan ambang INR kurang dari 4 untuk tindakan dental tanpa menghentikan warfarin. Hasil 12 jam masih memenuhi waktu pemeriksaan yang dianjurkan. Gunakan hemostasis lokal dan pertimbangkan bahan hemostatik serta jahitan.'],
[3,'Bedah dentoalveolar','Pasien menggunakan apiksaban dua kali sehari untuk fibrilasi atrium stabil. Odontektomi elektif pagi hari memerlukan pembukaan flap dan pengambilan tulang. Tindakan termasuk kelompok risiko komplikasi perdarahan lebih tinggi menurut SDCEP. Tidak ada indikasi khusus yang mengharuskan antikoagulasi tanpa jeda.',
'Apa instruksi praoperasi sesuai rekomendasi SDCEP untuk kasus ini?',
['Lewati dosis pagi pada hari tindakan saja sebelum operasi','Minum dosis pagi seperti biasa tepat sebelum operasi','Minum separuh dosis pagi pada hari tindakan','Lewati dosis malam sebelumnya dan minum dosis pagi seperti biasa','Hentikan apiksaban selama 48 jam sebelum operasi'],
'Untuk tindakan berisiko lebih tinggi, SDCEP menyarankan melewatkan dosis pagi apiksaban. Dosis malam sebelumnya tetap diminum. Anjuran menunda dosis pagi berlaku untuk rivaroksaban atau edoksaban yang dijadwalkan pagi. Ini rekomendasi bersyarat untuk skenario tersebut.'],
[4,'Infeksi odontogenik','Pasien imunokompeten mengalami pembengkakan vestibular fluktuatif terbatas di regio 36. Gigi nekrotik dan tidak dapat direstorasi. Tidak ada demam, malaise, limfadenopati, selulitis, atau trismus. Anestesi dan drainase dapat dilakukan hari ini.',
'Apa penanganan awal yang paling sesuai menurut SDCEP?',
['Ekstraksi 36 dan drainase adekuat tanpa antibiotik sistemik rutin','Ekstraksi dan drainase disertai antibiotik karena terdapat pus','Antibiotik selama tiga hari sebelum mengupayakan drainase','Insisi saja dan pertahankan 36 sampai infeksi berulang','Antibiotik tunggal tanpa tindakan lokal sampai bengkak hilang'],
'Pada abses terlokalisasi, hilangkan sumber infeksi dan keluarkan pus. Keberadaan pus saja tidak mengharuskan antibiotik sistemik. Pertimbangkan antibiotik bila drainase segera tidak tercapai, ada penyebaran, gejala sistemik, atau risiko komplikasi tinggi.'],
[5,'Molar ketiga','Pasien mengalami episode pertama nyeri ringan di sekitar 48 yang erupsi sebagian. Terlihat debris di bawah operkulum yang meradang. Tidak ada trauma dari antagonis, pembengkakan wajah, demam, atau keterbatasan membuka mulut. Pasien sehat dan area dapat dibersihkan.',
'Apa terapi awal yang paling sesuai menurut SDCEP?',
['Irigasi di bawah operkulum, pembersihan mekanis, dan analgesia sesuai kebutuhan','Irigasi dan antibiotik sistemik rutin selama tiga hari','Antibiotik dahulu sampai operkulum tidak lagi nyeri saat disentuh','Kumur antiseptik saja tanpa membersihkan debris yang terperangkap','Pengasahan selektif gigi 18 sebagai tindakan utama'],
'Irigasi dan pembersihan mekanis menghilangkan penyebab lokal di bawah operkulum. Pada episode ringan ini tidak ada tanda penyebaran atau keterlibatan sistemik. Koreksi antagonis tidak menjawab masalah karena tidak ada trauma oklusal.'],
[6,'Kegawatdaruratan','Pasien dengan infeksi molar bawah tiba di IGD. Regio submandibula bilateral teraba keras, dasar mulut terangkat, dan pasien sulit menelan ludah. Suara napas mulai terdengar stridor meskipun saturasi oksigen masih 96%.',
'Tindakan mana yang harus diprioritaskan?',
['Aktifkan tim anestesi dan bedah untuk segera mengamankan jalan napas','Lakukan CT dengan kontras sebelum memanggil tim jalan napas','Cabut gigi sumber dengan sedasi intravena terlebih dahulu','Tunggu respons terhadap antibiotik intravena sebelum menilai jalan napas','Lakukan aspirasi untuk memastikan adanya pus sebelum intervensi lain'],
'Stridor, elevasi dasar mulut, dan ketidakmampuan menelan ludah menandakan ancaman obstruksi pada angina Ludwig. Saturasi yang masih baik tidak menyingkirkan perburukan cepat. Pencitraan, antibiotik, dan kontrol sumber tidak boleh menunda pengamanan jalan napas.'],
[7,'Patologi rahang','Pasien pengguna zoledronat memiliki tulang mandibula nekrotik yang terpapar selama 11 minggu, disertai nyeri dan supurasi. Tidak ada riwayat radiasi rahang atau metastasis ke rahang. CT menunjukkan osteolisis mencapai tepi inferior mandibula tanpa fraktur patologis.',
'Menurut AAOMS 2022, apa klasifikasi yang paling tepat?',
['MRONJ stadium 3','MRONJ stadium 2','MRONJ stadium 1','MRONJ stadium 0','Berisiko MRONJ tanpa penyakit klinis'],
'Paparan lebih dari delapan minggu dengan riwayat antiresorptif dan tanpa penyebab pengecualian memenuhi definisi kasus. Infeksi disertai osteolisis sampai tepi inferior mandibula sudah memenuhi stadium 3. Fraktur patologis bukan syarat wajib.'],
[8,'Trauma dentoalveolar','Gigi 11 permanen dengan apeks tertutup mengalami avulsi. Gigi kering selama 10 menit, lalu disimpan dalam susu selama 20 menit sebelum direplantasi. Tidak ada fraktur alveolar maupun rahang.',
'Menurut IADT, kombinasi stabilisasi dan waktu memulai perawatan saluran akar (PSA) mana yang tepat?',
['Splint pasif fleksibel 2 minggu, mulai PSA dalam 2 minggu setelah replantasi','Splint pasif fleksibel 2 minggu, tunggu radiolusensi apikal sebelum PSA','Splint kaku 4 minggu, mulai PSA dalam 2 minggu setelah replantasi','Splint pasif fleksibel 4 minggu, mulai PSA setelah splint dilepas','Splint kaku 2 minggu, tunggu tanda resorpsi sebelum PSA'],
'Tanpa fraktur tulang penyerta, IADT menganjurkan splint pasif fleksibel selama dua minggu. Pada apeks tertutup, PSA dimulai dalam dua minggu setelah replantasi. Menunggu kemungkinan revaskularisasi lebih relevan pada gigi imatur dengan apeks terbuka.']
];
const quiz=document.querySelector('#quiz');
const letters='ABCDE';
function shuffle(items){
  const a=items.slice();
  for(let i=a.length-1;i>0;i--){
    const j=Math.floor(Math.random()*(i+1));
    [a[i],a[j]]=[a[j],a[i]];
  }
  return a;
}
let deck, pos, score;
function start(){
  deck=shuffle(bank).map(([ref,topic,story,ask,answers,why])=>({
    ref,topic,story,ask,options:shuffle(answers),key:answers[0],why
  }));
  pos=score=0;
  show();
}
function explanation(q){
  return '<p>'+q.why+'</p><a target="_blank" rel="noopener noreferrer" href="'+links[q.ref]+'">'+sources[q.ref]+' ↗</a>';
}
function show(){
  window.scrollTo(0,0);
  const q=deck[pos];
  document.querySelector('#count').textContent=q?'Soal '+(pos+1)+' dari '+deck.length:'Selesai';
  document.querySelector('#track').innerHTML=deck.map((_,i)=>'<i class="'+(i<=pos?'active':'')+'"></i>').join('');
  if(!q){
    quiz.innerHTML='<small>Hasil latihan</small><output>'+score*10+' / 100</output><p>'+score+' benar · '+(deck.length-score)+' salah</p><button class="primary">Ulangi & acak</button><h2>Tinjau jawaban</h2>'+deck.map((x,i)=>
      '<details><summary>'+(i+1)+'. '+x.topic+(x.reply===x.key?' · Benar':' · Salah')+'</summary><p>'+x.story+'</p><b>'+x.ask+'</b><p>Jawabanmu — '+x.reply+'</p><b>Kunci — '+x.key+'</b>'+explanation(x)+'</details>').join('');
    quiz.querySelector('button').onclick=start;
    return;
  }
  quiz.innerHTML='<small>'+q.topic+'</small><p>'+q.story+'</p><h2>'+q.ask+'</h2>'+
    q.options.map((x,i)=>'<button class="option" aria-pressed="false"><b>'+letters[i]+'</b>'+x+'</button>').join('')+
    '<div role="status"></div><div class="actions"><span>'+score+' benar</span><button class="primary" disabled>Cek jawaban</button></div>';
  const options=quiz.querySelectorAll('.option'), action=quiz.querySelector('.primary');
  let selected=-1;
  options.forEach((btn,i)=>btn.onclick=()=>{
    selected=i;
    options.forEach((b,j)=>{b.classList.toggle('picked',i===j);b.setAttribute('aria-pressed',i===j)});
    action.disabled=false;
  });
  action.onclick=()=>{
    q.reply=q.options[selected];
    const correct=q.options.indexOf(q.key), ok=selected===correct;
    if(ok)score++;
    options.forEach((b,j)=>{
      b.disabled=true;
      b.classList.remove('picked');
      if(j===correct)b.classList.add('good');
      else if(j===selected)b.classList.add('bad');
    });
    quiz.querySelector('[role=status]').innerHTML='<aside><strong class="'+(ok?'ok':'no')+'">'+(ok?'Benar!':'Kurang tepat.')+' Jawaban '+letters[correct]+'</strong>'+explanation(q)+'</aside>';
    quiz.querySelector('.actions span').textContent=score+' benar';
    action.textContent=pos===deck.length-1?'Lihat hasil':'Soal berikutnya →';
    action.onclick=()=>{pos++;show()};
    action.scrollIntoView({block:'nearest'});
  };
}
start();
