document.addEventListener('DOMContentLoaded', () => {
    // ==========================================
    // 1. كود صفحة السبحة الإلكترونية
    // ==========================================
    try {
        const sebhaContainer = document.querySelector('.sebha');
        if (sebhaContainer) {
            const sebhaButtons = sebhaContainer.querySelectorAll('button');
            sebhaButtons.forEach(button => {
                const originalText = button.textContent;
                let counter = 0;
                button.addEventListener('click', () => {
                    counter++;
                    button.innerHTML = `${originalText} <br> <span style="color: #0f9b0f; font-weight: bold; font-size: 24px;">(${counter})</span>`;
                    button.style.transform = "scale(0.95)";
                    setTimeout(() => button.style.transform = "scale(1)", 100);
                });
            });
        }
    } catch (err) { console.error("خطأ في السبحة:", err); }

    // ==========================================
    // 2. كود صفحة الأذكار
    // ==========================================
    try {
        const azkarContainer = document.querySelector('.azkar');
        if (azkarContainer) {
            const paragraphs = azkarContainer.querySelectorAll('p');
            paragraphs.forEach(p => {
                p.style.cursor = "pointer";
                p.addEventListener('click', () => {
                    if (p.style.textDecoration === "line-through") {
                        p.style.textDecoration = "none";
                        p.style.opacity = "1";
                    } else {
                        p.style.textDecoration = "line-through";
                        p.style.opacity = "0.5";
                    }
                });
            });
        }
    } catch (err) { console.error("خطأ في الأذكار:", err); }

    // ==========================================
    // 3. كود الفهرس والانتقال لصفحة القراءة (swar.html)
    // ==========================================
    try {
        const surahContainer = document.getElementById('surah-container');
        if (surahContainer) {
            fetch('surahs.json')
                .then(res => res.json())
                .then(surahsData => {
                    surahContainer.innerHTML = "";
                    surahsData.forEach(surah => {
                        const surahCard = document.createElement('div');
                        surahCard.classList.add('surah-card');
                        surahCard.innerHTML = `
                            <div class="surah-info">
                                <span class="surah-number">${surah.id}</span>
                                <h3>سورة ${surah.name}</h3>
                            </div>
                            <div class="surah-details">
                                <p>نوعها: ${surah.type}</p>
                                <p>آياتها: ${surah.verses}</p>
                            </div>
                        `;
                        surahCard.addEventListener('click', () => {
                            window.location.href = `read.html?id=${surah.id}&name=${encodeURIComponent(surah.name)}`;
                        });
                        surahContainer.appendChild(surahCard);
                    });
                })
                .catch(err => {
                    surahContainer.innerHTML = "<p>عذراً، فشل تحميل الفهرس.</p>";
                    console.error(err);
                });
        }
    } catch (err) { console.error("خطأ في الفهرس:", err); }

    // ==========================================
    // 4. كود صفحة القراءة (read.html)
    // ==========================================
    try {
        const quranReadContainer = document.getElementById('quran-read-container');
        if (quranReadContainer) {
            const urlParams = new URLSearchParams(window.location.search);
            const surahId = urlParams.get('id');
            const surahName = urlParams.get('name');
            const titleElement = document.getElementById('surah-title');

            if (titleElement && surahName) {
                titleElement.textContent = `سورة ${surahName}`;
            }

            if (surahId) {
                fetch(`https://api.alquran.cloud/v1/surah/${surahId}`)
                    .then(res => res.json())
                    .then(data => {
                        const ayahs = data.data.ayahs;
                        let surahText = "";
                        ayahs.forEach(ayah => {
                            surahText += ` ${ayah.text} <span class="ayah-num">(${ayah.numberInSurah})</span> `;
                        });
                        quranReadContainer.innerHTML = `<div class="quran-text">${surahText}</div>`;
                    })
                    .catch(err => {
                        quranReadContainer.innerHTML = "<p>فشل تحميل الآيات، تحقق من الإنترنت.</p>";
                    });
            }
        }
    } catch (err) { console.error("خطأ في القراءة:", err); }

    // ==========================================
    // 5. كود صفحة سماع القرآن الكريم (swar-listen.html)
    // ==========================================
    try {
        const audioContainer = document.getElementById('audio-surah-container');
        const audioPlayer = document.getElementById('main-audio-player');
        const playingTitle = document.getElementById('playing-surah-title');
        const sheikhPhotosDiv = document.querySelector('.sheikh-photos');

        // خريطة السيرفرات لجميع الشيوخ في صفحتك
        const sheikhServers = {
            "محمود خليل الحصري": "https://server8.mp3quran.net/lhusr/",
            "خالد الجليل": "https://server10.mp3quran.net/jleel/",
            "احمد العجمي": "https://server10.mp3quran.net/ajm/",
            "الشاطري": "https://server11.mp3quran.net/shatri/",
            "الشحات أنور": "https://server12.mp3quran.net/shah/",
            "حسن صالح": "https://server8.mp3quran.net/hsn/",
            "سعد الغامدي": "https://server7.mp3quran.net/s_gmd/",
            "سعود الشريم": "https://server7.mp3quran.net/shur/",
            "عبدالباسط عبدالصمد": "https://server7.mp3quran.net/basit/",
            "عبدالرحمن السديسي": "https://server11.mp3quran.net/sds/",
            "عبدالعزيز الزهراني": "https://server9.mp3quran.net/zahrani/",
            "عبدالله بصفر": "https://server6.mp3quran.net/bsfr/",
            "عبدالله كامل": "https://server16.mp3quran.net/kamal/",
            "علي الحذيفي": "https://server9.mp3quran.net/hudh/",
            "علي جابر": "https://server11.mp3quran.net/jbr/",
            "فارس عباد": "https://server8.mp3quran.net/frs_a/",
            "ماهر المعيقلي": "https://server12.mp3quran.net/maher/",
            "محمد المحيسني": "https://server11.mp3quran.net/mhsne/",
            "محمد أيوب": "https://server8.mp3quran.net/ayoub/",
            "محمد جبريل": "https://server8.mp3quran.net/jbrl/",
            "محمد صديق المنشاوي": "https://server11.mp3quran.net/minsh/",
            "محمود البنا": "https://server8.mp3quran.net/bna/",
            "مشاري راشد العفاسي": "https://server8.mp3quran.net/afs/",
            "مصطفى اسماعيل": "https://server8.mp3quran.net/mustafa/",
            "ناصر القطامي": "https://server6.mp3quran.net/qtm/",
            "نورين صديق": "https://server11.mp3quran.net/noreen/",
            "وديع اليمني": "https://server13.mp3quran.net/wdee3/",
            "ياسر الدوسري": "https://server11.mp3quran.net/yasser/",
            "ياسين الجزائري": "https://server12.mp3quran.net/qari/"
        };

        let currentSheikhServer = "https://server8.mp3quran.net/lhusr/";
        let currentSheikhName = "محمود خليل الحصري";

        // تجميع الصور والأسماء في كروت تفاعلية
        if (sheikhPhotosDiv) {
            const children = Array.from(sheikhPhotosDiv.children);
            sheikhPhotosDiv.innerHTML = ''; 

            for (let i = 0; i < children.length; i += 2) {
                const img = children[i];
                const h2 = children[i + 1];

                if (img && h2) {
                    const sheikhCard = document.createElement('div');
                    sheikhCard.classList.add('sheikh-card');
                    if (i === 0) sheikhCard.classList.add('active-sheikh');

                    sheikhCard.appendChild(img.cloneNode(true));
                    sheikhCard.appendChild(h2.cloneNode(true));

                    sheikhCard.addEventListener('click', () => {
                        document.querySelectorAll('.sheikh-card').forEach(card => card.classList.remove('active-sheikh'));
                        sheikhCard.classList.add('active-sheikh');

                        const nameText = h2.textContent.trim();
                        if (sheikhServers[nameText]) {
                            currentSheikhServer = sheikhServers[nameText];
                            currentSheikhName = nameText;
                            playingTitle.textContent = `تم اختيار: الشيخ ${currentSheikhName}. اختر سورة للاستماع.`;
                        }
                    });
                    sheikhPhotosDiv.appendChild(sheikhCard);
                }
            }
        }

        // جلب السور من surahs.json وعرضها للاستماع
        if (audioContainer) {
            audioContainer.innerHTML = "<p style='color:white; text-align:center;'>جاري تحميل السور...</p>";
            
            fetch('surahs.json')
                .then(res => {
                    if (!res.ok) throw new Error("فشل فتح ملف surahs.json");
                    return res.json();
                })
                .then(surahsData => {
                    audioContainer.innerHTML = "";
                    surahsData.forEach(surah => {
                        const card = document.createElement('div');
                        card.classList.add('surah-card', 'audio-card');
                        card.innerHTML = `
                            <div class="surah-info">
                                <span class="surah-number">▶️</span>
                                <h3>سورة ${surah.name}</h3>
                            </div>
                            <div class="surah-details">
                                <p>نوعها: ${surah.type} | آياتها: ${surah.verses}</p>
                            </div>
                        `;

                        // تشغيل السورة عند الضغط
                        card.addEventListener('click', () => {
                            const formattedId = String(surah.id).padStart(3, '0');
                            const audioUrl = `${currentSheikhServer}${formattedId}.mp3`;
                            
                            // تعديل طريقة التمرير للمشغل لتفادي خطأ الـ Unsupported Source
                            audioPlayer.src = audioUrl;
                            audioPlayer.load();
                            playingTitle.textContent = `مستمع الآن: سورة ${surah.name} بصوت الشيخ ${currentSheikhName}`;
                            
                            audioPlayer.play().catch(err => {
                                console.error("خطأ أثناء تشغيل الصوت:", err);
                            });

                            document.querySelectorAll('.audio-card').forEach(c => c.style.borderColor = '#e0e0e0');
                            card.style.borderColor = '#0f9b0f';
                        });

                        audioContainer.appendChild(card);
                    });
                })
                .catch(err => {
                    console.error("خطأ في تحميل السور:", err);
                    audioContainer.innerHTML = "<p style='color:red; text-align:center;'>حدث خطأ أثناء تحميل السور. تأكد من وجود surahs.json.</p>";
                });
        }
    } catch (err) { console.error("خطأ في قسم الاستماع:", err); }
});