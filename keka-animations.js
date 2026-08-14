gsap.registerPlugin(ScrollTrigger);

// ------------------------
// LENIS
// ------------------------

const lenis = new Lenis({
    duration: 1.2,
    smoothWheel: true,
    wheelMultiplier: 1,
    touchMultiplier: 1,
    autoRaf: false
});

lenis.on("scroll", ScrollTrigger.update);

gsap.ticker.add((time) => {
    lenis.raf(time * 1000);
});

gsap.ticker.lagSmoothing(0);

// ------------------------
// H2 Animation
// ------------------------

gsap.fromTo(
    "h1",
    {
        opacity: 0,
        y: 16,
        scale: 0.985,
    },
    {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 2,
        ease: "expo.out",
        delay: 0.15,
        clearProps: "transform"
    }
);

gsap.fromTo(
    ".label, .banner-subheading, #banner-wrapper p:not(.counter_sec p)",
    {
        opacity: 0,
        scale: 0.87
    },
    {
        opacity: 1,
        scale: 1,
        duration: 1.8,
        ease: "expo.out",
        delay: 0.6,
        clearProps: "transform"
    }
);

gsap.utils.toArray(".sub-head").forEach((subHead) => {
    if (subHead.closest("#parallax_content")) return;

gsap.fromTo(
    subHead,
    {
        opacity: 0,
        y:40,
    },
    {
        opacity: 1,
        y:0,
        duration: 1.8,
        ease: "expo.out",
        clearProps: "opacity",
        scrollTrigger: {
            trigger: subHead,
            start: "top 88%",
            once: true
        }
    }
);

});

gsap.to(".float-img", {
    scale: 1.16,
    ease: "none",
    scrollTrigger: {
        trigger: ".float-img",
        start: "top 600px",
        end: "top 200px",
        scrub: true,
        invalidateOnRefresh: true
    }
});

gsap.to(".banner-mountain", {
    y: 100,
    ease: "none",
    scrollTrigger: {
        trigger: ".float-img",
        start: "top 400px",
        end: "top 100px",
        scrub: true,
        invalidateOnRefresh: true
    }
});



gsap.utils.toArray(".faq-outer").forEach((faq) => {
    gsap.fromTo(
        faq,
        {
            opacity: 0,
            y: 80
        },
        {
            opacity: 1,
            y: 0,
            duration: 1.2,
            ease: "power4.out",
            clearProps: "transform",
            scrollTrigger: {
                trigger: faq,
                start: "top 85%",
                once: true
            }
        }
    );
});

gsap.utils.toArray(".bubble-img").forEach((bubble) => {
    gsap.fromTo(
        bubble,
        {
            opacity: 0,
            y: 80
        },
        {
            opacity: 1,
            y: 0,
            duration: 1.2,
            ease: "power4.out",
            clearProps: "transform",
            scrollTrigger: {
                trigger: bubble,
                start: "top 85%",
                once: true
            }
        }
    );
});


gsap.utils.toArray("p").forEach((paragraph) => {

    if (paragraph.closest(".faq-outer,#banner-wrapper p,#progress-slider .slide-anchor,#horizontal-slider p,#parallax_content p")) return;

gsap.fromTo(
    paragraph,
    {
        opacity: 0,
        scale: 0.87
    },
    {
        opacity: 1,
        scale: 1,
        duration: 1.4,
        delay:0.5,
        ease: "expo.out",
        clearProps: "transform",
        scrollTrigger: {
            trigger: paragraph,
            start: "top 88%",
            once: true
        }
    }
);

});

gsap.utils.toArray("#banner-wrapper .counter_sec p").forEach((paragraph) => {

gsap.fromTo(
    paragraph,
    {
        opacity: 0,
        scale: 0.87
    },
    {
        opacity: 1,
        scale: 1,
        duration: 1.4,
        delay:0.5,
        ease: "expo.out",
        clearProps: "transform",
        scrollTrigger: {
            trigger: paragraph,
            start: "top 88%",
            once: true
        }
    }
);

});


gsap.utils.toArray("#horizontal-slider p, #horizontal-slider .slide-logo img, #horizontal-slider .person-detail").forEach((paragraph) => {   

gsap.fromTo(
    paragraph,
    {
        opacity: 0,
        scale: 0.87
    },
    {
        opacity: 1,
        scale: 1,
        duration: 1.4,
        delay:0.3,
        ease: "expo.out",
        clearProps: "transform",
        scrollTrigger: {
            trigger: "#horizontal-slider .slider",
            start: "top 88%",
            once: true
        }
    }
);

});


const tl = gsap.timeline({ delay: 0.2 });

tl.fromTo(
    "#banner-wrapper a",
    {
        opacity: 0,
        y: 8,
        scale: 0.98
    },
    {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.8,
        delay:0.7,
        ease: "expo.out",
        stagger: 0.2
    }
);

function animateCounter(element, duration = 3000) {
    const targetText = element.textContent.trim();
    const target = parseFloat(targetText.replace(/,/g, ""));
    const decimals = targetText.includes(".")
        ? targetText.split(".")[1].length
        : 0;

    let start = null;

    function update(timestamp) {
        if (!start) start = timestamp;

        const progress = Math.min((timestamp - start) / duration, 1);
        const value = target * progress;

        element.textContent = value
            .toFixed(decimals)
            .replace(/\B(?=(\d{3})+(?!\d))/g, ",");

        if (progress < 1) {
            requestAnimationFrame(update);
        }
    }

    requestAnimationFrame(update);
}

gsap.utils.toArray(".counter_outer").forEach((container) => {
    const counters = container.querySelectorAll(".counter-content");

    gsap.from(counters, {
        opacity: 0,
        y: 8,
        scale: 0.98,
        duration: 0.8,
        ease: "expo.out",
        stagger: 0.2,
        scrollTrigger: {
            trigger: container,
            start: "top 80%",
            once: true,
            onEnter: () => {
                container.querySelectorAll(".counter-content h4 span").forEach((span) => {
                    animateCounter(span);
                });
            }
        }
    });
});


gsap.utils.toArray(".list_card_box ul").forEach((ul) => {
    gsap.fromTo(
        ul.querySelectorAll("li"),
        {
            opacity: 0,
            y: 8,
            scale: 0.98
        },
        {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.8,
            ease: "expo.out",
            stagger: 0.2,
            scrollTrigger: {
                trigger: ul,
                start: "top 80%",
                once: true
            }
        }
    );
});

gsap.utils.toArray("a.primary-btn, a.white-btn").forEach((button) => {

// Skip hero buttons
if (button.closest("#banner-wrapper")) return;

    const isTabButton = button.closest(".tab-content .tab-pane");

gsap.fromTo(
    button,
    {
        opacity: 0,
        y: 8,
        scale: 0.8
    },
    {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.8,
        delay: isTabButton ? 0.2 : 0.7,
        ease: "expo.out",
        clearProps: "transform",
        scrollTrigger: {
            trigger: button,
            start: isTabButton ? "top 98%" : "top 88%",
            once: true
        }
    }
);

});



// gsap.fromTo(
//     ".frame-outer",
//     {
//         opacity: 0,
//         scale: 0.98,
//         x:-100,
//         y:100,
//     },
//     {
//         opacity: 1,
//         x:0,
//         y:0,
//         scale: 1,
//         duration: 1.8,
//         ease: "expo.out",
//         delay: 0.55,
//         clearProps: "transform"
//     }
// );

// gsap.fromTo(
//     "#banner-wrapper #logo-slider-outer h3",
//     {
//         opacity: 0,
//         x: -100,
//         scale: 0.985
//     },
//     {
//         opacity: 1,
//         x: 0,
//         scale: 1,
//         duration: 1.5,
//         ease: "expo.out",
//         clearProps: "transform",
//         scrollTrigger: {
//             trigger: "#logo-slider-outer",
//             start: "top 80%",
//             once: true
//         }
//     }
// );

// gsap.fromTo(
//     "#logo-slider span",
//     {
//         opacity: 0,
//         x: 40,
//         scale: 0.98
//     },
//     {
//         opacity: 1,
//         x: 0,
//         scale: 1,
//         duration: 1.1,
//         ease: "expo.out",
//         stagger: 0.09,
//         clearProps: "transform",
//         scrollTrigger: {
//             trigger: "#logo-slider-outer",
//             start: "top 80%",
//             once: true
//         }
//     }
// );


gsap.utils.toArray("#compliance .col-lg-4,#compliance .col-lg-3").forEach((card, index) => {

gsap.fromTo(
    card,
    {
        opacity: 0,
        y: 60
    },
    {
        opacity: 1,
        y: 0,
        duration: 1.1,
        ease: "power4.out",
        delay: index * 0.08,
        scrollTrigger: {
            trigger: card,
            start: "top 75%",
            once: true
        }
    }
);

});

gsap.utils.toArray(".detail-card").forEach((card, index) => {

gsap.fromTo(
    card,
    {
        opacity: 0,
        y: 100
    },
    {
        opacity: 1,
        y: 0,
        duration: 1.7,
        ease: "expo.out",
        delay: index * 0.08,
        scrollTrigger: {
            trigger: card,
            start: "top 75%",
            once: true
        }
    }
);

});

gsap.utils.toArray(".detail-card img").forEach((card, index) => {

gsap.fromTo(
    card,
    {
        opacity: 0,
        y: 50
    },
    {
        opacity: 1,
        y: 0,
        duration: 1.7,
        stagger:0.2,
        delay:0.5,
        ease: "expo.out",
        delay: index * 0.08,
        scrollTrigger: {
            trigger: ".detail-card",
            start: "top 50%",
            once: true
        }
    }
);

});

gsap.fromTo(
    ".award-top-inner",
    {
        opacity: 0,
        x: 60,
        scale: 0.98
    },
    {
        opacity: 1,
        x: 0,
        scale: 1,
        duration: 1.8,
        ease: "expo.out",
        stagger: 0.25,
        clearProps: "transform",
        scrollTrigger: {
            trigger: ".awards-top",
            start: "top 80%",
            once: true
        }
    }
);

gsap.fromTo(
    ".full_img_outer",
    {
        opacity: 0,
        y: 100,
    },
    {
        opacity: 1,
        y: 0,
        duration: 1.2,
        ease: "power4.out",
        clearProps: "transform",
        scrollTrigger: {
            trigger: ".full_img_outer",
            start: "top 80%",
            once: true
        }
    }
);

gsap.fromTo(
    ".full_img_outer .left_animated_class",
    {
        opacity: 0,
        y: 100,
    },
    {
        opacity: 1,
        y: 0,
        duration: 1.5,
        ease: "power4.out",
        clearProps: "transform",
        delay:0.6,
        scrollTrigger: {
            trigger: ".full_img_outer .left_animated_class",
            start: "top 80%",
            once: true
        }
    }
);

gsap.fromTo(
    ".full_img_outer .right_animated_class",
    {
        opacity: 0,
        y: -100,
    },
    {
        opacity: 1,
        y: 0,
        duration: 1.5,
        ease: "power4.out",
        delay:0.6,
        clearProps: "transform",
        scrollTrigger: {
            trigger: ".full_img_outer .right_animated_class",
            start: "top 80%",
            once: true
        }
    }
);

//Parallax content
gsap.utils
    .toArray("#parallax_content #content-img-outer")
    .forEach((el) => {
        gsap.fromTo(
            el,
            {
                opacity: 0,
                y: 100,
            },
            {
                opacity: 1,
                y: 0,
                duration: 1.2,
                delay: 0.2,
                ease: "expo.out",
                clearProps: "transform",
                scrollTrigger: {
                    trigger: el,
                    start: "top 80%",
                    once: true,
                },
            }
        );
    });




    function animateSlide(slide){

    gsap.fromTo(
        slide.querySelector(".sub-head"),
        {
            opacity:0,
            y:40
        },
        {
            opacity:1,
            y:0,
            duration:0.8,
            ease:"expo.out"
        }
    );

    gsap.fromTo(
        slide.querySelector("h2"),
        {
            opacity:0,
            y:60
        },
        {
            opacity:1,
            y:0,
            duration:1,
            delay:0.1,
            ease:"expo.out"
        }
    );

    gsap.fromTo(
        slide.querySelector("p"),
        {
            opacity: 0,
            scale: 0.87
        },
        {
            opacity: 1,
            scale: 1,
            duration: 1.4,
            delay:0.5,
            ease: "expo.out",
        }
    );

    gsap.fromTo(
        slide.querySelectorAll("li"),
        {
            opacity:0,
            y:8
        },
        {
            opacity:1,
            y:0,
            delay:0.8,
            stagger:0.15,
            duration:0.6
        }
    );

    // Image container
gsap.fromTo(
    slide.querySelector("#content-img-outer"),
    {
        y: 80,
    },
    {
        y: 0,
        duration: 1.4,
        ease: "power4.out"
    }
);

gsap.fromTo(
    slide.querySelector("#content-img-outer img"),
    {
        y: 80,
        opacity:0,
    },
    {
        y: 0,
        opacity:1,
        delay:0.5,
        duration: 1.4,
        ease: "power4.out"
    }
);

}

gsap.utils.toArray("#progress-slider #progress-img-outer,.list_card_box").forEach((el) => {
    gsap.fromTo(
        el,
        {
            opacity: 0,
            y: 100,
        },
        {
            opacity: 1,
            y: 0,
            duration: 1.2,
            delay:0.2,
            ease: "expo.out",
            clearProps: "transform",
            scrollTrigger: {
                trigger: el,
                start: "top 80%",
                once: true,
            },
        }
    );
});


gsap.fromTo(
    ".awards-bottom",
    {
        opacity: 0,
        x: 200,
    },
    {
        opacity: 1,
        x: 0,
        duration: 2,
        ease: "expo.out",
        clearProps: "transform",
        scrollTrigger: {
            trigger: ".awards-bottom",
            start: "top 80%",
            once: true
        }
    }
);

gsap.utils.toArray("h3").forEach((heading) => {
    if (heading.closest(".faq-outer,#payroll-cards .four-cards-layout,#progress-slider,#logo-slider-outer h3")) return;

    gsap.fromTo(
        heading,
        {
            opacity: 0,
            scale: 0.87
        },
        {
            opacity: 1,
            scale: 1,
            duration: 1.4,
            delay: 0.2,
            ease: "expo.out",
            clearProps: "transform",
            scrollTrigger: {
                trigger: heading,
                start: "top 85%",
                once: true
            }
        }
    );
});

gsap.utils.toArray("h2").forEach((heading) => {

    if (heading.closest("#parallax_content")) return;

    gsap.fromTo(
        heading,
        {
            opacity: 0,
            y: 30,
            scale: 0.96
        },
        {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 1.3,
            delay: 0.2,
            ease: "power4.out",

            scrollTrigger: {
                trigger: heading,
                start: "top 88%",
                once: true
            }
        }
    );

});





gsap.utils.toArray(".img-container").forEach((container) => {

const image = container.querySelector("img");
const card = container.closest(".four-cards-layout");
const heading = card?.querySelector("h3");

const tl = gsap.timeline({
    scrollTrigger: {
        trigger: container,
        start: "top 85%",
        once: true
    }
});

// Container
tl.fromTo(
    container,
    {
        opacity: 0,
        y: 100,
    },
    {
        opacity: 1,
        y: 0,
        duration: 1.2,
        ease: "power4.out",
        clearProps: "transform"
    }
);

// Image
if (image) {
    tl.fromTo(
        image,
        {
            opacity: 0,
            y: 40,
        },
        {
            opacity: 1,
            y: 0,
            duration: 1.7,
            ease: "power4.out",
            clearProps: "transform"
        },
        "-=0.6"
    );
}

// Heading
if (heading) {
    tl.fromTo(
        heading,
        {
            opacity: 0,
            scale: 0.87
        },
        {
            opacity: 1,
            scale: 1,
            duration: 1.4,
            ease: "expo.out",
            clearProps: "transform"
        },
        "<+=0.2" 
    );
}

});



//vertical tabs
document.querySelectorAll("#pills-tabContent .tab-pane").forEach((pane) => {
    ScrollTrigger.create({
        trigger: pane,
        start: "top 120px", // when pane top reaches 66px from viewport top
        end: "bottom 120px",

        onEnter: () => activateTab(pane),
        onEnterBack: () => activateTab(pane)
    });
});

function activateTab(pane) {
    // Remove active classes
    document.querySelectorAll("#vertical_tabs #pills-tab .nav-link").forEach(btn => {
        btn.classList.remove("active");
        btn.setAttribute("aria-selected", "false");
    });

    document.querySelectorAll("#vertical_tabs #pills-tabContent .tab-pane").forEach(p => {
        p.classList.remove("active", "show");
    });

    // Activate current pane
    pane.classList.add("active", "show");

    // Activate corresponding button
    const btn = document.querySelector(
        `#vertical_tabs #pills-tab button[data-bs-target="#${pane.id}"]`
    );

    if (btn) {
        btn.classList.add("active");
        btn.setAttribute("aria-selected", "true");
    }
}

document.querySelectorAll("#vertical_tabs #pills-tab .nav-link").forEach((btn) => {
    btn.addEventListener("click", function (e) {
        e.preventDefault();

        const target = document.querySelector(this.dataset.bsTarget);

        if (!target) return;

        lenis.scrollTo(target, {
            offset: -80,
            duration: 1
        });
    });
});





// Refresh after everything is loaded
window.addEventListener("load", () => {
    ScrollTrigger.refresh();
});