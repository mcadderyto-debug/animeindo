const animeIndoData = {
    // 1. TOP 5 HERO SLIDER
    heroSlides: [
        {
            id: "cm-01",
            poster: "https://i.postimg.cc/jjyk4k5F/ems-c-HJk-LWVtcy1hc3Nld-HMvd-HZz-ZWFzb24v-MDBm-ODc2YTEt-Y2Y5Ny00NWJk-LTli-MTEt-MTY3Nj-E5MWIy-M2Zl-Ln.png",
            nameLogo: "https://i.postimg.cc/hG8pdzy3/Chainsaw-Man-English-anime-logo-svg.png",
            tag: "Dark Fantasy",
            dubType: "official", // official | fandub | remake
            title: "Chainsaw Man"
        },
        {
            id: "ranma-01",
            poster: "https://i.postimg.cc/DyZYfXHh/Anime-Ranma12-Remake-Key-Art.jpg",
            nameLogo: "https://i.postimg.cc/V6fWGycL/Ranma-1/2-2024-Anime-Logo.png",
            tag: "Classic Rom-Com",
            dubType: "official",
            title: "Ranma ½ (1989 Remake Audio Sync)"
        },
        {
            id: "ashhfir-01",
            poster: "https://i.postimg.cc/v8Ldxf0K/alya-sometimes-hides-her-feelings-in-russian.jpg",
            nameLogo: "https://i.postimg.cc/q7Ws78dm/6DEFMUi-KUGtd1cwj-Hkcg-MDzo-Ds9.png",
            tag: "Romantic",
            dubType: "official",
            title: "Alya Sometimes Hides Her Feelings in Russian"
        },
        {
            id: "roi-01",
            poster: "https://i.postimg.cc/66dBVDpH/1408060.jpg",
            nameLogo: "https://i.postimg.cc/PJd4MgCH/The-Ramparts-of-Ice-anime-logo.png",
            tag: "High School Romance",
            dubType: "official",
            title: "The Ramparts of Ice"
        },
        {
            id: "jjk-01",
            poster: "https://i.postimg.cc/D05DjQNB/jujutsu-kaisen-mobile-game-an-1.jpg",
            nameLogo: "https://i.postimg.cc/VL3XmBWf/Jujutsu-Kaisen-logo.png",
            tag: "Trending Now",
            dubType: "official",
            title: "Jujutsu Kaisen"
        }
    ],

    // 2. HOME PAGE CATEGORY SECTIONS
    sections: {
        todayNewEpisode: ["takopi-01", "5cm-01", "lubtcn-01", "ranma-01"],
        newAnime: ["takopi-01", "5cm-01", "sg-01", "mog-01", "ttseog-01", "wha-01"],
        trendingNow: ["bluebox-01", "jjk-01", "op-01", "opm-01", "polar-01", "lg-01"],
        darkFantasy: ["takopi-01", "cm-01", "brk-01", "jjk-01"],
        animeFilm: ["takopi-01", "sg-01", "ttseog-01", "yn-01", "asv-01", "pancreas-01"],
        romCom: ["ranma-01", "fmt-01", "rag-01", "tomo-01", "ranma-old-01", "hori-01", "ashhfir-01"],
        highSchoolRomance: ["ashhfir-01", "polar-01", "lubtcn-01", "fmt-01"],
        protagonist: ["tr-01", "drs-01", "opm-01", "yamada-01"],
        upcoming: ["wbu-01", "dandadan-s3", "dandadan-movie"]
    },

    // 2B. UPCOMING ANIME DETAILS (release ke waqt sections.upcoming se id hata do)
    upcomingMeta: {
        "wbu-01": {
            id: "wbu-01",
            title: "Window Between Us",
            poster: "https://i.postimg.cc/wBcf8GZc/filters-quality(95)format(webp).png",
            logo: "https://i.postimg.cc/x87g3DND/Window-between-us-logo-svg.png",
            releaseYear: "2027",
            releaseDate: "2027 (TBA)",
            dubLabel: "Official Hindi",
            dubType: "official",
            genres: ["Adventure", "Supernatural", "Sci-Fi", "Drama"],
            statusText: "Upcoming • Official Hindi Dub",
            description: "Ek anokhi sci-fi aur supernatural adventure kahani jisme do duniyaon ke beech khuli ek window waqt aur rishton ko badal deti hai."
        },
        "dandadan-s3": {
            id: "dandadan-s3",
            title: "Dandadan Season 3",
            poster: "https://i.postimg.cc/jj5j4Jvy/filters-quality(95)format(webp)-(1).png",
            logo: "",
            releaseYear: "2027",
            releaseDate: "July 2027",
            dubLabel: "Official Hindi Dub",
            dubType: "official",
            genres: ["Supernatural", "Action", "Comedy", "Romance"],
            statusText: "Upcoming • Official Hindi Dub",
            noteStyle: "dark-fantasy",
            seasonNoteTitle: "Season 3 Update",
            seasonNoteStyle: "gold",
            seasonNote: "Official Hindi Dub ke saath July 2027 target kiya gaya hai; final episodes aur poster updates aane par yahan sync ho jayenge.",
            description: "Momo aur Okarun ki occult aur alien battles ka naya season — Official Hindi Dub ke saath July 2027 mein."
        },
        "dandadan-movie": {
            id: "dandadan-movie",
            title: "Dandadan: The Movie",
            poster: "https://i.postimg.cc/Gm90MJ0W/filters-quality(95)format(webp)-(2).png",
            logo: "",
            releaseYear: "2028",
            releaseDate: "2028",
            dubLabel: "Official Hindi Dub",
            dubType: "official",
            genres: ["Supernatural", "Action", "Comedy", "Adventure"],
            statusText: "Upcoming • Official Hindi Dub",
            noteStyle: "advance",
            seasonNoteTitle: "Movie Note",
            seasonNoteStyle: "sci-fi",
            seasonNote: "Big-screen theatrical / special release window 2028 ke liye planned hai.",
            description: "Dandadan duniya ka big-screen movie event — Official Hindi Dub ke saath 2028 mein."
        }
    },

    // 3. MASTER ANIME LIST (dubType: "official" | "fandub" | "remake")
    allAnimes: [
        { id: "jjk-01", title: "Jujutsu Kaisen", poster: "https://i.postimg.cc/fy1PC8rh/season-3.jpg", episodes: "EP 24", dubType: "official", genres: ["Dark Fantasy", "Action"] },
        { id: "yn-01", title: "Your Name", poster: "https://i.postimg.cc/YCY5nw7v/e6380d94b9a72ddcec28e1fc883120fc.jpg", episodes: "Movie", dubType: "official", genres: ["Romance", "Adventure"] },
        { id: "cm-01", title: "Chainsaw Man", poster: "https://i.postimg.cc/jjyk4k5F/ems-c-HJk-LWVtcy1hc3Nld-HMvd-HZz-ZWFzb24v-MDBm-ODc2YTEt-Y2Y5Ny00NWJk-LTli-MTEt-MTY3Nj-E5MWIy-M2Zl-Ln.png", episodes: "EP 12", dubType: "official", genres: ["Dark Fantasy", "Action"] },
        { id: "ashhfir-01", title: "Alya The Russian Girl", poster: "https://i.postimg.cc/YSHDSKfH/MV5BNjg0YTVj-NTIt-ZTI1ZC00MDZl-LTll-Yj-Qt-MDY0ODMx-NDdl-Yj-Y3Xk-Ey-Xk-Fqc-Gc-V1.jpg", episodes: "EP 12", dubType: "official", genres: ["Romance", "High School"] },

        // Fan Dub & Remake Dub Examples
        { id: "roi-01", title: "The Ramparts of Ice", poster: "https://i.postimg.cc/bvTF6CwS/filters-quality(95)format(webp)-(2).jpg", episodes: "EP 2", dubType: "fandub", genres: ["Romance", "Slice of Life"] },
        { id: "ranma-01", title: "Ranma ½", poster: "https://i.postimg.cc/HWQ33vvM/MV5BNGNk-Zj-Qy-ZGUt-M2Q1Mi00Zm-M0LTkx-NGUt-OTZi-MGRi-YTBk-MWYx-Xk-Ey-Xk-Fqc-Gc-V1-FMjpg-UX1000.jpg", episodes: "34", dubType: "official", genres: ["Rom-Com", "Action"] },
        { id: "fmt-01", title: "From Me to You (Kimi ni Todoke)", poster: "https://i.postimg.cc/767vK1jx/You-and-I-Are-Polar-Opposites.webp", episodes: "Fan Dub", dubType: "fandub", genres: ["Romance", "High School"] },
        {
            id: "ranma-old-01",
            title: "Ranma ½ (1989 Classic)",
            poster: "https://i.postimg.cc/kgcYM54Q/images.jpg",
            episodes: "EP 1",
            dubType: "fandub",
            genres: ["Rom-Com", "Martial Arts", "Comedy"]
        },

        // New Animes
        { id: "polar-01", title: "You and I Are Polar Opposites", poster: "https://i.postimg.cc/767vK1jx/You-and-I-Are-Polar-Opposites.webp", episodes: "New", dubType: "official", genres: ["Romance", "High School"] },
        { id: "wha-01", title: "Witch Hat Atelier", poster: "https://i.postimg.cc/fTssgFwp/filters-quality(95)format(webp).jpg", episodes: "Coming Soon", dubType: "official", genres: ["Fantasy", "Adventure"] },
        { id: "gfn-01", title: "Go for it Nakamura-kun!!", poster: "https://i.postimg.cc/vH5B4fm0/MV5BMm-Rj-Ym-Zj-MGIt-MGQ1Mi00OTZm-LThm-MTIt-Yj-Mx-ZWZh-NWNj-Njcz-Xk-Ey-Xk-Fqc-Gc-V1.jpg", episodes: "New", dubType: "fandub", genres: ["Rom-Com", "Comedy"] },
        { id: "gl-01", title: "GoodBye Lara", poster: "https://i.postimg.cc/3rSQrR7v/filters-quality(95)format(webp)-(3).jpg", episodes: "New", dubType: "fandub", genres: ["Fantasy", "Drama"] },
        {
            id: "lubtcn-01",
            title: "Love Unseen Beneath The Clear Night",
            poster: "https://i.postimg.cc/h4zBf5fw/MV5BNz-Iw-Nm-Yx-Mm-Ut-Mz-A0Zi00Nm-E4LTk4NDEt-MWFk-OGM0Mz-Ji-Yjcz-Xk-Ey-Xk-Fqc-Gc-V1-FMjpg-UX1000.jpg",
            episodes: "EP 12",
            dubType: "official",
            genres: ["Romance", "Drama", "Rom-Com", "Comedy", "Emotional", "Slice of Life"]
        },

        // Trending & Others
        { id: "op-01", title: "One Piece", poster: "https://i.postimg.cc/1ty1XVfg/filters-quality(95)format(webp)-(1).jpg", episodes: "EP 1100+", dubType: "official", genres: ["Adventure", "Action"] },
        { id: "opm-01", title: "One-Punch Man", poster: "https://i.postimg.cc/kgykZXjT/MV5BNz-Mw-OGQ5MWIt-Nz-E3My00ZDYy-LTk4Nz-At-ZWIy-YWI0NTZh-Yz-Y0Xk-Ey-Xk-Fqc-Gc-V1.jpg", episodes: "S2", dubType: "official", genres: ["Action", "Comedy"] },
        { id: "lg-01", title: "Liar Game", poster: "https://i.postimg.cc/W4v1m3dp/MV5BZWY1NGMw-Y2Ut-Zj-Ez-NS00YTI3LTlh-NWMt-ZDIz-OGNk-NGUx-Mz-Ax-Xk-Ey-Xk-Fqc-Gc-V1.jpg", episodes: "New", dubType: "fandub", genres: ["Psychological", "Thriller"] },
        { id: "brk-01", title: "Berserk", poster: "https://i.postimg.cc/9F92x25r/MV5BOTY0ZGMw-Zm-Et-NDVm-My00OWJm-LWFl-Nj-Et-MGZk-NTdl-N2Ez-OWVm-Xk-Ey-Xk-Fqc-Gc-V1.jpg", episodes: "EP 25", dubType: "fandub", genres: ["Dark Fantasy", "Action"] },
        { id: "rez-01", title: "Re:Zero", poster: "https://i.postimg.cc/c4txVYYd/MV5BOTIy-NGIz-Y2Et-Yj-My-ZS00Y2M0LWE4MTkt-Nm-Q3Y2Iw-ZTBh-NWE2Xk-Ey-Xk-Fqc-Gc-V1.jpg", episodes: "S3", dubType: "official", genres: ["Dark Fantasy", "Isekai"] },
        {
            id: "bluebox-01",
            title: "Blue Box",
            poster: "https://i.postimg.cc/T3DyYG59/MV5BMTI1OTE2ZWQt-OWI0NC00ZTZh-LTgw-ZTEt-Nm-Jh-ZGVm-OWFm-OGJl-Xk-Ey-Xk-Fqc-Gc-V1.jpg",
            episodes: "EP 1 • 480p",
            dubType: "official",
            genres: ["Romance", "Sports", "High School", "Slice of Life"]
        },
        {
            id: "sg-01",
            title: "Summer Ghost",
            poster: "https://i.postimg.cc/BbtgZcxX/ems-c-HJk-LWVtcy1hc3Nld-HMvb-W92a-WVz-Lz-Jk-YTgw-ODZh-LWE3NDMt-NGFm-MC05MTVi-LTVm-Zm-Vk-Mm-Y5OGQ0Zi5.jpg",
            episodes: "Movie • 480p",
            dubType: "fandub",
            genres: ["Supernatural", "Drama", "Emotional"]
        },
        {
            id: "mog-01",
            title: "My Onii Girl",
            poster: "https://i.postimg.cc/XqCp5B2N/images-(3).jpg",
            episodes: "Movie • 1080p",
            dubType: "official",
            genres: ["Slice of Life", "Drama", "Emotional"]
        },

        // Films
        { id: "wwy-01", title: "Weathering With You", poster: "https://i.postimg.cc/Nj04sssx/MV5BMm-Ji-YWI4Zjkt-Mzgy-ZS00Mj-Bi-LThm-OTYt-ZWJm-OTUz-OTFk-MTFi-Xk-Ey-Xk-Fqc-Gc-V1.jpg", episodes: "Movie", dubType: "official", genres: ["Romance", "Fantasy"] },
        { id: "asv-01", title: "A Silent Voice", poster: "https://i.postimg.cc/Dfdd1Jmv/MV5BOTFi-Nz-Ri-OWEt-YTQw-Ny00Nm-Ri-LWE0ZWYt-NTE0Yj-Ex-Zj-Fm-Zjkw-Xk-Ey-Xk-Fqc-Gc-V1.jpg", episodes: "Movie", dubType: "official", genres: ["Drama", "Romance"] },
        { id: "pancreas-01", title: "I Want to Eat Your Pancreas", poster: "https://i.postimg.cc/pXrhypjv/let-me-eat-your-pancreas-2017-live-action-film-vs-i-want-to-v0-gpvnihogwke21.jpg", episodes: "Movie", dubType: "official", genres: ["Drama", "Romance"] },
        { id: "szm-01", title: "Suzume", poster: "https://i.postimg.cc/mrbmFYyh/91m-S9p-S8Nn-L.jpg", episodes: "Movie", dubType: "official", genres: ["Adventure", "Fantasy"] },
        {
            id: "ttseog-01",
            title: "The Tunnel to Summer, the Exit of Goodbyes",
            poster: "https://i.postimg.cc/Qxqs4zHs/MV5BZTgw-OWZk-MTMt-Mzg3ZC00ZDcx-LWFi-OTIt-ZWJm-YTUw-Ym-Ux-Y2Vh-Xk-Ey-Xk-Fqc-Gc-V1.jpg",
            episodes: "Movie • 480p",
            dubType: "fandub",
            genres: ["Romance", "Drama", "Supernatural", "Emotional"]
        },

        // Rom-Com & School
        { id: "rag-01", title: "Rent a Girlfriend", poster: "https://i.postimg.cc/SKYcRVnC/MV5BNThi-MDM2MTkt-NGMw-Yi00NTY3LWEy-Mz-Qt-NDg1NDBl-YWIw-YTU3Xk-Ey-Xk-Fqc-Gc-V1-FMjpg-UX1000.jpg", episodes: "S3", dubType: "official", genres: ["Rom-Com", "Romance"] },
        { id: "tomo-01", title: "Tomo-chan is a Girl!!", poster: "https://i.postimg.cc/2ycDPjjH/MV5BMz-Qx-Mzg3N2Et-N2Mz-NC00ZTg0LWJh-NGYt-ZWU2Y2Rl-ZTg1MGNl-Xk-Ey-Xk-Fqc-Gc-V1-FMjpg-UX1000.jpg", episodes: "EP 13", dubType: "official", genres: ["Rom-Com", "Comedy"] },
        { id: "hori-01", title: "Horimiya", poster: "https://i.postimg.cc/RVptTcmH/MV5BNGFj-M2M0MTYt-M2Ix-Mi00MWQ0LWIy-NTYt-MGE0Yz-Ay-Mj-A1N2Zh-Xk-Ey-Xk-Fqc-Gc-V1.jpg", episodes: "EP 13", dubType: "official", genres: ["Rom-Com", "High School"] },
        { id: "mdud-01", title: "My Dress up Darling", poster: "https://i.postimg.cc/RhG8Ngj5/MV5BYm-Jh-Yjgz-YTQt-Mz-Mx-Yi00NTky-LWI2MWIt-NTgx-Njk1Nz-U0Ym-Qz-Xk-Ey-Xk-Fqc-Gc-V1.jpg", episodes: "EP 12", dubType: "official", genres: ["Rom-Com", "High School"] },
        {
            id: "takopi-01",
            title: "Takopi's Original Sin",
            poster: "https://i.postimg.cc/vZdzMVC5/MV5BYm-Rk-N2I1OGEt-OWM3Yi00Nj-Vi-LWJj-MDkt-YTNm-ZTMx-Yj-Bi-NTU3Xk-Ey-Xk-Fqc-Gc-V1.jpg",
            episodes: "6 Eps",
            dubType: "official",
            genres: ["Dark Fantasy", "Dark Psychological", "Drama"]
        },
        {
            id: "5cm-01",
            title: "5 Centimeters Per Second",
            poster: "https://i.postimg.cc/RZ6Brj5P/MV5BZTI5Yj-I2Nm-Ut-ZDdl-Ni00ZWY3LTkz-NTEt-N2Vi-Mj-Uy-Mm-Jj-ODZm-Xk-Ey-Xk-Fqc-Gc-V1.jpg",
            episodes: "Movie",
            dubType: "fandub",
            genres: ["Romance", "Drama", "Sad", "Protagonist"]
        },
        {
            id: "dandadan-01",
            title: "Dan Da Dan",
            poster: "https://i.postimg.cc/7Zc7FpVj/season-2.jpg",
            episodes: "EP 24",
            dubType: "official",
            genres: ["Supernatural", "Action", "Comedy", "Romance"]
        },
        {
    id: "dxd-01",
    title: "High School DxD",
    poster: "https://i.postimg.cc/bJxXsLQn/MV5BODVh-MWE1Njct-Yjcw-MC00Mz-Qw-LWI5Yz-It-MTcy-MTNi-Nm-E5MTFj-Xk-Ey-Xk-Fqc-Gc-V1.jpg",
    episodes: "S1–S4 • 48 EPs",
    dubType: "fandub",
    genres: ["Action", "Comedy", "Supernatural", "Ecchi"]
},
{
    id: "shikimori-01",
    title: "Shikimori's Not Just a Cutie",
    poster: "https://i.postimg.cc/RZ6DWXmQ/MV5BYz-M0MGRl-Mz-Et-MWIw-Ni00Zj-Az-LWIz-ODIt-MDNl-Nm-M0MGU4MTY5Xk-Ey-Xk-Fqc-Gc-V1.jpg",
    episodes: "EP 12",
    dubType: "fandub",
    genres: ["Romance", "Rom-Com", "High School", "Slice of Life"]
},

        // Protagonist
        { id: "tr-01", title: "Tokyo Revengers", poster: "https://i.postimg.cc/J4567YjQ/MV5BNGYz-Mj-Bh-MTMt-M2Q4YS00OGMy-LTk2ZWIt-YTg3MDk2YWIx-Nm-Vk-Xk-Ey-Xk-Fqc-Gc-V1.jpg", episodes: "S3", dubType: "fandub", genres: ["Action", "Drama"] },
        { id: "drs-01", title: "Dr. Stone", poster: "https://i.postimg.cc/mZFK4SXc/71tw-LW9Pj-KL-AC-UF894-1000-QL80.jpg", episodes: "S3", dubType: "official", genres: ["Adventure", "Sci-Fi"] },
        { id: "yamada-01", title: "My Love Story with Yamada", poster: "https://i.postimg.cc/KYHsSKtj/MV5BOGU4Nz-Q3Yz-Qt-OTU4MC00ZGMz-LThl-OGMt-ODMz-ODg3Yz-M1Mzg2Xk-Ey-Xk-Fqc-Gc-V1-FMjpg-UX1000.jpg", episodes: "EP 13", dubType: "official", genres: ["Rom-Com", "Romance"] }
    ]
};
