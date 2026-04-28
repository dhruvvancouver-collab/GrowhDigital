document.addEventListener('DOMContentLoaded', () => {
    // 3D Tilt Effect for Hero Content
    const heroContent = document.getElementById('hero-3d');
    const heroSection = document.getElementById('home');
    const heroBg = document.querySelector('.hero-bg');

    if (heroSection && heroContent) {
        heroSection.addEventListener('mousemove', (e) => {
            const xAxis = (window.innerWidth / 2 - e.pageX) / 25;
            const yAxis = (window.innerHeight / 2 - e.pageY) / 25;
            
            // Apply 3D transform to content
            heroContent.style.transform = `rotateY(${xAxis}deg) rotateX(${yAxis}deg)`;
            
            // Subtle parallax for background
            if(heroBg) {
                heroBg.style.transform = `translateX(${xAxis * -1}px) translateY(${yAxis * -1}px) scale(1.05)`;
            }
        });

        // Reset on mouse leave
        heroSection.addEventListener('mouseleave', () => {
            heroContent.style.transform = `rotateY(0deg) rotateX(0deg)`;
            if(heroBg) {
                heroBg.style.transform = `translateX(0px) translateY(0px) scale(1)`;
            }
        });
    }

    // Scroll Reveal Animation
    const reveals = document.querySelectorAll('.reveal');

    const revealOnScroll = () => {
        const windowHeight = window.innerHeight;
        const elementVisible = 100;

        reveals.forEach((reveal) => {
            const elementTop = reveal.getBoundingClientRect().top;
            if (elementTop < windowHeight - elementVisible) {
                reveal.classList.add('active');
                
                // Trigger number counter if it's the results section
                if (reveal.classList.contains('results-content') && !reveal.classList.contains('counted')) {
                    reveal.classList.add('counted');
                    animateNumbers();
                }
            }
        });
    };

    window.addEventListener('scroll', revealOnScroll);
    revealOnScroll(); // Trigger on load

    // Number Counter Animation
    const animateNumbers = () => {
        const counters = document.querySelectorAll('.number');
        const speed = 50; // The lower the slower

        counters.forEach(counter => {
            const updateCount = () => {
                const target = +counter.getAttribute('data-target');
                const count = +counter.innerText;
                const inc = target / speed;

                if (count < target) {
                    counter.innerText = Math.ceil(count + inc);
                    setTimeout(updateCount, 20);
                } else {
                    counter.innerText = target;
                }
            };
            updateCount();
        });
    };

    // Web3Forms Form Submission Logic
    const initWeb3Forms = (formElement, buttonElement, statusElement = null) => {
        if (!formElement) return;
        
        formElement.addEventListener('submit', function(e) {
            e.preventDefault();
            const formData = new FormData(formElement);
            // ADD YOUR WEB3FORMS ACCESS KEY HERE
            formData.append("access_key", "YOUR_ACCESS_KEY_HERE");

            const object = Object.fromEntries(formData);
            const json = JSON.stringify(object);
            
            const originalText = buttonElement.innerHTML;
            buttonElement.innerHTML = 'Connecting... <span class="loader" style="display:inline-block; width:15px; height:15px; border:2px solid #fff; border-bottom-color:transparent; border-radius:50%; animation: rotation 1s linear infinite; margin-left:10px; vertical-align:middle;"></span>';
            
            fetch('https://api.web3forms.com/submit', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                },
                body: json
            })
            .then(async (response) => {
                let json = await response.json();
                if (response.status == 200) {
                    if (statusElement) {
                        statusElement.style.display = 'block';
                        statusElement.innerText = "Connection Established ✓";
                    } else {
                        buttonElement.innerHTML = 'Success ✓';
                        buttonElement.style.background = 'linear-gradient(135deg, #00f0ff, #00b3ff)';
                    }
                } else {
                    console.log(response);
                    if (statusElement) {
                        statusElement.style.display = 'block';
                        statusElement.innerText = "Error: " + json.message;
                    } else {
                        buttonElement.innerHTML = 'Error';
                    }
                }
            })
            .catch(error => {
                console.log(error);
                if (statusElement) {
                    statusElement.style.display = 'block';
                    statusElement.innerText = "Something went wrong!";
                } else {
                    buttonElement.innerHTML = 'Error';
                }
            })
            .then(function() {
                formElement.reset();
                setTimeout(() => {
                    if (statusElement) statusElement.style.display = 'none';
                    buttonElement.innerHTML = originalText;
                    buttonElement.style.background = '';
                }, 4000);
            });
        });
    };

    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"], a[href^="index.html#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            // Allow normal navigation if on a different page (like stories.html)
            if (href.startsWith('index.html#') && window.location.pathname.indexOf('index.html') === -1 && window.location.pathname !== '/') {
                return; 
            }
            e.preventDefault();
            const targetId = href.substring(href.indexOf('#'));
            const targetElement = document.querySelector(targetId);
            if(targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        initWeb3Forms(contactForm, contactForm.querySelector('button'));
    }

    // Floating Modal Web3Forms Submission
    const floatingSubmit = document.getElementById('floating-submit');
    const floatingEmail = document.getElementById('floating-email');
    const floatingStatus = document.getElementById('floating-status');
    
    if (floatingSubmit && floatingEmail) {
        floatingSubmit.addEventListener('click', (e) => {
            if (!floatingEmail.value) {
                floatingStatus.style.display = 'block';
                floatingStatus.style.color = '#ff4444';
                floatingStatus.innerText = "Please enter an email.";
                return;
            }
            
            const formData = new FormData();
            formData.append("access_key", "YOUR_ACCESS_KEY_HERE");
            formData.append("email", floatingEmail.value);
            formData.append("subject", "New Floating Tab Lead");

            const object = Object.fromEntries(formData);
            const json = JSON.stringify(object);
            
            const originalText = floatingSubmit.innerHTML;
            floatingSubmit.innerHTML = 'Transmitting...';
            
            fetch('https://api.web3forms.com/submit', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                },
                body: json
            })
            .then(async (response) => {
                if (response.status == 200) {
                    floatingStatus.style.display = 'block';
                    floatingStatus.style.color = 'var(--accent-cyan)';
                    floatingStatus.innerText = "Transmission Successful ✓";
                    floatingEmail.value = '';
                } else {
                    floatingStatus.style.display = 'block';
                    floatingStatus.style.color = '#ff4444';
                    floatingStatus.innerText = "Error establishing connection.";
                }
            })
            .catch(error => {
                floatingStatus.style.display = 'block';
                floatingStatus.style.color = '#ff4444';
                floatingStatus.innerText = "System error.";
            })
            .then(() => {
                setTimeout(() => {
                    floatingSubmit.innerHTML = originalText;
                    floatingStatus.style.display = 'none';
                }, 4000);
            });
        });
    }

    // Three.js 3D Objects implementation
    const initThreeJS = () => {
        const container = document.getElementById('canvas-container');
        if (!container || typeof THREE === 'undefined') return;

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
        const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
        
        renderer.setSize(window.innerWidth, window.innerHeight);
        container.appendChild(renderer.domElement);

        // Create floating 3D objects
        const geometry = new THREE.IcosahedronGeometry(12, 1);
        const material = new THREE.MeshBasicMaterial({ 
            color: 0x00f0ff, 
            wireframe: true,
            transparent: true,
            opacity: 0.25
        });
        
        const sphere1 = new THREE.Mesh(geometry, material);
        scene.add(sphere1);
        
        const geometry2 = new THREE.TorusKnotGeometry(8, 2, 100, 16);
        const material2 = new THREE.MeshBasicMaterial({
            color: 0x8a2be2,
            wireframe: true,
            transparent: true,
            opacity: 0.15
        });
        const knot = new THREE.Mesh(geometry2, material2);
        scene.add(knot);

        camera.position.z = 40;

        // Mouse interaction variables
        let mouseX = 0;
        let mouseY = 0;
        let targetX = 0;
        let targetY = 0;

        document.addEventListener('mousemove', (event) => {
            mouseX = (event.clientX - window.innerWidth / 2);
            mouseY = (event.clientY - window.innerHeight / 2);
        });

        const animate = () => {
            requestAnimationFrame(animate);

            targetX = mouseX * 0.001;
            targetY = mouseY * 0.001;

            // Rotate objects
            sphere1.rotation.x += 0.002;
            sphere1.rotation.y += 0.003;
            
            knot.rotation.x -= 0.001;
            knot.rotation.y -= 0.002;

            // Move based on mouse (parallax 3D effect)
            sphere1.position.x += 0.05 * (targetX * 15 - sphere1.position.x);
            sphere1.position.y += 0.05 * (-targetY * 15 - sphere1.position.y);
            
            knot.position.x += 0.05 * (targetX * 25 - knot.position.x);
            knot.position.y += 0.05 * (-targetY * 25 - knot.position.y);

            renderer.render(scene, camera);
        };

        animate();

        window.addEventListener('resize', () => {
            camera.aspect = window.innerWidth / window.innerHeight;
            camera.updateProjectionMatrix();
            renderer.setSize(window.innerWidth, window.innerHeight);
        });
    };
    
    initThreeJS();

    // 3D Objects for Service 1 (SEO)
    const initService1ThreeJS = () => {
        const container = document.getElementById('service-1-3d');
        if (!container || typeof THREE === 'undefined') return;

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(75, container.clientWidth / container.clientHeight, 0.1, 1000);
        const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
        
        renderer.setSize(container.clientWidth, container.clientHeight);
        container.appendChild(renderer.domElement);

        // Shape: Content Cluster (Semantic SEO Nodes)
        const group = new THREE.Group();
        
        // Central Node
        const core = new THREE.Mesh(
            new THREE.SphereGeometry(2, 16, 16),
            new THREE.MeshBasicMaterial({ color: 0x00f0ff, wireframe: true, transparent: true, opacity: 0.9 })
        );
        group.add(core);

        // Orbiting Content Rings
        const ringMat = new THREE.MeshBasicMaterial({ color: 0x8a2be2, wireframe: true, transparent: true, opacity: 0.5 });
        const ring1 = new THREE.Mesh(new THREE.TorusGeometry(4.5, 0.2, 16, 60), ringMat);
        ring1.rotation.x = Math.PI / 2;
        const ring2 = new THREE.Mesh(new THREE.TorusGeometry(4.5, 0.2, 16, 60), ringMat);
        ring2.rotation.y = Math.PI / 2;
        
        group.add(ring1, ring2);
        scene.add(group);
        
        camera.position.z = 15;

        const animate = () => {
            requestAnimationFrame(animate);
            group.rotation.x += 0.005;
            group.rotation.y += 0.008;
            ring1.rotation.x += 0.01;
            ring2.rotation.y -= 0.01;
            renderer.render(scene, camera);
        };
        animate();

        window.addEventListener('resize', () => {
            camera.aspect = container.clientWidth / container.clientHeight;
            camera.updateProjectionMatrix();
            renderer.setSize(container.clientWidth, container.clientHeight);
        });
    };

    // 3D Objects for Service 2 (Ad Buying)
    const initService2ThreeJS = () => {
        const container = document.getElementById('service-2-3d');
        if (!container || typeof THREE === 'undefined') return;

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(75, container.clientWidth / container.clientHeight, 0.1, 1000);
        const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
        
        renderer.setSize(container.clientWidth, container.clientHeight);
        container.appendChild(renderer.domElement);

        // Shape: Algorithmic Trading Bars (Ad Buying / ROAS)
        const group = new THREE.Group();
        const mat = new THREE.MeshBasicMaterial({ color: 0x8a2be2, wireframe: true, transparent: true, opacity: 0.8 });
        
        const bar1 = new THREE.Mesh(new THREE.BoxGeometry(1.5, 4, 1.5), mat);
        bar1.position.set(-2.5, -2, 0);
        
        const bar2 = new THREE.Mesh(new THREE.BoxGeometry(1.5, 6, 1.5), mat);
        bar2.position.set(0, -1, 0);
        
        const bar3 = new THREE.Mesh(new THREE.BoxGeometry(1.5, 8, 1.5), new THREE.MeshBasicMaterial({ color: 0x00f0ff, wireframe: true, transparent: true, opacity: 0.9 }));
        bar3.position.set(2.5, 0, 0);
        
        group.add(bar1, bar2, bar3);
        scene.add(group);
        
        camera.position.z = 15;
        let time = 0;

        const animate = () => {
            requestAnimationFrame(animate);
            time += 0.05;
            
            // Simulate algorithmic bid adjusting
            bar1.scale.y = 1 + Math.sin(time * 0.5) * 0.2;
            bar2.scale.y = 1 + Math.cos(time * 0.7) * 0.3;
            bar3.scale.y = 1 + Math.sin(time * 0.3) * 0.4;
            
            group.rotation.y += 0.01;
            group.rotation.x = 0.2; // slight tilt
            
            renderer.render(scene, camera);
        };
        animate();

        window.addEventListener('resize', () => {
            camera.aspect = container.clientWidth / container.clientHeight;
            camera.updateProjectionMatrix();
            renderer.setSize(container.clientWidth, container.clientHeight);
        });
    };

    initService1ThreeJS();
    initService2ThreeJS();

    // 3D Objects for Approach Cards
    const initApproachThreeJS = (id, geometryType, colorHex) => {
        const container = document.getElementById(id);
        if (!container || typeof THREE === 'undefined') return;

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(75, 1, 0.1, 1000);
        const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
        
        // Use fixed dimensions since it's an icon
        const size = 80;
        renderer.setSize(size, size);
        container.appendChild(renderer.domElement);

        let geometry;
        if (geometryType === 'cube') {
            geometry = new THREE.BoxGeometry(4, 4, 4);
        } else if (geometryType === 'octahedron') {
            geometry = new THREE.OctahedronGeometry(3.5, 0);
        } else if (geometryType === 'cone') {
            geometry = new THREE.ConeGeometry(3, 6, 8);
        }

        const material = new THREE.MeshBasicMaterial({ 
            color: colorHex, 
            wireframe: true,
            transparent: true,
            opacity: 0.8
        });
        
        const mesh = new THREE.Mesh(geometry, material);
        scene.add(mesh);
        
        camera.position.z = 8;

        const animate = () => {
            requestAnimationFrame(animate);
            mesh.rotation.x += 0.01;
            mesh.rotation.y += 0.015;
            renderer.render(scene, camera);
        };
        animate();
    };

    initApproachThreeJS('approach-1-3d', 'cube', 0x00f0ff);
    initApproachThreeJS('approach-2-3d', 'octahedron', 0x8a2be2);
    initApproachThreeJS('approach-3-3d', 'cone', 0x00f0ff);

    // Case Study 3D Icons
    initApproachThreeJS('case-1-3d', 'octahedron', 0x00f0ff); // Automotive
    initApproachThreeJS('case-2-3d', 'cube', 0x8a2be2);       // Furniture
    initApproachThreeJS('case-3-3d', 'cone', 0x00f0ff);       // Real Estate

    // Royal Purple Sparkles Mouse Trail Effect
    const initSparkles = () => {
        const canvas = document.getElementById('sparkles-canvas');
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        
        let width = window.innerWidth;
        let height = window.innerHeight;
        canvas.width = width;
        canvas.height = height;

        const particles = [];
        const colors = ['#8a2be2', '#b15bff', '#d699ff', '#00f0ff'];

        class Particle {
            constructor(x, y) {
                this.x = x;
                this.y = y;
                this.size = Math.random() * 3 + 1;
                this.speedX = Math.random() * 2 - 1;
                this.speedY = Math.random() * 2 - 1;
                this.color = colors[Math.floor(Math.random() * colors.length)];
                this.alpha = 1;
                this.decay = Math.random() * 0.02 + 0.01;
            }
            update() {
                this.x += this.speedX;
                this.y += this.speedY;
                this.alpha -= this.decay;
            }
            draw() {
                ctx.save();
                ctx.globalAlpha = Math.max(0, this.alpha);
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                ctx.fillStyle = this.color;
                ctx.shadowBlur = 10;
                ctx.shadowColor = this.color;
                ctx.fill();
                ctx.restore();
            }
        }

        let mouseMoved = false;
        let mousePosition = { x: width / 2, y: height / 2 };
        let mouseMovedTimeout;

        window.addEventListener('mousemove', (e) => {
            mouseMoved = true;
            mousePosition.x = e.clientX;
            mousePosition.y = e.clientY;
            
            // Spawn particles on movement
            for (let i = 0; i < 3; i++) {
                particles.push(new Particle(mousePosition.x, mousePosition.y));
            }
            
            clearTimeout(mouseMovedTimeout);
            mouseMovedTimeout = setTimeout(() => {
                mouseMoved = false;
            }, 100);
        });

        window.addEventListener('resize', () => {
            width = window.innerWidth;
            height = window.innerHeight;
            canvas.width = width;
            canvas.height = height;
        });

        const animateSparkles = () => {
            ctx.clearRect(0, 0, width, height);
            
            for (let i = 0; i < particles.length; i++) {
                particles[i].update();
                particles[i].draw();
                
                if (particles[i].alpha <= 0) {
                    particles.splice(i, 1);
                    i--;
                }
            }
            
            requestAnimationFrame(animateSparkles);
        };
        
        animateSparkles();
    };
    
    initSparkles();

    // Floating GET IN TOUCH Modal Logic
    const floatingBtn = document.getElementById('get-in-touch-btn');
    const floatingModal = document.getElementById('get-in-touch-modal');
    const closeModalBtn = document.getElementById('close-modal-btn');

    if (floatingBtn && floatingModal && closeModalBtn) {
        floatingBtn.addEventListener('click', () => {
            floatingModal.classList.add('active');
            floatingBtn.style.transform = 'translateX(100px)'; // Hide tab offscreen
        });

        closeModalBtn.addEventListener('click', () => {
            floatingModal.classList.remove('active');
            floatingBtn.style.transform = ''; // Restore tab
        });
    }

});
