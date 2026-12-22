const $=id=>document.getElementById(id),dlg=$('details');
const data={
atlas:{k:'01 / EMBEDDED HARDWARE',t:'Atlas-S3',l:'A compact ESP32-S3 development board designed from the ground up in KiCad, with practical connectivity and sensor expansion in mind.',c:'<h3>What it is</h3><p>Atlas-S3 is a custom four-layer development-board design based on the ESP32-S3-WROOM-1, bringing together a familiar development-board workflow with useful onboard peripherals and expansion options.</p><h3>Key design features</h3><ul><li>ESP32-S3-WROOM-1 main processing module.</li><li>BMI088 inertial sensor connected over SPI.</li><li>Native USB and a separate CP2102N-based programming interface.</li><li>USB-C, DTR/RTS auto-programming and 3.3 V regulation.</li><li>SK6812MINI LED, GPIO headers and STEMMA QT / Qwiic-compatible I²C connector.</li><li>Four-layer stack-up planned around signal and ground/power integrity.</li></ul><h3>Design workflow</h3><p>KiCad schematic capture, component selection, footprint assignment, PCB placement and routing considerations.</p>',tags:['ESP32-S3','KiCad','BMI088','USB-C','CP2102N','4-layer PCB'],n:'This overview describes the design. It does not claim fabrication or hardware validation.', n:'This overview describes the design. It does not claim fabrication or hardware validation.',
u:'https://github.com/OmkarKnkr/Atlas-S3-DevBoard'},
sdr:{k:'02 / COMMUNICATION SYSTEMS',t:'SDR Experiments',l:'A collection of hands-on experiments exploring radio and digital communication using software-defined radio hardware and GNU Radio.',c:'<h3>What this collection covers</h3><p>This is an experiment log rather than one standalone project, documenting practical exploration of signals, modulation and reception.</p><h3>Areas explored</h3><ul><li>GNU Radio flowgraph development and signal-chain experimentation.</li><li>HackRF, ADALM-Pluto and RTL-SDR platforms.</li><li>Analog modulation experiments including AM.</li><li>Digital modulation and communication experiments, including QPSK.</li><li>Spectrum observation, signal analysis and bit-error-rate-oriented experiments.</li><li>Transmitter/receiver workflows and practical RF learning.</li></ul><h3>Why SDR?</h3><p>SDR connects communication theory with real RF hardware by making signal processing visible and experimentally accessible.</p>',tags:['GNU Radio','HackRF','ADALM-Pluto','RTL-SDR','AM','QPSK','BER'],n:'The linked PythonProjects repository is a broader code collection; individual SDR links can be added as they are organised.', n:'The linked PythonProjects repository is a broader code collection; individual SDR links can be added as they are organised.',
u:'https://github.com/OmkarKnkr/PythonProjects'},
pcb:{k:'03 / HARDWARE DESIGN',t:'PCB Designs',l:'A selected portfolio of printed circuit board work, from schematic capture through layout decisions and design documentation.',c:'<h3>Design process</h3><ul><li>Understanding requirements and selecting suitable components.</li><li>Schematic capture, library and footprint preparation.</li><li>Board stack-up planning, placement and routing.</li><li>Grounding, power distribution, connector placement and manufacturability considerations.</li><li>Design documentation and revision notes.</li></ul><h3>Tools</h3><p>KiCad and Altium Designer, with an interest in multilayer board design and practical signal-integrity considerations.</p>',tags:['KiCad','Altium Designer','Schematic Capture','PCB Layout','Multilayer Design'],n:'Only confirmed board designs are represented; no placeholder designs are presented as completed work.', n:'Only confirmed board designs are represented; no placeholder designs are presented as completed work.',
u:'https://github.com/OmkarKnkr/PCB_Designs'},
ieee:{k:'CURRENT ROLE / STUDENT LEADERSHIP',t:'Chairperson · IEEE GEC Student Branch',l:'Helping lead the student branch and create opportunities for students to engage with engineering beyond the curriculum.',c:'<h3>Branch initiatives</h3><ul><li>Coordinating student-branch activities, technical programmes and member engagement.</li><li>Supporting technical talks, workshops, competitions and collaborative learning.</li><li>Contributing to IEEE Xtreme 20.0 and other student-facing initiatives.</li></ul><h3>Technical programmes</h3><ul><li>Supported hands-on 5G training with Chandhar Research Labs, including exposure to a local 5G core and base-station setup.</li><li>Helped coordinate technical exposure and educational visits involving electronics and engineering organisations.</li><li>Engaged with SDR, amateur-radio and communication-technology activities.</li></ul>',tags:['IEEE GEC Student Branch','Student Leadership','Technical Programmes'],n:'Role and activities are described at a high level; dates and individual outcomes can be added later.'},
arm:{k:'TECHNICAL LEAD / ROBOTICS',t:'The ARM Society · GEC',l:'Working with the robotics team on practical builds, technical activities and student competitions.',c:'<h3>Robotics work</h3><ul><li>Contributing to line-follower and maze-solving robot development.</li><li>Working with the team on the Roboclench robotics project.</li><li>Supporting hands-on learning across electronics, embedded control and mechanical integration.</li></ul><h3>Events and competitions</h3><ul><li>Technical contribution to AiSpire activities, including Robo Arena and Hardware Hustle.</li><li>Supporting team-based learning, prototyping and hardware problem-solving.</li></ul>',tags:['Robotics','Embedded Systems','Team Runtime Error','AiSpire'],n:'Project descriptions reflect team activities shared for this portfolio.'},
events:{k:'EVENTS / OUTREACH',t:'Technical Event Coordination',l:'Helping create spaces where students can learn by building, competing, collaborating and sharing technical knowledge.',c:'<h3>Event coordination</h3><ul><li>Contributed to hardware-focused hackathons and student technical competitions.</li><li>Supported workshops and technical sessions for engineering students.</li><li>Helped coordinate activities connecting students with practitioners and technical communities.</li></ul><h3>Outreach</h3><p>Interested in making engineering approachable through demonstrations, collaborative activities and hands-on learning.</p>',tags:['Event Coordination','Hardware Hackathons','STEM Outreach','Student Community'],n:'This entry groups event and outreach contributions; individual event pages can be added later.'},
visits:{k:'WORKSHOPS / VISITS / COMMUNITY',t:'Technical Exposure & Amateur Radio',l:'Learning from real systems, research environments and communities working across communication and electronics.',c:'<h3>Workshops and visits</h3><ul><li>Hands-on exposure to private 5G systems, including local core-network and base-station concepts.</li><li>Educational visits involving IIT Bombay and e-Yantra, electronics manufacturing and power-electronics facilities.</li><li>Participation in programmes spanning RF, satellite communication and geospatial technology.</li></ul><h3>Amateur radio</h3><p>Licensed amateur radio operator (VU35OK), with an interest in radio communication, experimentation and the amateur-radio community. Participated in Hamfest activities and beacon-hunt events.</p>',tags:['5G','RF','Satellite Communication','Amateur Radio','VU35OK'],n:'This section highlights exposure and participation, not formal employment or research appointments.'}
};
function openDetails(d) {

    // Header information
    $('dk').textContent = d.k;
    $('dt').textContent = d.t;
    $('dl').textContent = d.l;

    // Main content
    $('dc').innerHTML = d.c;

    // Technology tags
    $('dtag').replaceChildren(
        ...d.tags.map(tag => {
            const span = document.createElement('span');
            span.textContent = tag;
            return span;
        })
    );

    // Additional note
    $('dn').textContent = d.n;

    // Repository link (only for projects)
    const repo = $('dp');

    if (d.u) {
        repo.href = d.u;
        repo.hidden = false;
    } else {
        repo.hidden = true;
        repo.removeAttribute('href');
    }

    // Open dialog
    dlg.showModal();
}
// Project cards and leadership cards
document.querySelectorAll('[data-project], [data-role]').forEach(card => {

    // Open details when the card is clicked,
    // but allow links inside it to work independently.
    card.addEventListener('click', event => {

        if (event.target.closest('a')) return;

        const key = card.dataset.project || card.dataset.role;

        if (data[key]) {
            openDetails(data[key]);
        }
    });

    // Keyboard accessibility for clickable project cards
    if (card.hasAttribute('data-project')) {
        card.addEventListener('keydown', event => {

            if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();

                const key = card.dataset.project;

                if (data[key]) {
                    openDetails(data[key]);
                }
            }
        });
    }
});
document.querySelector('.close').addEventListener('click',()=>dlg.close());dlg.addEventListener('click',e=>{if(e.target===dlg)dlg.close();});
const mb=document.querySelector('.menu'),nl=document.querySelector('.navlinks');mb.addEventListener('click',()=>{let o=nl.classList.toggle('open');mb.setAttribute('aria-expanded',String(o));});nl.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>nl.classList.remove('open')));
$('year').textContent=new Date().getFullYear();const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');io.unobserve(e.target);}}),{threshold:.12});document.querySelectorAll('.reveal').forEach(el=>io.observe(el));


// Contact form AJAX submission and toast notification
(() => {
    const form = document.querySelector(".contact-form");

    if (!form) return;

    let toastTimer;

    const toast = document.createElement("div");
    toast.className = "form-toast";
    toast.setAttribute("role", "status");
    toast.setAttribute("aria-live", "polite");

    toast.innerHTML = `
        <span class="form-toast-icon"></span>
        <div class="form-toast-content">
            <strong></strong>
            <p></p>
        </div>
    `;

    document.body.appendChild(toast);

    function showToast(title, message, isError = false) {
        clearTimeout(toastTimer);

        toast.classList.toggle("error", isError);
        toast.querySelector(".form-toast-icon").textContent =
            isError ? "!" : "✓";
        toast.querySelector("strong").textContent = title;
        toast.querySelector("p").textContent = message;

        toast.classList.add("show");

        toastTimer = setTimeout(() => {
            toast.classList.remove("show");
        }, 5000);
    }

    form.addEventListener("submit", async (event) => {
        event.preventDefault();

        const button = form.querySelector('button[type="submit"]');
        const originalText = button.textContent;

        button.disabled = true;
        button.textContent = "Sending...";

        try {
            const response = await fetch(form.action, {
                method: "POST",
                body: new FormData(form),
                headers: {
                    Accept: "application/json"
                }
            });

            if (response.ok) {
                form.reset();

                showToast(
                    "Message sent successfully!",
                    "Thanks for reaching out. I'll get back to you as soon as possible."
                );
            } else {
                const result = await response.json().catch(() => ({}));

                const message = result.errors
                    ? result.errors.map(error => error.message).join(" ")
                    : "Please try again in a moment.";

                showToast(
                    "Couldn't send your message",
                    message,
                    true
                );
            }
        } catch (error) {
            showToast(
                "Something went wrong",
                "Please check your internet connection and try again.",
                true
            );
        } finally {
            button.disabled = false;
            button.textContent = originalText;
        }
    });
})();

// Floating back-to-top button
(() => {
    const button = document.getElementById("backToTop");

    if (!button) return;

    window.addEventListener("scroll", () => {
        button.classList.toggle("visible", window.scrollY > 350);
    });

    button.addEventListener("click", () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
})();