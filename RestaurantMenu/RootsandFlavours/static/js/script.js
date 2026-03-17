document.addEventListener('DOMContentLoaded', () => {

    /* --- Navigation Scroll Effect & Mobile Menu --- */
    const navbar = document.querySelector('.navbar');
    const mobileIcon = document.querySelector('.mobile-menu-icon');
    const navLinks = document.querySelector('.nav-links');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    mobileIcon.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        const icon = mobileIcon.querySelector('i');
        if (navLinks.classList.contains('active')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-times');
        } else {
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        }
    });

    /* --- Menu Data & Filtering --- */
    /* --- Menu Data & Filtering --- */
    const menuData = [
        {
            id: 1, category: 'indian', name: 'Paneer Butter Masala', rating: '★ 4.9 (120)', image: '/static/img/Paneer butter masala.jpeg',
            history: 'Originating in the 1950s at Moti Mahal in Delhi, this dish was created by mixing leftover tandoori chicken juices with butter and tomato, later adapted for Paneer.'
        },
        {
            id: 2, category: 'indian', name: 'Palak Paneer', rating: '★ 4.8 (95)', image: '/static/img/Palak paneer.jpeg',
            history: 'A staple of North Indian Punjabi cuisine, Palak Paneer traces its roots back to the Mughal era, where green leafy vegetables were prized for their health benefits.'
        },
        {
            id: 3, category: 'indian', name: 'Veg Biryani', rating: '★ 4.7 (200)', image: '/static/img/Veg biriyani.jpeg',
            history: 'While Biryani was brought to India by the Mughals, the vegetarian version flourished in the royal kitchens of Lucknow and Hyderabad as a sophisticated aromatic masterpiece.'
        },
        {
            id: 4, category: 'indian', name: 'Dal Tadka', rating: '★ 4.6 (80)', image: '/static/img/Daal Tadka.jpeg',
            history: 'One of the oldest known Indian dishes, lentil preparations dates back over 3,000 years to the Indus Valley Civilization, later refined with the "Tadka" tempering technique.'
        },
        {
            id: 5, category: 'indian', name: 'Butter Naan', rating: '★ 5.0 (300)', image: '/static/img/Butter naan.jpeg',
            history: 'Naan can be traced back to 1300 AD, originally served at the Imperial Court of Delhi. It became a luxury staple after the arrival of yeast from the Middle East.'
        },
        {
            id: 6, category: 'chinese', name: 'Veg Hakka Noodles', rating: '★ 4.7 (110)', image: '/static/img/Veg hakka noodles.jpeg',
            history: 'Born from the fusion of Hakka Chinese migrants in Kolkata, this dish represents the vibrant Indo-Chinese culinary heritage of Tangra.'
        },
        {
            id: 7, category: 'chinese', name: 'Veg Fried Rice', rating: '★ 4.5 (90)', image: '/static/img/Veg fried rice.jpeg',
            history: 'First developed during the Sui Dynasty (589-618 AD) in the city of Yangzhou, fried rice was an ingenious way to avoid wasting leftover grains.'
        },
        {
            id: 8, category: 'chinese', name: 'Gobi Manchurian', rating: '★ 4.8 (105)', image: '/static/img/Gobi manchurian.jpeg',
            history: 'A true Indian-Chinese invention created by Nelson Wang in 1975, who experimented by deep-frying cauliflower in a traditional soy-garlic-ginger base.'
        },
        {
            id: 9, category: 'chinese', name: 'Chilli Paneer', rating: '★ 4.9 (130)', image: '/static/img/Chilli paneer.jpeg',
            history: 'A modern classic of the "Chindian" kitchen, adapting the traditional Chinese stir-fry technique to satisfy the Indian palate for spice and fresh cheese.'
        },
        {
            id: 10, category: 'chinese', name: 'Spring Rolls', rating: '★ 4.6 (150)', image: '/static/img/Spring roll.jpeg',
            history: 'Dating back to the Jin Dynasty, these were traditionally eaten during the Spring Festival to welcome the season, symbolized by their golden, wealth-bringing appearance.'
        },
        {
            id: 11, category: 'italian', name: 'Margherita Pizza', rating: '★ 4.9 (210)', image: '/static/img/Margherita pizza.jpeg',
            history: 'Created in 1889 by Raffaele Esposito to honor Queen Margherita, using Basil, Mozzarella, and Tomato to represent the colors of the Italian flag.'
        },
        {
            id: 12, category: 'italian', name: 'Veg Lasagna', rating: '★ 4.8 (85)', image: '/static/img/Veg lasagna.jpeg',
            history: 'One of the oldest pasta shapes, Lasagna originated in Naples during the Middle Ages. The vegetable variation became a sophisticated alternative for aristocratic banquets.'
        },
        {
            id: 13, category: 'italian', name: 'Pasta Arrabiata', rating: '★ 4.7 (120)', image: '/static/img/Pasta arrabiata.jpeg',
            history: 'Translating to "Angry Pasta" due to the heat of the chili, this Roman specialty gained popularity in the 1950s as a bold, rustic street food.'
        },
        {
            id: 14, category: 'italian', name: 'Parmigiana di melanzane', rating: '★ 4.8 (50)', image: '/static/img/Parmigiana di melanzane.jpeg',
            history: 'A disputed Southern Italian classic, likely originating in Sicily. It reflects the Mediterranean history of eggplants, brought to Europe by Arab traders.'
        },
        {
            id: 15, category: 'italian', name: 'Mozzarella in Carrozza', rating: '★ 4.7 (65)', image: '/static/img/Mozzarella in Carrozza.jpeg',
            history: 'Meaning "Mozzarella in a Carriage," this fried cheese sandwich was a 19th-century invention to use day-old bread and fresh buffalo mozzarella.'
        },
        {
            id: 16, category: 'japanese', name: 'Veg Sushi Rolls', rating: '★ 4.8 (145)', image: '/static/img/Veg sushi rolls.jpeg',
            history: 'While sushi dates back to the 2nd century as a fish preservation method, the "Maki" (roll) style evolved in the 17th century Edo period for modern convenience.'
        },
        {
            id: 17, category: 'japanese', name: 'Vegetable Ramen', rating: '★ 4.9 (180)', image: '/static/img/Vegetable ramen.jpeg',
            history: 'Originally a Chinese import known as "shina soba," Ramen became a Japanese cultural icon in the post-WWII era, evolving into hundreds of regional styles.'
        },
        {
            id: 18, category: 'japanese', name: 'Gyoza', rating: '★ 4.6 (95)', image: '/static/img/Gyoza.jpeg',
            history: 'Adapted from Chinese Jiaozi after WWII by Japanese soldiers returning from Manchuria, Japanese Gyoza are distinguished by their thinner skin and garlic-heavy filling.'
        },
        {
            id: 19, category: 'japanese', name: 'Tofu Teriyaki', rating: '★ 4.7 (70)', image: '/static/img/Tofu teriyaki.jpeg',
            history: 'Teriyaki (Glaze-Broil) is a traditional Japanese cooking technique from the 17th century, where the sugar in the soy glaze creates a beautiful luster (Teri).'
        },
        {
            id: 20, category: 'japanese', name: 'Vegetable Tempura', rating: '★ 4.8 (85)', image: '/static/img/Vegetable tempura.jpeg',
            history: 'Surprisingly, Tempura was introduced to Japan by Portuguese missionaries in the 16th century, later refined into the light, airy Japanese art form we know today.'
        },
        {
            id: 21, category: 'korean', name: 'Veg Bibimbap', rating: '★ 4.8 (110)', image: '/static/img/Veg bimbap.jpeg',
            history: 'Traditionally eaten on the eve of the Lunar New Year as a way to clear out leftovers, Bibimbap translates literal to "Mixed Rice" and balances the five elements of health.'
        },
        {
            id: 22, category: 'korean', name: 'Japchae', rating: '★ 4.7 (85)', image: '/static/img/Japchae.jpeg',
            history: 'First created for a royal palace banquet in the 17th century Joseon Dynasty, the king loved this "mixed vegetable" dish so much he promoted its creator to a high position.'
        },
        {
            id: 23, category: 'korean', name: 'Tteokbokki', rating: '★ 4.9 (150)', image: '/static/img/Tteokbokki.jpeg',
            history: 'Once a non-spicy soy-based Royal Court food, the modern spicy red version appeared in the 1950s after the Korean War as a beloved urban street snack.'
        },
        {
            id: 24, category: 'korean', name: 'Jajangmyeon', rating: '★ 4.8 (90)', image: '/static/img/Jajangmyeon.jpeg',
            history: 'A Korean adaptation of Chinese Zhajiangmian, it was created in 1905 by a restaurant in Incheon\'s Chinatown and has become South Korea\'s ultimate comfort food.'
        },
        {
            id: 25, category: 'korean', name: 'Dubu Jorim', rating: '★ 4.7 (60)', image: '/static/img/Dubu jorim.jpeg',
            history: 'A classic "Banchan" (side dish) that highlights the Korean mastery of braising tofu in a savory-spicy sauce, a staple for home-cooked family meals for centuries.'
        }
    ];

    // Seed/Randomize prices between 400 and 800 Rupees based on "value for money" and "demand"
    menuData.forEach(item => {
        // High rating items and complex items (like Sushi/Bibimbap) skew higher
        let base = 400;
        if (item.name.toLowerCase().includes('sushi') || item.name.toLowerCase().includes('bibimbap') || item.name.toLowerCase().includes('lasagna')) {
            base = 600;
        }
        item.price = `₹${base + Math.floor(Math.random() * 200)}`;
    });

    const menuGrid = document.getElementById('menu-grid');
    const filterBtns = document.querySelectorAll('.filter-btn');

    function renderMenu(category) {
        if (!menuGrid) return;
        menuGrid.innerHTML = '';
        const filteredMenu = category === 'all' ? menuData : menuData.filter(item => item.category === category);

        filteredMenu.forEach(item => {
            const menuItem = document.createElement('div');
            menuItem.className = 'menu-item';
            menuItem.innerHTML = `
                <img src="${item.image}" alt="${item.name}">
                <div class="dish-history-overlay">
                    <div class="history-content">
                        <i class="fas fa-history"></i>
                        <h4>Our Heritage</h4>
                        <p>${item.history}</p>
                    </div>
                </div>
                <div class="menu-item-info">
                    <div class="menu-item-header">
                        <h3>${item.name}</h3>
                        <span class="price">${item.price}</span>
                    </div>
                    <div class="rating">${item.rating}</div>
                </div>
            `;
            menuGrid.appendChild(menuItem);
        });
    }

    renderMenu('all');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            renderMenu(btn.dataset.filter);
        });
    });

    /* --- Modals Logic --- */
    const authBtn = document.getElementById('auth-btn');
    const authModal = document.getElementById('auth-modal');
    const closeAuth = document.getElementById('close-auth');

    if (authBtn) {
        authBtn.addEventListener('click', () => {
            authModal.classList.add('active');
        });
    }

    if (closeAuth) {
        closeAuth.addEventListener('click', () => {
            authModal.classList.remove('active');
        });
    }

    const wheelTrigger = document.getElementById('wheel-trigger');
    const wheelModal = document.getElementById('wheel-modal');
    const closeWheel = document.getElementById('close-wheel');

    if (wheelTrigger) {
        wheelTrigger.addEventListener('click', () => {
            wheelModal.classList.add('active');
        });
    }

    if (closeWheel) {
        closeWheel.addEventListener('click', () => {
            wheelModal.classList.remove('active');
            // Reset wheel
            const wheel = document.getElementById('spinning-wheel');
            if (wheel) wheel.style.transform = 'rotate(0deg)';
            const wheelResult = document.getElementById('wheel-result');
            if (wheelResult) wheelResult.classList.add('hidden');
        });
    }

    /* --- Auth Tabs --- */
    const authTabs = document.querySelectorAll('.auth-tab');
    const authForms = document.querySelectorAll('.auth-form');

    authTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            authTabs.forEach(t => t.classList.remove('active'));
            authForms.forEach(f => f.classList.remove('active'));

            tab.classList.add('active');
            const targetForm = document.getElementById(`${tab.dataset.target}-form-django`);
            if (targetForm) targetForm.classList.add('active');
        });
    });

    /* --- Auth Submission Logic handled by Django --- */

    /* --- Table Reservation System --- */
    const tableInventory = {
        type2: 8,
        type4: 12,
        type6: 5
    };

    function updateAvailabilityDisplay() {
        for (const [type, count] of Object.entries(tableInventory)) {
            const countEl = document.getElementById(`count-${type}`);
            const statusEl = document.getElementById(`status-${type}`);
            if (countEl) countEl.innerText = count;
            if (statusEl) {
                if (count > 0) {
                    statusEl.innerText = 'Available';
                    statusEl.className = 'table-status available';
                } else {
                    statusEl.innerText = 'Full';
                    statusEl.className = 'table-status full';
                }
            }
        }
    }

    function allocateTables(guests) {
        const allocation = { type2: 0, type4: 0, type6: 0 };
        const g = parseInt(guests);

        if (g <= 2) {
            allocation.type2 = 1;
        } else if (g <= 4) {
            allocation.type4 = 1;
        } else if (g === 5 || g === 6) {
            allocation.type6 = 1;
        } else if (g === 7 || g === 8) {
            allocation.type6 = 1;
            allocation.type2 = 1;
        }

        return allocation;
    }

    function canAllocate(allocation) {
        for (const [type, needed] of Object.entries(allocation)) {
            if (needed > 0 && tableInventory[type] < needed) return false;
        }
        return true;
    }

    const reservationForm = document.getElementById('reservation-form');
    if (reservationForm) {
        reservationForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const guestCount = document.getElementById('res-guests').value;
            const allocation = allocateTables(guestCount);

            if (canAllocate(allocation)) {
                // Deduct from inventory
                for (const [type, needed] of Object.entries(allocation)) {
                    tableInventory[type] -= needed;
                }
                updateAvailabilityDisplay();
                alert('Your reservation has been successfully placed! We have allocated your table(s).');
                e.target.reset();
            } else {
                alert('Table is Full! We do not have enough availability for this group size at the moment.');
            }
        });
    }

    // Initial display
    updateAvailabilityDisplay();

    /* --- Spin The Wheel Logic --- */
    const spinBtn = document.getElementById('spin-btn');
    const wheel = document.getElementById('spinning-wheel');
    const wheelResult = document.getElementById('wheel-result');
    const wonPrize = document.getElementById('won-prize');

    let isSpinning = false;

    if (spinBtn) {
        spinBtn.addEventListener('click', () => {
            if (isSpinning) return;
            isSpinning = true;
            wheelResult.classList.add('hidden');

            // Random rotation between 1080 and 2160 degrees
            const minSpins = 3;
            const extraDegrees = Math.floor(Math.random() * 360);
            const totalDegrees = (minSpins * 360) + extraDegrees;

            wheel.style.transform = `rotate(${totalDegrees}deg)`;

            setTimeout(() => {
                isSpinning = false;
                // Calculate prize based on mapped degrees
                const actualRot = totalDegrees % 360;
                let prize = '';

                // Note: Sectors are positioned creatively, approximation mapping:
                if (actualRot >= 0 && actualRot < 90) prize = '20% OFF'; // Land on diff sections
                else if (actualRot >= 90 && actualRot < 180) prize = '10% OFF';
                else if (actualRot >= 180 && actualRot < 270) prize = 'Free Drink';
                else prize = 'Free Dessert';

                // Just assign randomly mapped mock prize for excitement
                const prizes = ['10% OFF', '20% OFF', 'Free Dessert', 'Free Drink'];
                const randomFinal = prizes[Math.floor(Math.random() * prizes.length)];

                wonPrize.innerText = randomFinal;
                wheelResult.classList.remove('hidden');
            }, 4000);
        });
    }

    /* --- Chatbot Logic --- */
    const chatTrigger = document.getElementById('chatbot-trigger');
    const chatWindow = document.getElementById('chatbot-window');
    const closeChat = document.getElementById('close-chat');
    const chatBody = document.getElementById('chatbot-body');
    const chatInput = document.getElementById('chat-input');
    const sendChatBtn = document.getElementById('send-chat');
    const quickReplies = document.querySelectorAll('.quick-reply');


    const chatBubble = document.getElementById('chatbot-bubble');

    if (chatTrigger) {
        chatTrigger.addEventListener('click', () => {
            chatWindow.classList.toggle('active');
            if (chatWindow.classList.contains('active') && chatBubble) {
                chatBubble.style.display = 'none';
            } else if (chatBubble) {
                chatBubble.style.display = 'block';
            }
        });
    }

    if (closeChat) {
        closeChat.addEventListener('click', () => {
            chatWindow.classList.remove('active');
            if (chatBubble) chatBubble.style.display = 'block';
        });
    }


    function addMessage(msg, type) {
        const msgDiv = document.createElement('div');
        msgDiv.className = `chat-msg ${type}`;
        msgDiv.innerHTML = `<p>${msg}</p>`;
        chatBody.appendChild(msgDiv);
        chatBody.scrollTop = chatBody.scrollHeight;

        // Keyword Detection for Reservations
        if (type === 'user') {
            const lowerMsg = msg.toLowerCase();
            if (lowerMsg.includes('book') || lowerMsg.includes('reserve') || lowerMsg.includes('reservation')) {
                setTimeout(() => {
                    addMessage("Of course! Taking you to our reservation system...", "bot");
                    setTimeout(() => {
                        const resSection = document.getElementById('reservation');
                        if (resSection) {
                            resSection.scrollIntoView({ behavior: 'smooth' });
                            chatWindow.classList.remove('active');
                            if (chatBubble) chatBubble.style.display = 'block';
                        }
                    }, 1000);
                }, 500);
            }
        }
    }

    function processBotReply(userMsg) {
        const msg = userMsg.toLowerCase();
        setTimeout(() => {
            if (msg.includes('menu')) {
                addMessage('Our menu features Indian, Chinese, Italian, Japanese, and Korean vegetarian cuisine! Check out the Menu section.', 'bot');
            } else if (msg.includes('reserve') || msg.includes('table')) {
                addMessage('You can reserve a table via our Reservation form. We can accommodate individual diners and large groups.', 'bot');
            } else if (msg.includes('hour') || msg.includes('time')) {
                addMessage('We are open everyday from 11:00 AM to 11:30 PM.', 'bot');
            } else {
                addMessage("Thank you for your message. An agent will be with you shortly or you can check our links above.", 'bot');
            }
        }, 800);
    }

    if (sendChatBtn) {
        sendChatBtn.addEventListener('click', () => {
            const text = chatInput.value.trim();
            if (text) {
                addMessage(text, 'user');
                chatInput.value = '';
                processBotReply(text);
            }
        });
    }

    if (chatBubble) {
        chatBubble.addEventListener('click', () => chatTrigger.click());
    }

    quickReplies.forEach(btn => {
        btn.addEventListener('click', () => {
            const reply = btn.dataset.reply;
            addMessage(reply, 'user');

            // Navigation Logic for Quick Replies
            setTimeout(() => {
                if (reply === 'Home') {
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                    chatWindow.classList.remove('active');
                    if (chatBubble) chatBubble.style.display = 'block';
                } else if (reply === 'Menu') {
                    const menuSec = document.getElementById('menu');
                    if (menuSec) menuSec.scrollIntoView({ behavior: 'smooth' });
                    chatWindow.classList.remove('active');
                    if (chatBubble) chatBubble.style.display = 'block';
                } else if (reply === 'Reserve') {
                    const resSec = document.getElementById('reservation');
                    if (resSec) resSec.scrollIntoView({ behavior: 'smooth' });
                    chatWindow.classList.remove('active');
                    if (chatBubble) chatBubble.style.display = 'block';
                } else {
                    processBotReply(reply);
                }
            }, 500);
        });
    });

    if (chatInput) {
        chatInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                sendChatBtn.click();
            }
        });
    }

    /* --- Chef's Recommendation Slider Logic --- */
    const track = document.querySelector('.recs-track');
    const slides = Array.from(track ? track.children : []);
    const nextBtn = document.querySelector('.next-btn');
    const prevBtn = document.querySelector('.prev-btn');
    const dots = Array.from(document.querySelectorAll('.dot'));

    let currentIndex = 0;

    function updateSlider(index) {
        if (!track) return;
        track.style.transform = `translateX(-${index * 100}%)`;
        dots.forEach(dot => dot.classList.remove('active'));
        if (dots[index]) dots[index].classList.add('active');
        currentIndex = index;
    }

    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            let index = (currentIndex + 1) % slides.length;
            updateSlider(index);
        });
    }

    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            let index = (currentIndex - 1 + slides.length) % slides.length;
            updateSlider(index);
        });
    }

    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            updateSlider(index);
        });
    });

    // Auto Slide
    if (slides.length > 0) {
        setInterval(() => {
            let index = (currentIndex + 1) % slides.length;
            updateSlider(index);
        }, 5000);
    }

    /* --- Cuisine Globe Spinner Logic --- */
    const globeTrigger = document.getElementById('globe-trigger');
    const globe = document.getElementById('cuisine-globe');
    const cuisineModal = document.getElementById('cuisine-modal');
    const closeCuisine = document.getElementById('close-cuisine');
    const cuisineDetails = document.getElementById('cuisine-details');

    const cuisineInsights = {
        indian: {
            name: "Indian Cuisine",
            origin: "South Asia",
            culture: "A rich tapestry of spices and regional diversity, Indian cooking is deeply tied to Ayurveda and the philosophy of food as medicine. Traditional meals are often served as a 'Thali' (platter) to balance six different flavors.",
            dishes: ["Paneer Butter Masala", "Palak Paneer", "Veg Biryani", "Dal Tadka", "Butter Naan"]
        },
        chinese: {
            name: "Chinese Cuisine",
            origin: "East Asia",
            culture: "Balanced by the principles of Yin and Yang, Chinese cuisine emphasizes harmony between color, aroma, and taste. The diverse regional styles (like Sichuan or Cantonese) showcase ancient techniques like stir-frying and steaming.",
            dishes: ["Veg Hakka Noodles", "Veg Fried Rice", "Gobi Manchurian", "Chilli Paneer", "Spring Rolls"]
        },
        italian: {
            name: "Italian Cuisine",
            origin: "Southern Europe (Mediterranean)",
            culture: "Rooted in simplicity and high-quality seasonal ingredients, Italian food is a celebration of family and region. From the olive groves of the South to the butter-rich North, every dish has a distinct story of local tradition.",
            dishes: ["Margherita Pizza", "Veg Lasagna", "Pasta Arrabiata", "Parmigiana di melanzane", "Mozzarella in Carrozza"]
        },
        japanese: {
            name: "Japanese Cuisine (Washoku)",
            origin: "East Asia (Island Nation)",
            culture: "Registered as UNESCO Intangible Cultural Heritage, Washoku focus on 'Shun' (seasonality). It vales visual beauty and the natural flavors of ingredients, often balancing rice, soup, and side dishes.",
            dishes: ["Veg Sushi Rolls", "Vegetable Ramen", "Gyoza", "Tofu Teriyaki", "Vegetable Tempura"]
        },
        korean: {
            name: "Korean Cuisine (Hansik)",
            origin: "East Asia (Peninsula)",
            culture: "Defined by fermentation (like Kimchi) and the philosophy of 'Yak-sik-dong-won' (food and medicine are the same). Korean meals are vibrant, featuring a variety of 'Banchan' (side dishes) designed for shared health and longevity.",
            dishes: ["Veg Bibimbap", "Japchae", "Tteokbokki", "Jajangmyeon", "Dubu Jorim"]
        }
    };

    let isGlobeSpinning = false;

    if (globeTrigger && globe) {
        globeTrigger.addEventListener('click', () => {
            if (isGlobeSpinning) return;
            isGlobeSpinning = true;

            const cuisines = Object.keys(cuisineInsights);
            const randomCuisine = cuisines[Math.floor(Math.random() * cuisines.length)];
            const data = cuisineInsights[randomCuisine];

            // Spin animation
            const rotation = 1080 + Math.floor(Math.random() * 360);
            globe.style.transition = 'transform 3s cubic-bezier(0.25, 0.1, 0.25, 1)';
            globe.style.transform = `rotate(${rotation}deg)`;

            setTimeout(() => {
                isGlobeSpinning = false;
                // Reset rotation for next time (instantly)
                globe.style.transition = 'none';
                globe.style.transform = 'rotate(0deg)';

                // Show Info Modal
                if (cuisineDetails) {
                    cuisineDetails.innerHTML = `
                        <div class="cuisine-header">
                            <i class="fas fa-globe-americas"></i>
                            <h2 class="modal-title">${data.name}</h2>
                        </div>
                        <div class="cuisine-info-grid">
                            <div class="info-item">
                                <strong><i class="fas fa-map-marker-alt"></i> Origin</strong>
                                <p>${data.origin}</p>
                            </div>
                            <div class="info-item">
                                <strong><i class="fas fa-landmark"></i> Culture & Tradition</strong>
                                <p>${data.culture}</p>
                            </div>
                            <div class="info-item full-width">
                                <strong><i class="fas fa-utensils"></i> Famous Dishes In Our Menu</strong>
                                <ul class="dish-list">
                                    ${data.dishes.map(dish => `<li>${dish}</li>`).join('')}
                                </ul>
                            </div>
                        </div>
                    `;
                }
                cuisineModal.classList.add('active');
                createConfetti(); // Trigger celebration!
            }, 3100);
        });
    }

    if (closeCuisine) {
        closeCuisine.addEventListener('click', () => {
            cuisineModal.classList.remove('active');
        });
    }

    /* --- Confetti Effect --- */
    function createConfetti() {
        const container = document.getElementById('confetti-container');
        if (!container) return;

        const colors = ['#d4af37', '#ffffff', '#fcfcfc', '#b8860b'];
        const shapes = ['square', 'circle'];

        for (let i = 0; i < 100; i++) {
            const confetti = document.createElement('div');
            confetti.className = 'confetti';

            // Random properties
            const color = colors[Math.floor(Math.random() * colors.length)];
            const shape = shapes[Math.floor(Math.random() * shapes.length)];
            const left = Math.random() * 100 + 'vw';
            const size = Math.random() * 8 + 5 + 'px';
            const duration = Math.random() * 3 + 2 + 's';
            const delay = Math.random() * 2 + 's';

            confetti.style.backgroundColor = color;
            confetti.style.left = left;
            confetti.style.width = size;
            confetti.style.height = size;
            confetti.style.borderRadius = shape === 'circle' ? '50%' : '2px';
            confetti.style.top = '-20px';
            confetti.style.transform = `rotate(${Math.random() * 360}deg)`;

            container.appendChild(confetti);

            // Animate
            const animation = confetti.animate([
                { transform: `translate3d(0, 0, 0) rotate(0deg)`, opacity: 1 },
                { transform: `translate3d(${Math.random() * 100 - 50}px, 100vh, 0) rotate(${Math.random() * 1000}deg)`, opacity: 0 }
            ], {
                duration: parseFloat(duration) * 1000,
                delay: parseFloat(delay) * 1000,
                easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
            });

            animation.onfinish = () => confetti.remove();
        }
    }

});
