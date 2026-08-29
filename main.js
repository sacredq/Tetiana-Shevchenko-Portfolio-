// loading page
document.addEventListener("DOMContentLoaded", () => {
    const loadingPage = document.getElementById("loading-page");
    const loadingBar = document.getElementById("loading-bar");
    const loadingText = document.getElementById("loading-perc-text");

    let progress = 0;

    const LoadingInterval = setInterval( () => {
        progress += Math.random() * 15;

        if(progress >= 100){
            progress = 100;
            clearInterval(LoadingInterval);

            setTimeout(() => {
                loadingPage.style.opacity = "0";
                loadingPage.style.pointerEvents = "none";
            })
        }

        loadingBar.style.width = progress + "%";
        loadingText.textContent = Math.round(progress) + "%";
    }, 125);
});

// AOS ANIMATIONS
document.addEventListener("DOMContentLoaded", () => {
    AOS.init({
        offset: 100,
        duration: 1000,
    });
});

document.querySelectorAll(".phone").forEach(phone => {

    const video = phone.querySelector("video");
    const btn = phone.querySelector(".play-btn");

    btn.addEventListener("click", () => {

        if(video.paused){

            video.play();
            btn.style.opacity = "0";

        }else{

            video.pause();
            btn.style.opacity = "1";

        }

    });

    video.addEventListener("pause", () => {
        btn.style.opacity = "1";
    });

    video.addEventListener("ended", () => {
        btn.style.opacity = "1";
    });

});

// SETTING THE ACTIVE BAR ON NAVIGATION
const headerLinks = document.querySelectorAll(".header-links a");
const homeSectionLink = document.getElementById("home-section-link");

function headerLink(){
    const scrollY = window.pageYOffset;

    sections.forEach(currentSection => {
        const sectionHeight = currentSection.offsetHeight;
        const sectionTop = currentSection.offsetTop - 100;
        const sectionId = currentSection.getAttribute("id");

        if(scrollY >= sectionTop && scrollY < sectionTop + sectionHeight){
            headerLinks.forEach(currentLink => {
                currentLink.classList.remove("active");
                if(currentLink.getAttribute("href") === `#${sectionId}`){
                    currentLink.classList.add("active");
                } 
            })
        }
    });
}

window.addEventListener("DOMContentLoaded", headerLink);
window.addEventListener("scroll", headerLink);
const sections = document.querySelectorAll("section");

// FAQ

const items = document.querySelectorAll(".faq-item");

items.forEach(item => {

    const button = item.querySelector(".faq-question");

    button.addEventListener("click", () => {

        const alreadyOpen = item.classList.contains("active");

        items.forEach(i => {

            i.classList.remove("active");

            i.querySelector(".faq-answer").style.maxHeight = null;

        });

        if(!alreadyOpen){

            item.classList.add("active");

            const answer = item.querySelector(".faq-answer");

            answer.style.maxHeight = answer.scrollHeight + "px";

        }

    });

});

window.addEventListener("load",()=>{

    const first=document.querySelector(".faq-item.active");

    if(first){

        const answer=first.querySelector(".faq-answer");

        answer.style.maxHeight=answer.scrollHeight+"px";

    }

});

// bars menu 
const barsIcon = document.getElementById("bars-icon");
const headerMenu = document.getElementById("header-links");

barsIcon.addEventListener("click", () => {
    headerMenu.classList.toggle("openManage");

    barsIcon.classList.toggle("fa-xmark");
    barsIcon.classList.toggle("fa-bars");
})


// WORKS
const videoBtn = document.getElementById("videoBtn");
const photoBtn = document.getElementById("photoBtn");

const videosGallery = document.getElementById("videosGallery");
const photosGallery = document.getElementById("photosGallery");

videosGallery.classList.add("active-gallery");

videoBtn.addEventListener("click", () => {
    videoBtn.classList.add("active");
    photoBtn.classList.remove("active");

    videosGallery.classList.add("active-gallery");
    photosGallery.classList.remove("active-gallery");
    
    // Add this to recalculate animation trigger positions
    AOS.refresh(); 
});

photoBtn.addEventListener("click", () => {
    photoBtn.classList.add("active");
    videoBtn.classList.remove("active");

    photosGallery.classList.add("active-gallery");
    videosGallery.classList.remove("active-gallery");
    
    // Add this to recalculate animation trigger positions
    AOS.refresh(); 
});

// hidden works items

/* =========================
   SHOW MORE - VIDEOS
========================= */

const showMoreVideosBtn = document.getElementById("showMoreVideos");
const hiddenVideos = document.querySelectorAll(
    "#videosGallery .phone.hidden-work"
);

let videosShown = false;

showMoreVideosBtn.addEventListener("click", () => {

    videosShown = !videosShown;

    hiddenVideos.forEach(video => {
        video.classList.toggle("show", videosShown);
    });

    showMoreVideosBtn.classList.toggle("open", videosShown);

    if (videosShown) {

        showMoreVideosBtn.innerHTML = `
            Show Less
            <i class="fa-solid fa-chevron-up"></i>
        `;

    } else {

        showMoreVideosBtn.innerHTML = `
            Show More
            <i class="fa-solid fa-chevron-down"></i>
        `;

    }

    /* Refresh AOS after elements become visible */
    setTimeout(() => {
        AOS.refresh();
    }, 100);

});


/* =========================
   SHOW MORE - PHOTOS
========================= */

const showMorePhotosBtn = document.getElementById("showMorePhotos");
const hiddenPhotos = document.querySelectorAll(
    "#photosGallery .photo-card.hidden-work"
);

let photosShown = false;

showMorePhotosBtn.addEventListener("click", () => {

    photosShown = !photosShown;

    hiddenPhotos.forEach(photo => {
        photo.classList.toggle("show", photosShown);
    });

    showMorePhotosBtn.classList.toggle("open", photosShown);

    if (photosShown) {

        showMorePhotosBtn.innerHTML = `
            Show Less
            <i class="fa-solid fa-chevron-up"></i>
        `;

    } else {

        showMorePhotosBtn.innerHTML = `
            Show More
            <i class="fa-solid fa-chevron-down"></i>
        `;

    }

    /* Refresh AOS */
    setTimeout(() => {
        AOS.refresh();
    }, 100);

});