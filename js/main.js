// 1. INITIALIZE EMAILJS
(function() {
    emailjs.init("_sVq66inoAtukZ3lL");
})();

// 2. MOBILE MENU TOGGLE
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    hamburger.classList.toggle('toggle');
});

document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
    });
});

// 3. GSAP ANIMATIONS (TEXT & ELEMENTS)
// Ensure GSAP is loaded in index.html before running this
gsap.from(".hero-text h1", { duration: 1.5, y: 100, opacity: 0, ease: "power4.out", delay: 0.5 });
gsap.from(".hero-text .bio", { duration: 1.5, x: -100, opacity: 0, ease: "power4.out", delay: 0.8 });
gsap.from(".img-frame", { duration: 2, scale: 0.5, opacity: 0, ease: "elastic.out(1, 0.3)", delay: 1 });
gsap.from(".status-badge", { duration: 1, opacity: 0, y: -20, delay: 0.2 });
gsap.from(".dock-container", { duration: 1, y: 100, opacity: 0, delay: 2 });

// Scroll Animations for Sections
const sections = document.querySelectorAll("section");
sections.forEach(section => {
    gsap.from(section, {
        scrollTrigger: {
            trigger: section,
            start: "top 80%", // Start when top of section hits 80% of viewport
        },
        y: 50,
        opacity: 0,
        duration: 1
    });
});

// 4. CONTACT FORM HANDLER
document.getElementById('contact-form').addEventListener('submit', function(event) {
    event.preventDefault();
    const btn = document.querySelector('.submit-btn');
    const status = document.getElementById('status-msg');
    
    const originalText = btn.innerText;
    btn.innerText = 'TRANSMITTING...';
    btn.style.opacity = '0.7';

    const templateParams = {
        user_name: document.getElementById('user_name').value,
        user_email: document.getElementById('user_email').value,
        service_type: document.getElementById('service_type').value,
        message: document.getElementById('message').value
    };

    const serviceID = 'service_l5ogqf7'; 
    const templateID = 'template_yzrxyc5'; 

    emailjs.send(serviceID, templateID, templateParams)
        .then(function() {
            btn.innerText = 'MESSAGE SENT ✅';
            btn.style.background = '#25D366';
            status.innerHTML = '<span style="color:#00ffff; margin-top:10px; display:block;">Transmission Successful. I will reply shortly.</span>';
            document.getElementById('contact-form').reset();
            setTimeout(() => {
                btn.innerText = originalText;
                btn.style.background = '';
                status.innerHTML = '';
            }, 5000);
        }, function(error) {
            console.error('FAILED...', error);
            btn.innerText = 'FAILED ❌';
            btn.style.background = 'red';
            status.innerHTML = `<span style="color:#ff0055; margin-top:10px; display:block;">Error: ${error.text}. Please use WhatsApp below.</span>`;
        });
});

// 5. THREE.JS STARFIELD (Background)
const canvas = document.querySelector('#bg-canvas');
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
const renderer = new THREE.WebGLRenderer({ canvas: canvas, alpha: true });

renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(window.devicePixelRatio);

const geometry = new THREE.BufferGeometry();
const count = 2000;
const posArray = new Float32Array(count * 3);

for(let i = 0; i < count * 3; i++) {
    posArray[i] = (Math.random() - 0.5) * 20; // Spread stars wider
}

geometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
const material = new THREE.PointsMaterial({ size: 0.02, color: 0x00ffff, transparent: true, opacity: 0.8 });
const mesh = new THREE.Points(geometry, material);
scene.add(mesh);

camera.position.z = 4;

const clock = new THREE.Clock();
function animate() {
    const t = clock.getElapsedTime();
    mesh.rotation.y = t * 0.03; 
    mesh.rotation.x = t * 0.01;
    renderer.render(scene, camera);
    requestAnimationFrame(animate);
}
animate();

window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});