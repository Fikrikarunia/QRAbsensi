<script>
    import { onMount } from 'svelte';
    import { animate, scroll, inView, stagger } from 'motion';

    export let auth = false;
    export let loginUrl = '/login';
    export let dashboardUrl = '/dashboard';

    let navElement;
    let heroShape1;
    let heroShape2;
    let heroSection;

    onMount(() => {
        // 1. Navbar Scroll Glass Effect
        const handleScroll = () => {
            if(window.scrollY > 50) {
                navElement.classList.add('glass-nav');
            } else {
                navElement.classList.remove('glass-nav');
            }
        };
        window.addEventListener('scroll', handleScroll);

        // 2. Hero Section Entrance Animation (Staggered)
        const heroElements = document.querySelectorAll('.fade-up-element');
        animate(
            heroElements,
            { opacity: [0, 1], y: [30, 0] },
            { 
                duration: 0.8, 
                delay: stagger(0.15),
                easing: [0.175, 0.885, 0.32, 1.275] // Spring effect
            }
        );

        // 3. Parallax Effect for Background Shapes
        scroll(animate(heroShape1, { y: [0, 200] }), {
            target: heroSection,
            offset: ["start start", "end start"]
        });
        scroll(animate(heroShape2, { y: [0, -300], rotate: [0, 45] }), {
            target: heroSection,
            offset: ["start start", "end start"]
        });

        // 4. Feature Cards Scroll Reveal
        inView('.section-header', (info) => {
            animate(info.target, { opacity: 1 }, { duration: 0.8 });
        }, { margin: "-100px" });

        inView('.feature-card-wrapper', (info) => {
            animate(
                info.target,
                { opacity: 1, y: [40, 0] },
                { duration: 0.6, easing: "easeOut" }
            );
        }, { margin: "-50px" });

        // 5. Card Hover Micro-interactions
        const cards = document.querySelectorAll('.feature-card');
        cards.forEach(card => {
            card.addEventListener('mouseenter', () => {
                animate(card, { y: -10, scale: 1.02 }, { duration: 0.3 });
            });
            card.addEventListener('mouseleave', () => {
                animate(card, { y: 0, scale: 1 }, { duration: 0.3 });
            });
        });

        // 6. About Us Scroll Reveal (Asymmetrical Stagger)
        inView('.about-header', (info) => {
            animate(info.target, { opacity: 1, x: [-30, 0] }, { duration: 0.8, easing: "easeOut" });
        }, { margin: "-100px" });

        inView('#about', () => {
            animate(
                '.member-wrapper',
                { opacity: 1, scale: [0.9, 1] },
                { duration: 0.6, delay: stagger(0.15), easing: [0.175, 0.885, 0.32, 1.275] }
            );
        }, { margin: "-150px" });

        return () => {
            window.removeEventListener('scroll', handleScroll);
        };
    });
</script>

<!-- The HTML elements -->
<nav bind:this={navElement} class="navbar navbar-expand-lg fixed-top py-3 transition-all">
    <div class="container">
        <a class="navbar-brand fw-bold text-navy fs-4" href="#top">QR-Attend</a>
        <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
            <span class="navbar-toggler-icon"></span>
        </button>
        <div class="collapse navbar-collapse justify-content-end" id="navbarNav">
            <ul class="navbar-nav gap-3 align-items-center">
                <li class="nav-item">
                    <a class="nav-link fw-medium" href="#features">Fitur</a>
                </li>
                <li class="nav-item">
                    <a class="nav-link fw-medium" href="#about">Tim Kami</a>
                </li>
                {#if auth}
                    <li class="nav-item ms-lg-3">
                        <a href={dashboardUrl} class="btn btn-navy rounded-pill px-4 py-2 fs-6 shadow-sm">Dashboard</a>
                    </li>
                {:else}
                    <li class="nav-item ms-lg-3">
                        <a href={loginUrl} class="btn btn-navy rounded-pill px-4 py-2 fs-6 shadow-sm">Log in</a>
                    </li>
                {/if}
            </ul>
        </div>
    </div>
</nav>

<header bind:this={heroSection} class="min-vh-100-custom d-flex align-items-center position-relative overflow-hidden" id="hero">
    <div bind:this={heroShape1} class="hero-bg-shape shape-1" id="shape1"></div>
    <div bind:this={heroShape2} class="hero-bg-shape shape-2" id="shape2"></div>

    <div class="container hero-content text-center pt-5 mt-5">
        <div class="row justify-content-center">
            <div class="col-lg-9">
                <span class="badge bg-navy text-white rounded-pill px-3 py-2 mb-4 d-inline-block fw-medium fade-up-element" style="opacity: 0">Sistem Presensi Masa Depan</span>
                <h1 class="hero-title fw-bolder mb-4 fade-up-element" style="opacity: 0; transform: translateY(30px)">
                    Validasi Kehadiran Tanpa Celah dengan <span class="text-primary">QR-Attend</span>
                </h1>
                <p class="hero-subtitle mb-5 fade-up-element" style="opacity: 0; transform: translateY(30px)">
                    Platform presensi digital berbasis QR Code interaktif. Cepat, aman, dan meminimalisir penitipan absensi dengan batas waktu maksimal 15 menit.
                </p>
                <div class="d-flex gap-3 justify-content-center flex-wrap fade-up-element" style="opacity: 0; transform: translateY(30px)">
                    <button class="btn-neumorph" id="btnScan">Scan Kehadiran</button>
                    {#if auth}
                        <a href={dashboardUrl} class="btn btn-navy">Dashboard</a>
                    {:else}
                        <a href={loginUrl} class="btn btn-navy">Masuk Dosen</a>
                    {/if}
                </div>
            </div>
        </div>
    </div>
</header>

<section id="features" class="section-padding bg-white position-relative">
    <div class="container">
        <div class="text-center mb-5 section-header" style="opacity: 0">
            <h2 class="fw-bold mb-3">Solusi Presensi Modern</h2>
            <p class="text-muted">Dibangun dengan teknologi terkini untuk efisiensi maksimal.</p>
        </div>
        
        <div class="row g-4">
            <div class="col-md-4 feature-card-wrapper" style="opacity: 0; transform: translateY(40px)">
                <div class="glass-card h-100 feature-card">
                    <div class="icon-box bg-navy text-white rounded-circle d-flex align-items-center justify-content-center mb-4" style="width: 60px; height: 60px;">
                        <svg width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>
                    </div>
                    <h4 class="fw-bold mb-3">Keamanan Waktu</h4>
                    <p class="text-muted mb-0">Setiap sesi memiliki token berbatas waktu maksimal 15 menit untuk meminimalisir celah kecurangan atau titip absen mahasiswa.</p>
                </div>
            </div>
            
            <div class="col-md-4 feature-card-wrapper" style="opacity: 0; transform: translateY(40px)">
                <div class="glass-card h-100 feature-card">
                    <div class="icon-box bg-navy text-white rounded-circle d-flex align-items-center justify-content-center mb-4" style="width: 60px; height: 60px;">
                        <svg width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><line x1="3" y1="9" x2="21" y2="9"></line><line x1="9" y1="21" x2="9" y2="9"></line></svg>
                    </div>
                    <h4 class="fw-bold mb-3">Dashboard Real-time</h4>
                    <p class="text-muted mb-0">Dosen dapat memantau secara langsung jumlah mahasiswa yang telah sukses memindai kode QR selama sesi berlangsung.</p>
                </div>
            </div>

            <div class="col-md-4 feature-card-wrapper" style="opacity: 0; transform: translateY(40px)">
                <div class="glass-card h-100 feature-card">
                    <div class="icon-box bg-navy text-white rounded-circle d-flex align-items-center justify-content-center mb-4" style="width: 60px; height: 60px;">
                        <svg width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline></svg>
                    </div>
                    <h4 class="fw-bold mb-3">REST API Terpadu</h4>
                    <p class="text-muted mb-0">Pertukaran data difasilitasi melalui endpoint API berformat JSON, memberikan stabilitas integrasi ke depan untuk aplikasi.</p>
                </div>
            </div>
        </div>
    </div>
</section>

<section id="about" class="section-padding" style="background-color: var(--off-white);">
    <div class="container">
        <div class="row align-items-center mb-5 about-header" style="opacity: 0">
            <div class="col-lg-6">
                <h2 class="fw-bolder display-5 mb-0">Dikembangkan oleh<br><span class="text-primary">Kelompok 5</span></h2>
            </div>
            <div class="col-lg-6">
                <p class="text-muted fs-5 mt-3 mt-lg-0">Kami adalah tim di balik QR-Attend, mahasiswa Teknik Informatika berdedikasi membangun solusi digital cerdas dan elegan.</p>
            </div>
        </div>

        <div class="row g-4 mt-2">
            <!-- Member 1 -->
            <div class="col-md-6 col-lg-3 member-wrapper" style="opacity: 0; transform: scale(0.9)">
                <div class="about-card shadow-sm member-card">
                    <div style="height:300px; background:linear-gradient(45deg, #1B3A6B, #2A5298); display:flex; align-items:center; justify-content:center;">
                        <span class="text-white opacity-50 fs-1">SA</span>
                    </div>
                    <div class="about-info">
                        <div class="about-role">Project Leader & Integrator</div>
                        <h5 class="fw-bold mb-0">Sayyid Ashhabussnan</h5>
                    </div>
                </div>
            </div>
            
            <!-- Member 2 -->
            <div class="col-md-6 col-lg-3 member-wrapper mt-lg-5" style="opacity: 0; transform: scale(0.9)">
                <div class="about-card shadow-sm member-card">
                    <div style="height:300px; background:linear-gradient(45deg, #1B3A6B, #2A5298); display:flex; align-items:center; justify-content:center;">
                        <span class="text-white opacity-50 fs-1">FK</span>
                    </div>
                    <div class="about-info">
                        <div class="about-role">Backend Developer</div>
                        <h5 class="fw-bold mb-0">Fikri Karunia Agra S.</h5>
                    </div>
                </div>
            </div>

            <!-- Member 3 -->
            <div class="col-md-6 col-lg-3 member-wrapper" style="opacity: 0; transform: scale(0.9)">
                <div class="about-card shadow-sm member-card">
                    <div style="height:300px; background:linear-gradient(45deg, #1B3A6B, #2A5298); display:flex; align-items:center; justify-content:center;">
                        <span class="text-white opacity-50 fs-1">NF</span>
                    </div>
                    <div class="about-info">
                        <div class="about-role">Frontend Developer</div>
                        <h5 class="fw-bold mb-0">Nasrul Fawzi</h5>
                    </div>
                </div>
            </div>

            <!-- Member 4 -->
            <div class="col-md-6 col-lg-3 member-wrapper mt-lg-5" style="opacity: 0; transform: scale(0.9)">
                <div class="about-card shadow-sm member-card">
                    <div style="height:300px; background:linear-gradient(45deg, #1B3A6B, #2A5298); display:flex; align-items:center; justify-content:center;">
                        <span class="text-white opacity-50 fs-1">WW</span>
                    </div>
                    <div class="about-info">
                        <div class="about-role">QA & Tester</div>
                        <h5 class="fw-bold mb-0">Wildan Wibowo</h5>
                    </div>
                </div>
            </div>
        </div>
    </div>
</section>

<footer class="bg-navy text-white py-4">
    <div class="container text-center">
        <p class="mb-0 opacity-75">&copy; 2026 QR-Attend - Kelompok 5 Universitas Jenderal Achmad Yani.</p>
    </div>
</footer>
