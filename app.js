const State = {
    currentPage: 'home',
    language: 'en',
    currentUser: null,
    user: {
        tokens: 0
    },
    stats: {
        totalWaste: 1284,
        totalEnergy: 450,
        totalCO2: 85
    },
    requests: [],
    simulation: {
        active: false,
        step: 0,
        wasteAmount: 0,
        energyGenerated: 0
    },
    education: {
        selectedJourney: 'organic',
        pollutionMode: 'proper',
        calcValue: 1,
        quiz: {
            current: 0,
            score: 0,
            completed: false
        }
    }
};

const API_BASE = '/api';

// Translations
const Translations = {
    en: {
        home: "Home",
        analyze: "Analyze Waste",
        dashboard: "Dashboard",
        management: "Management",
        education: "Education",
        waste_system: "Waste System",
        pollution_effects: "Pollution Effects",
        ai_assistant: "AI Assistant",
        welcome: "Waste2Value Intelligence System",
        tagline: "Converting today's waste into tomorrow's energy through AI-driven intelligence.",
        waste_processed: "Waste Processed",
        energy_generated: "Energy Generated",
        co2_saved: "CO2 Saved",
        request_collection: "Request Garbage Collection",
        mark_collected: "Mark as Collected",
        start_processing: "Start Processing Simulation",
        language_updated: "Language updated to English",
        request_sent: "Request Sent",
        collected: "Collected",
        processing: "Processing...",
        profile: "Profile",
        creators: "Creators"
    },
    hi: {
        home: "होम",
        analyze: "कचरे का विश्लेषण",
        dashboard: "डैशबोर्ड",
        management: "प्रबंधन",
        education: "शिक्षा",
        waste_system: "अपशिष्ट प्रणाली",
        pollution_effects: "प्रदूषण के प्रभाव",
        ai_assistant: "एआई सहायक",
        welcome: "वेस्ट2वैल्यू इंटेलिजेंस सिस्टम",
        tagline: "एआई-संचालित बुद्धिमत्ता के माध्यम से आज के कचरे को कल की ऊर्जा में बदलना।",
        waste_processed: "संसाधित कचरा",
        energy_generated: "उत्पन्न ऊर्जा",
        co2_saved: "CO2 की बचत",
        request_collection: "कचरा संग्रहण का अनुरोध करें",
        mark_collected: "संग्रहित के रूप में चिह्नित करें",
        start_processing: "प्रसंस्करण सिमुलेशन शुरू करें",
        language_updated: "भाषा हिंदी में अपडेट की गई",
        request_sent: "अनुरोध भेजा गया",
        collected: "संग्रहित",
        processing: "प्रसंस्करण...",
        profile: "प्रोफ़ाइल",
        creators: "निर्माता"
    },
    ta: {
        home: "முகப்பு",
        analyze: "கழிவுகளை ஆய்வு செய்",
        dashboard: "டாஷ்போர்டு",
        management: "மேலாண்மை",
        education: "கல்வி",
        waste_system: "கழிவு அமைப்பு",
        pollution_effects: "மாசுபாட்டின் விளைவுகள்",
        ai_assistant: "AI உதவியாளர்",
        welcome: "Waste2Value நுண்ணறிவு அமைப்பு",
        tagline: "AI-உந்துதல் நுண்ணறிவு மூலம் இன்றைய கழிவுகளை நாளைய ஆற்றலாக மாற்றுகிறது.",
        waste_processed: "கழிவு சுத்திகரிக்கப்பட்டது",
        energy_generated: "ஆற்றல் உருவாக்கப்பட்டது",
        co2_saved: "CO2 சேமிக்கப்பட்டது",
        request_collection: "குப்பை சேகரிக்க கோரிக்கை விடுக்கவும்",
        mark_collected: "சேகரிக்கப்பட்டதாகக் குறிக்கவும்",
        start_processing: "செயலாக்க உருவகப்படுத்துதலைத் தொடங்கவும்",
        language_updated: "மொழி தமிழுக்கு மாற்றப்பட்டது",
        request_sent: "கோரிக்கை அனுப்பப்பட்டது",
        collected: "சேகரிக்கப்பட்டது",
        processing: "செயலாக்கம்...",
        profile: "சுயவிவரம்",
        creators: "உருவாக்கியவர்கள்"
    },
    kn: {
        home: "ಮನೆ",
        analyze: "ಕಸ ವಿಶ್ಲೇಷಣೆ",
        dashboard: "ಡ್ಯಾಶ್‌ಬೋರ್ಡ್",
        management: "ನಿರ್ವಹಣೆ",
        education: "ಶಿಕ್ಷಣ",
        waste_system: "ಕಸದ ವ್ಯವಸ್ಥೆ",
        pollution_effects: "ಮಾಲಿನ್ಯದ ಪರಿಣಾಮಗಳು",
        ai_assistant: "AI ಸಹಾಯಕ",
        welcome: "Waste2Value ಇಂಟೆಲಿಜೆನ್ಸ್ ಸಿಸ್ಟಮ್",
        tagline: "AI-ಚಾಲಿತ ಬುದ್ಧಿವಂತಿಕೆಯ ಮೂಲಕ ಇಂದಿನ ಕಸವನ್ನು ನಾಳೆಯ ಶಕ್ತಿಯನ್ನಾಗಿ ಪರಿವರ್ತಿಸುವುದು.",
        waste_processed: "ಸಂಸ್ಕರಿಸಿದ ಕಸ",
        energy_generated: "ಉತ್ಪಾದಿತ ಶಕ್ತಿ",
        co2_saved: "CO2 ಉಳಿತಾಯ",
        request_collection: "ಕಸ ಸಂಗ್ರಹಣೆಗೆ ವಿನಂತಿಸಿ",
        mark_collected: "ಸಂಗ್ರಹಿಸಲಾಗಿದೆ ಎಂದು ಗುರುತಿಸಿ",
        start_processing: "ಸಂಸ್ಕರಣಾ ಸಿಮ್ಯುಲೇಶನ್ ಪ್ರಾರಂಭಿಸಿ",
        language_updated: "ಭಾಷೆ ಕನ್ನಡಕ್ಕೆ ನವೀಕರಿಸಲಾಗಿದೆ",
        request_sent: "ವಿನಂತಿ ಕಳುಹಿಸಲಾಗಿದೆ",
        collected: "ಸಂಗ್ರಹಿಸಲಾಗಿದೆ",
        processing: "ಸಂಸ್ಕರಿಸಲಾಗುತ್ತಿದೆ...",
        profile: "ಪ್ರೊಫೈಲ್",
        creators: "ರಚನೆಕಾರರು"
    }
};

// UI Components
const Pages = {
    home: () => `
        <div class="page home-page">
            <header class="hero">
                <h1 data-t="welcome">${Translations[State.language].welcome}</h1>
                <p data-t="tagline">${Translations[State.language].tagline}</p>
            </header>
            
            <div class="stats-grid">
                <div class="card stat-card">
                    <div class="stat-icon"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/></svg></div>
                    <div class="stat-info">
                        <h3>${State.stats.totalWaste.toFixed(1)} Tons</h3>
                        <p data-t="waste_processed">${Translations[State.language].waste_processed}</p>
                    </div>
                </div>
                <div class="card stat-card">
                    <div class="stat-icon"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z"/></svg></div>
                    <div class="stat-info">
                        <h3>${State.stats.totalEnergy.toFixed(1)} MWh</h3>
                        <p data-t="energy_generated">${Translations[State.language].energy_generated}</p>
                    </div>
                </div>
                <div class="card stat-card">
                    <div class="stat-icon"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg></div>
                    <div class="stat-info">
                        <h3>${State.stats.totalCO2.toFixed(1)} Tons</h3>
                        <p data-t="co2_saved">${Translations[State.language].co2_saved}</p>
                    </div>
                </div>
            </div>

            <div id="home-actions" style="display: none; text-align: center; margin-top: 20px;">
                <button class="btn btn-primary" onclick="app.navigate('analyze')">Get Started &rarr;</button>
            </div>
        </div>
    `,
    analyze: () => `
        <div class="page">
            <h2 style="margin-bottom: 24px;">AI Waste Classification</h2>
            <div class="card" style="max-width: 600px; margin: 0 auto;">
                <div style="margin-bottom: 20px;">
                    <label style="display: block; margin-bottom: 8px; font-weight: 500;">Waste Description</label>
                    <textarea id="waste-desc" placeholder="Describe the waste (e.g., plastic bottles, food scraps...)" style="width: 100%; padding: 12px; border: 1px solid var(--border); border-radius: 8px; min-height: 100px;"></textarea>
                </div>
                <div style="margin-bottom: 24px;">
                    <label style="display: block; margin-bottom: 8px; font-weight: 500;">Upload Image (Simulated)</label>
                    <input type="file" id="waste-img" style="display: none;">
                    <div onclick="document.getElementById('waste-img').click()" style="border: 2px dashed var(--border); padding: 30px; text-align: center; border-radius: 8px; cursor: pointer;">
                        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="color: var(--text-muted); margin-bottom: 10px;"><rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/></svg>
                        <p style="color: var(--text-muted);">Click to upload or drag waste image</p>
                    </div>
                </div>
                <button class="btn btn-primary" id="analyze-btn" style="width: 100%;">Classify Waste</button>
            </div>
            
            <div id="analysis-result" style="margin-top: 32px; display: none;">
                <div class="card" style="border-left: 4px solid var(--primary);">
                    <h3 id="result-type" style="margin-bottom: 12px;">Organic Waste</h3>
                    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px;">
                        <div>
                            <p style="color: var(--text-muted); font-size: 0.875rem;">Energy Potential</p>
                            <p style="font-weight: 600;" id="result-energy">High (3.5 kWh/kg)</p>
                        </div>
                        <div>
                            <p style="color: var(--text-muted); font-size: 0.875rem;">Recycling Path</p>
                            <p style="font-weight: 600;" id="result-path">Biogas Digestion</p>
                        </div>
                    </div>
                    <button class="btn btn-primary" style="margin-top: 24px; width: 100%;" id="start-sim-btn">Process Waste in Simulation</button>
                </div>
            </div>
        </div>
    `,
    roles: () => {
        const pending = State.requests.filter(r => r.status === 'requested');
        const active = State.requests.filter(r => r.status === 'collected');
        
        return `
        <div class="page">
            <h2 style="margin-bottom: 32px;">Role-Based Management (Live Sync)</h2>
            <div class="stats-grid">
                <div class="card">
                    <h3 style="margin-bottom: 16px;">🏠 Home Owner</h3>
                    <p style="margin-bottom: 20px; color: var(--text-muted);">Request a pickup for your segregated waste.</p>
                    <div style="margin-bottom: 16px;">
                        <select id="waste-type-select" style="width: 100%; padding: 12px; border-radius: 8px; border: 1px solid var(--border); background: var(--background); color: var(--text);">
                            <option value="Mix">Mixed Waste</option>
                            <option value="Organic">Organic Waste</option>
                            <option value="Plastic">Plastic</option>
                            <option value="Metal">Metal</option>
                            <option value="E-waste">E-waste</option>
                        </select>
                    </div>
                    <button class="btn btn-primary" id="req-btn" style="width: 100%;">
                        <span data-t="request_collection">${Translations[State.language].request_collection}</span>
                    </button>
                </div>
                <div class="card">
                    <h3 style="margin-bottom: 16px;">🚛 Collector</h3>
                    <div id="collector-queue" style="margin-bottom: 20px;">
                        <div style="background: var(--background); padding: 12px; border-radius: 8px; font-size: 0.875rem;">
                            <strong>Pending Requests:</strong> ${pending.length > 0 ? pending.length + ' tasks in queue' : 'No pending requests'}
                        </div>
                        ${pending.length > 0 ? `<p style="font-size: 0.75rem; margin-top: 8px;">Next: ${pending[0].location}</p>` : ''}
                    </div>
                    <button class="btn btn-primary" id="collect-btn" style="width: 100%;" ${pending.length === 0 ? 'disabled' : ''}>
                        <span data-t="mark_collected">${Translations[State.language].mark_collected}</span>
                    </button>
                </div>
                <div class="card">
                    <h3 style="margin-bottom: 16px;">🏭 Processing Plant</h3>
                    <p style="margin-bottom: 20px; color: var(--text-muted);">Ready to convert collected waste to energy.</p>
                    <div style="background: var(--background); padding: 12px; border-radius: 8px; font-size: 0.875rem; margin-bottom: 20px;">
                        <strong>Collected:</strong> ${active.length > 0 ? active.length + ' tons ready' : 'Waiting for collection'}
                    </div>
                    <button class="btn btn-primary" id="plant-btn" style="width: 100%;" ${active.length === 0 ? 'disabled' : ''}>
                        <span data-t="start_processing">${Translations[State.language].start_processing}</span>
                    </button>
                </div>
            </div>
        </div>
    `},
    simulation: () => `
        <div class="page">
            <h2 style="margin-bottom: 24px;">Waste-to-Energy Simulation</h2>
            <div class="sim-container">
                <div class="sim-steps">
                    <div class="step-indicator" id="step-1">
                        <div class="step-dot">1</div>
                        <span style="font-size: 0.75rem;">Waste</span>
                    </div>
                    <div class="step-indicator" id="step-2">
                        <div class="step-dot">2</div>
                        <span style="font-size: 0.75rem;">Combust</span>
                    </div>
                    <div class="step-indicator" id="step-3">
                        <div class="step-dot">3</div>
                        <span style="font-size: 0.75rem;">Steam</span>
                    </div>
                    <div class="step-indicator" id="step-4">
                        <div class="step-dot">4</div>
                        <span style="font-size: 0.75rem;">Turbine</span>
                    </div>
                    <div class="step-indicator" id="step-5">
                        <div class="step-dot">5</div>
                        <span style="font-size: 0.75rem;">Power</span>
                    </div>
                </div>
                
                <div style="text-align: center;">
                    <div id="sim-visual" style="height: 200px; display: flex; align-items: center; justify-content: center; margin-bottom: 30px;">
                        <div class="loader" id="sim-loader" style="display:none;"></div>
                        <div id="sim-status-text" style="font-size: 1.5rem; font-weight: 600;">Ready to Start</div>
                    </div>
                    
                    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin-bottom: 30px;">
                        <div style="background: rgba(255,255,255,0.1); padding: 20px; border-radius: 12px;">
                            <p style="font-size: 0.875rem; opacity: 0.7;">Current Power</p>
                            <h2 id="sim-power">0 kW</h2>
                        </div>
                        <div style="background: rgba(255,255,255,0.1); padding: 20px; border-radius: 12px;">
                            <p style="font-size: 0.875rem; opacity: 0.7;">Total Energy</p>
                            <h2 id="sim-energy">0 kWh</h2>
                        </div>
                    </div>
                    
                    <div style="height: 4px; background: #334155; border-radius: 2px; overflow: hidden; margin-bottom: 40px;">
                        <div id="sim-progress" style="width: 0%; height: 100%; background: var(--primary); transition: width 0.3s linear;"></div>
                    </div>
                    
                    <button class="btn btn-primary" id="start-engine-btn" style="padding: 16px 40px;">Start Simulation</button>
                </div>
            </div>
        </div>
    `,
    dashboard: () => `
        <div class="page">
            <h2 style="margin-bottom: 32px;">System Analytics</h2>
            
            <div class="card" style="margin-bottom: 32px; background: linear-gradient(135deg, rgba(16,185,129,0.1) 0%, rgba(59,130,246,0.1) 100%); border-left: 4px solid var(--primary);">
                <div style="display: flex; justify-content: space-between; align-items: center;">
                    <div>
                        <h3 style="margin-bottom: 8px;">My Reward Tokens</h3>
                        <p style="color: var(--text-muted); font-size: 0.875rem;">Earned by segregating and requesting proper waste collection.</p>
                    </div>
                    <div style="font-size: 3rem; font-weight: 700; color: var(--primary);">
                        🪙 ${State.user ? State.user.tokens : 0}
                    </div>
                </div>
            </div>

            <div class="stats-grid" style="margin-bottom: 32px;">
                <div class="card">
                    <canvas id="energyChart" height="200"></canvas>
                </div>
                <div class="card">
                    <canvas id="wasteChart" height="200"></canvas>
                </div>
            </div>
            <div class="card">
                <h3 style="margin-bottom: 16px;">Sustainability Impact</h3>
                <div style="display: flex; justify-content: space-between; align-items: center;">
                    <div>
                        <p style="font-size: 2.5rem; font-weight: 700; color: var(--primary);">${(State.stats.totalCO2 / 0.02).toFixed(0)}</p>
                        <p style="color: var(--text-muted);">Trees Equivalent Saved</p>
                    </div>
                    <div>
                        <p style="font-size: 2.5rem; font-weight: 700; color: var(--accent);">${(State.stats.totalWaste * 0.01).toFixed(1)}t</p>
                        <p style="color: var(--text-muted);">Methane Reduced</p>
                    </div>
                </div>
            </div>
        </div>
    `,
    'edu-system': () => `
        <div class="page">
            <header style="text-align: center; margin-bottom: 40px;">
                <h2 style="font-size: 2.5rem; margin-bottom: 8px;">Waste Journey Simulator</h2>
                <p style="color: var(--text-muted);">See how different materials are processed into value.</p>
            </header>

            <div class="journey-selector">
                <button class="journey-btn ${State.education.selectedJourney === 'organic' ? 'active' : ''}" onclick="app.updateJourney('organic')">Organic</button>
                <button class="journey-btn ${State.education.selectedJourney === 'plastic' ? 'active' : ''}" onclick="app.updateJourney('plastic')">Plastic</button>
                <button class="journey-btn ${State.education.selectedJourney === 'metal' ? 'active' : ''}" onclick="app.updateJourney('metal')">Metal</button>
                <button class="journey-btn ${State.education.selectedJourney === 'e-waste' ? 'active' : ''}" onclick="app.updateJourney('e-waste')">E-waste</button>
            </div>

            <div class="card" id="journey-card">
                ${app.renderJourneyFlow()}
            </div>

            <div class="card" style="margin-top: 40px;">
                <h3 style="margin-bottom: 24px;">Real Impact Calculator</h3>
                <div class="calculator-grid">
                    <div class="calc-input-group">
                        <label style="display: block; margin-bottom: 12px; font-weight: 600;">Daily Waste Generated (kg)</label>
                        <input type="number" value="${State.education.calcValue}" min="1" max="100" id="calc-input" 
                               style="width: 100%; padding: 16px; border-radius: 12px; border: 2px solid var(--border); font-size: 1.5rem; font-weight: 700; text-align: center;">
                        <input type="range" value="${State.education.calcValue}" min="1" max="100" id="calc-range" 
                               style="width: 100%; margin-top: 20px;">
                    </div>
                    <div class="calc-results" id="calc-results">
                        ${app.renderCalcResults()}
                    </div>
                </div>
            </div>

            <div class="fact-panel" id="fact-panel">
                <div class="fact-icon" style="margin-bottom: 16px;">💡 Did You Know?</div>
                <div class="fact-text" id="rotating-fact">One ton of food waste produces enough biogas to power a home for 15 days.</div>
            </div>
            
            <div style="text-align: center; margin-top: 40px;">
                <button class="btn btn-primary" onclick="app.navigate('analyze')">Try Real Waste Simulation &rarr;</button>
            </div>
        </div>
    `,
    'edu-pollution': () => `
        <div class="page">
            <header style="text-align: center; margin-bottom: 40px;">
                <h2 style="font-size: 2.5rem; margin-bottom: 8px;">Nature's Balance</h2>
                <p style="color: var(--text-muted);">Compare the impacts of our waste management choices.</p>
            </header>

            <div class="comparison-toggle">
                <button class="toggle-btn ${State.education.pollutionMode === 'proper' ? 'active' : ''}" onclick="app.togglePollution('proper')">✅ Proper Management</button>
                <button class="toggle-btn ${State.education.pollutionMode === 'improper' ? 'active' : ''}" onclick="app.togglePollution('improper')">❌ Improper Disposal</button>
            </div>

            <div class="comparison-grid">
                <div class="card compare-card ${State.education.pollutionMode === 'proper' ? 'proper' : 'improper'}">
                    <h3 style="margin-bottom: 12px;">Environmental Impact</h3>
                    <p id="compare-env">${State.education.pollutionMode === 'proper' ? 
                        'Reduces landfill volume by 90%, preventing soil contamination and methane leaks.' : 
                        'Landfills release 50% of the world\'s methane, a greenhouse gas 25x more potent than CO2.'}</p>
                </div>
                <div class="card compare-card ${State.education.pollutionMode === 'proper' ? 'proper' : 'improper'}">
                    <h3 style="margin-bottom: 12px;">Health & Community</h3>
                    <p id="compare-health">${State.education.pollutionMode === 'proper' ? 
                        'Cleaner air and water lead to 30% lower respiratory issues in surrounding areas.' : 
                        'Leachate poisons groundwater, entering the food chain and causing chronic diseases.'}</p>
                </div>
            </div>

            <div class="card" style="margin-top: 40px;">
                <h3 style="text-align: center; margin-bottom: 24px;">🧠 Sustainability Quiz</h3>
                <div id="quiz-container" class="quiz-container">
                    ${app.renderQuiz()}
                </div>
            </div>
            </div>
        </div>
    `,
    profile: () => `
        <div class="page">
            <h2 style="margin-bottom: 24px;">User Profile</h2>
            <div class="card" style="max-width: 600px; margin: 0 auto; text-align: center;">
                <div style="font-size: 4rem; margin-bottom: 16px;">👤</div>
                <h3 style="margin-bottom: 8px;">Welcome, ${State.currentUser ? State.currentUser.username : 'Eco-Warrior'}!</h3>
                <p style="color: var(--text-muted); margin-bottom: 24px;">Thank you for contributing to a greener planet.</p>
                
                <div style="background: rgba(16, 185, 129, 0.1); padding: 24px; border-radius: 12px; margin-bottom: 24px; border: 2px solid var(--primary);">
                    <p style="font-size: 1.25rem; font-weight: 600;">Total Tokens Earned</p>
                    <p style="font-size: 3rem; font-weight: 700; color: var(--primary);">🪙 ${State.currentUser ? State.currentUser.tokens : 0}</p>
                </div>
                
                <button class="btn btn-secondary" id="reset-session-btn" style="width: 100%; margin-bottom: 12px;">Reset Session Tokens</button>
                <button class="btn btn-primary" onclick="app.logout()" style="width: 100%; background: #ef4444; border-color: #ef4444;">Log Out</button>
            </div>
        </div>
    `,
    creators: () => `
        <div class="page">
            <h2 style="margin-bottom: 32px; text-align: center;">Meet the Creators</h2>
            <div class="stats-grid">
                <div class="card" style="text-align: center; display: flex; flex-direction: column; justify-content: space-between;">
                    <div>
                        <div style="font-size: 4rem; margin-bottom: 16px;">👨‍💻</div>
                        <h3 style="margin-bottom: 8px;">KONKAN SARKAR</h3>
                        <p style="color: var(--primary); font-weight: 600; margin-bottom: 8px;">Kalyani Government Engineering College</p>
                        <p style="color: var(--text-muted); margin-bottom: 16px;">2nd year EE, 2024-28 Batch</p>
                    </div>
                    <a href="https://www.linkedin.com/in/konkan-sarkar-125739256" target="_blank" class="btn btn-primary" style="text-decoration: none;">Connect on LinkedIn</a>
                </div>
                <div class="card" style="text-align: center; display: flex; flex-direction: column; justify-content: space-between;">
                    <div>
                        <div style="font-size: 4rem; margin-bottom: 16px;">👨‍💻</div>
                        <h3 style="margin-bottom: 8px;">ANURAAG HORE</h3>
                        <p style="color: var(--primary); font-weight: 600; margin-bottom: 8px;">Kalyani Government Engineering College</p>
                        <p style="color: var(--text-muted); margin-bottom: 16px;">2nd year EE, 2024-28 Batch</p>
                    </div>
                    <a href="https://www.linkedin.com/in/anuraag-hore-ee24032/?lipi=urn%3Ali%3Apage%3Ad_flagship3_profile_view_base_contact_details%3BFlw3TNEZSbyPzk6vHfFp2g%3D%3D" target="_blank" class="btn btn-primary" style="text-decoration: none;">Connect on LinkedIn</a>
                </div>
            </div>
        </div>
    `,
    login: () => `
        <div class="page" style="display: flex; justify-content: center; align-items: center; min-height: 80vh;">
            <div class="card" style="width: 100%; max-width: 400px; padding: 32px;">
                <h2 style="text-align: center; margin-bottom: 24px;">Waste2Value</h2>
                <div class="comparison-toggle" style="margin-bottom: 24px;">
                    <button class="toggle-btn active" id="tab-login" onclick="app.toggleAuthTab('login')">Log In</button>
                    <button class="toggle-btn" id="tab-signup" onclick="app.toggleAuthTab('signup')">Sign Up</button>
                </div>
                
                <form id="auth-form" onsubmit="event.preventDefault(); app.handleAuth();">
                    <input type="hidden" id="auth-mode" value="login">
                    <div style="margin-bottom: 16px;">
                        <label style="display: block; margin-bottom: 8px; color: var(--text-muted);">Username</label>
                        <input type="text" id="auth-username" required style="width: 100%; padding: 12px; border-radius: 8px; border: 1px solid rgba(255,255,255,0.1); background: rgba(255,255,255,0.05); color: white;">
                    </div>
                    <div style="margin-bottom: 24px;">
                        <label style="display: block; margin-bottom: 8px; color: var(--text-muted);">Password</label>
                        <input type="password" id="auth-password" required style="width: 100%; padding: 12px; border-radius: 8px; border: 1px solid rgba(255,255,255,0.1); background: rgba(255,255,255,0.05); color: white;">
                    </div>
                    <button type="submit" id="auth-submit-btn" class="btn btn-primary" style="width: 100%;">Log In</button>
                </form>
            </div>
        </div>
    `
};

// Application Controller
const app = {
    async init() {
        const savedUser = localStorage.getItem('currentUser');
        if (savedUser) {
            State.currentUser = JSON.parse(savedUser);
            document.getElementById('main-nav').style.display = 'flex';
            document.getElementById('ai-chat-btn').style.display = 'flex';
        } else {
            document.getElementById('main-nav').style.display = 'none';
            document.getElementById('ai-chat-btn').style.display = 'none';
        }

        this.bindEvents();
        await this.syncData();
        
        if (State.currentUser) {
            this.navigate('home');
        } else {
            this.navigate('login');
        }
        
        this.setupAI();
        
        // Start live sync interval
        setInterval(() => this.syncData(), 5000);

        setTimeout(() => {
            const actions = document.getElementById('home-actions');
            if (actions) actions.style.display = 'block';
        }, 1500);
    },

    async syncData() {
        try {
            const url = State.currentUser ? `${API_BASE}/stats?username=${State.currentUser.username}` : `${API_BASE}/stats`;
            const res = await fetch(url);
            const data = await res.json();
            State.stats = data.stats;
            if (data.user && State.currentUser) {
                State.currentUser.tokens = data.user.tokens;
            }
            
            const reqRes = await fetch(`${API_BASE}/requests`);
            State.requests = await reqRes.json();
            
            // If on home or roles page, update dynamic parts
            if (State.currentPage === 'home' || State.currentPage === 'roles' || State.currentPage === 'profile') {
                this.updateDynamicContent();
            }
        } catch (e) {
            console.error("Sync failed", e);
        }
    },

    bindEvents() {
        document.querySelectorAll('[data-page]').forEach(el => {
            el.addEventListener('click', (e) => {
                e.preventDefault();
                this.navigate(e.currentTarget.dataset.page);
            });
        });

        document.querySelectorAll('[data-lang]').forEach(el => {
            el.addEventListener('click', (e) => {
                this.setLanguage(e.currentTarget.dataset.lang);
            });
        });

        document.getElementById('mobile-menu-btn').addEventListener('click', () => {
            document.querySelector('.nav-links').classList.toggle('mobile-active');
        });
    },

    navigate(page) {
        State.currentPage = page;
        const container = document.getElementById('app-container');
        document.querySelectorAll('.nav-item').forEach(el => {
            el.classList.toggle('active', el.dataset.page === page);
        });

        container.innerHTML = Pages[page] ? Pages[page]() : Pages.home();
        this.initPageLogic(page);
        this.updateTranslations();
        window.scrollTo(0, 0);
    },

    updateDynamicContent() {
        // Simple strategy: re-render the current container if it's data-dependent
        const container = document.getElementById('app-container');
        if (State.currentPage === 'home' || State.currentPage === 'roles') {
             // Only re-render if user hasn't interacted in last 2 seconds to avoid flickering?
             // For a hackathon demo, simple re-render is fine.
             const currentHTML = Pages[State.currentPage]();
             // Optimization: only update if changed? 
             container.innerHTML = currentHTML;
             this.initPageLogic(State.currentPage);
             this.updateTranslations();
        }
    },

    initPageLogic(page) {
        if (page === 'analyze') {
            document.getElementById('analyze-btn').addEventListener('click', () => this.runAnalysis());
            document.getElementById('start-sim-btn')?.addEventListener('click', () => this.navigate('simulation'));
        }
        
        if (page === 'roles') {
            document.getElementById('req-btn')?.addEventListener('click', (e) => this.handleRoleAction('request', e.target));
            document.getElementById('collect-btn')?.addEventListener('click', (e) => this.handleRoleAction('collect', e.target));
            document.getElementById('plant-btn')?.addEventListener('click', (e) => this.handleRoleAction('plant', e.target));
        }
        
        if (page === 'simulation') {
            document.getElementById('start-engine-btn')?.addEventListener('click', () => this.runSimulation());
        }

        if (page === 'dashboard') {
            this.initCharts();
        }

        if (page === 'edu-system') {
            const input = document.getElementById('calc-input');
            const range = document.getElementById('calc-range');
            
            const update = (val) => {
                State.education.calcValue = val;
                input.value = val;
                range.value = val;
                document.getElementById('calc-results').innerHTML = this.renderCalcResults();
            };

            input?.addEventListener('input', (e) => update(e.target.value));
            range?.addEventListener('input', (e) => update(e.target.value));
            this.initFactRotator();
        }

        if (page === 'edu-pollution') {
            // Initialize mode
            if (!State.education.pollutionMode) State.education.pollutionMode = 'proper';
        }

        if (page === 'profile') {
            document.getElementById('reset-session-btn')?.addEventListener('click', async () => {
                const btn = document.getElementById('reset-session-btn');
                btn.disabled = true;
                btn.innerHTML = `<div class="loader" style="width: 16px; height: 16px; border-width: 2px; display: inline-block;"></div> Resetting...`;
                try {
                    const payload = {};
                    if(State.currentUser) payload.username = State.currentUser.username;
                    const res = await fetch(`${API_BASE}/user/reset`, { 
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify(payload)
                    });
                    const data = await res.json();
                    if (data.success) {
                        if(State.currentUser) State.currentUser.tokens = 0;
                        this.navigate('profile');
                        this.showToast("Session tokens reset to 0.");
                    }
                } catch (e) {
                    this.showToast("Failed to reset tokens.");
                } finally {
                    if (btn) { btn.disabled = false; btn.innerText = 'Reset Session Tokens'; }
                }
            });
        }
    },

    toggleAuthTab(mode) {
        document.getElementById('auth-mode').value = mode;
        document.getElementById('tab-login').className = mode === 'login' ? 'toggle-btn active' : 'toggle-btn';
        document.getElementById('tab-signup').className = mode === 'signup' ? 'toggle-btn active' : 'toggle-btn';
        document.getElementById('auth-submit-btn').innerText = mode === 'login' ? 'Log In' : 'Sign Up';
    },

    async handleAuth() {
        const mode = document.getElementById('auth-mode').value;
        const username = document.getElementById('auth-username').value.trim();
        const password = document.getElementById('auth-password').value.trim();
        const btn = document.getElementById('auth-submit-btn');
        
        if(!username || !password) return;
        
        btn.disabled = true;
        const ogText = btn.innerText;
        btn.innerText = "Processing...";
        
        try {
            const res = await fetch(`${API_BASE}/auth/${mode}`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ username, password })
            });
            const data = await res.json();
            
            if(data.success) {
                State.currentUser = data.user;
                localStorage.setItem('currentUser', JSON.stringify(data.user));
                document.getElementById('main-nav').style.display = 'flex';
                document.getElementById('ai-chat-btn').style.display = 'flex';
                this.navigate('home');
                this.showToast("Welcome, " + username + "!");
            } else {
                this.showToast(data.error || "Authentication failed");
            }
        } catch(e) {
            this.showToast("Server error. Try again.");
        } finally {
            btn.disabled = false;
            btn.innerText = ogText;
        }
    },

    logout() {
        State.currentUser = null;
        localStorage.removeItem('currentUser');
        document.getElementById('main-nav').style.display = 'none';
        document.getElementById('ai-chat-btn').style.display = 'none';
        this.navigate('login');
        this.showToast("Logged out successfully");
    },

    setLanguage(lang) {
        State.language = lang;
        document.getElementById('current-lang').innerText = lang.toUpperCase();
        this.navigate(State.currentPage);
        this.showToast(Translations[lang].language_updated);
    },

    updateTranslations() {
        const lang = State.language;
        document.querySelectorAll('[data-t]').forEach(el => {
            const key = el.dataset.t;
            if (Translations[lang][key]) el.innerText = Translations[lang][key];
        });
        document.getElementById('nav-home').innerText = Translations[lang].home;
        document.getElementById('nav-analyze').innerText = Translations[lang].analyze;
        document.getElementById('nav-dashboard').innerText = Translations[lang].dashboard;
        document.getElementById('nav-roles').innerText = Translations[lang].management;
        
        const navProfile = document.getElementById('nav-profile');
        if (navProfile) navProfile.innerText = Translations[lang].profile;
        const navCreators = document.getElementById('nav-creators');
        if (navCreators) navCreators.innerText = Translations[lang].creators;
        
        document.getElementById('nav-edu').firstChild.textContent = Translations[lang].education + " ";
    },

    showToast(message) {
        const container = document.getElementById('toast-container');
        const toast = document.createElement('div');
        toast.className = 'toast';
        toast.innerText = message;
        container.appendChild(toast);
        setTimeout(() => toast.remove(), 3000);
    },

    async runAnalysis() {
        const descInput = document.getElementById('waste-desc');
        const text = descInput.value.trim();
        if (!text) {
            this.showToast("Please enter a description first.");
            return;
        }

        const btn = document.getElementById('analyze-btn');
        const originalText = btn.innerText;
        btn.disabled = true;
        btn.innerHTML = `<div class="loader" style="width: 20px; height: 20px; border-width: 2px; margin-right: 8px;"></div> Analyzing...`;

        try {
            const res = await fetch(`${API_BASE}/analyze`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ text })
            });
            const data = await res.json();

            const resultDiv = document.getElementById('analysis-result');
            const typeEl = document.getElementById('result-type');
            const energyEl = document.getElementById('result-energy');
            const pathEl = document.getElementById('result-path');
            const card = resultDiv.querySelector('.card');

            typeEl.innerText = data.type;
            energyEl.innerText = data.energyPotential;
            pathEl.innerText = data.path;
            card.style.borderLeftColor = data.color;
            
            resultDiv.style.display = 'block';
            resultDiv.scrollIntoView({ behavior: 'smooth' });
            this.showToast("Classification Complete!");
        } catch (e) {
            console.error(e);
            this.showToast("Analysis failed. Check server.");
        } finally {
            btn.disabled = false;
            btn.innerText = originalText;
        }
    },

    async handleRoleAction(role, btn) {
        btn.disabled = true;
        const originalContent = btn.innerHTML;
        btn.innerHTML = `<div class="loader" style="width: 20px; height: 20px; border-width: 2px;"></div>`;
        
        try {
            if (role === 'request') {
                const typeSelect = document.getElementById('waste-type-select');
                const type = typeSelect ? typeSelect.value : 'Mix';
                const payload = { type: type };
                if (State.currentUser) payload.username = State.currentUser.username;

                const reqRes = await fetch(`${API_BASE}/requests`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(payload)
                });
                const reqData = await reqRes.json();
                this.showToast(`Request logged! Earned ${reqData.tokensEarned || 5} tokens.`);
                if (State.currentUser) {
                    State.currentUser.tokens += (reqData.tokensEarned || 5);
                }
            } else if (role === 'collect') {
                const pending = State.requests.find(r => r.status === 'requested');
                if (pending) {
                    await fetch(`${API_BASE}/requests/${pending.id}`, {
                        method: 'PATCH',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({ status: 'collected' })
                    });
                    this.showToast("Collector updated database!");
                }
            } else if (role === 'plant') {
                this.navigate('simulation');
                return;
            }
            await this.syncData();
        } catch (e) {
            console.error(e);
            btn.disabled = false;
            btn.innerHTML = originalContent;
        }
    },

    runSimulation() {
        const btn = document.getElementById('start-engine-btn');
        btn.disabled = true;
        const statusText = document.getElementById('sim-status-text');
        const progressBar = document.getElementById('sim-progress');
        const loader = document.getElementById('sim-loader');
        
        loader.style.display = 'block';
        
        const steps = [
            { id: 1, text: "Feeding Waste...", power: 10, energy: 0 },
            { id: 2, text: "Combusting Waste...", power: 85, energy: 5 },
            { id: 3, text: "Generating Steam...", power: 120, energy: 15 },
            { id: 4, text: "Spinning Turbine...", power: 450, energy: 45 },
            { id: 5, text: "Distributing Power...", power: 442, energy: 120 }
        ];

        let currentStep = 0;
        const interval = setInterval(async () => {
            if (currentStep >= steps.length) {
                clearInterval(interval);
                statusText.innerText = "Simulation Complete!";
                loader.style.display = 'none';
                
                // Save to backend
                await fetch(`${API_BASE}/simulation`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ power: 442, energy: 120, wasteType: 'Organic' })
                });
                
                // Clear one collected request if any
                const collected = State.requests.find(r => r.status === 'collected');
                if (collected) {
                    await fetch(`${API_BASE}/requests/${collected.id}`, {
                        method: 'PATCH',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({ status: 'processed' })
                    });
                }

                this.showToast("Results saved to Database!");
                await this.syncData();
                return;
            }

            const step = steps[currentStep];
            statusText.innerText = step.text;
            progressBar.style.width = ((currentStep + 1) / steps.length * 100) + "%";
            document.getElementById(`step-${step.id}`).classList.add('active');
            if (currentStep > 0) document.getElementById(`step-${steps[currentStep-1].id}`).classList.add('completed');
            document.getElementById('sim-power').innerText = step.power + " kW";
            document.getElementById('sim-energy').innerText = step.energy + " kWh";
            currentStep++;
        }, 1500);
    },

    initCharts() {
        const ctxEnergy = document.getElementById('energyChart').getContext('2d');
        new Chart(ctxEnergy, {
            type: 'line',
            data: {
                labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
                datasets: [{
                    label: 'Energy Generation (MWh)',
                    data: [12, 19, 15, 25, 22, 30, 28],
                    borderColor: '#10b981',
                    tension: 0.4,
                    fill: true,
                    backgroundColor: 'rgba(16, 185, 129, 0.1)'
                }]
            }
        });
        const ctxWaste = document.getElementById('wasteChart').getContext('2d');
        new Chart(ctxWaste, {
            type: 'doughnut',
            data: {
                labels: ['Organic', 'Plastic', 'Metal', 'E-waste'],
                datasets: [{
                    data: [55, 25, 12, 8],
                    backgroundColor: ['#10b981', '#3b82f6', '#f59e0b', '#6366f1']
                }]
            }
        });
    },

    setupAI() {
        const btn = document.getElementById('ai-chat-btn');
        const overlay = document.getElementById('ai-overlay');
        const close = document.getElementById('close-chat');
        const send = document.getElementById('send-msg');
        const input = document.getElementById('user-input');
        const messages = document.getElementById('chat-messages');

        btn.onclick = () => overlay.style.display = 'flex';
        close.onclick = () => overlay.style.display = 'none';

        const sendMessage = async () => {
            const text = input.value.trim();
            if (!text) return;
            const msgDiv = document.createElement('div');
            msgDiv.className = 'message user';
            msgDiv.innerText = text;
            messages.appendChild(msgDiv);
            input.value = '';
            messages.scrollTop = messages.scrollHeight;
            
            const botDiv = document.createElement('div');
            botDiv.className = 'message bot';
            botDiv.innerHTML = '<div class="loader" style="width:16px;height:16px;border-width:2px;display:inline-block;border-color:var(--text) transparent var(--text) transparent;"></div>';
            messages.appendChild(botDiv);
            messages.scrollTop = messages.scrollHeight;

            try {
                const res = await fetch(`${API_BASE}/chat`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ message: text })
                });
                const data = await res.json();
                botDiv.innerHTML = '';
                botDiv.innerText = data.reply;
            } catch (error) {
                botDiv.innerHTML = '';
                botDiv.innerText = "Error: Could not reach the assistant.";
            }
            messages.scrollTop = messages.scrollHeight;
        };
        send.onclick = sendMessage;
        input.onkeypress = (e) => { if (e.key === 'Enter') sendMessage(); };
    }
};

// Static templates for education
Pages['edu-system-template'] = ``;
Pages['edu-pollution-template'] = ``;

app.renderJourneyFlow = function() {
    const type = State.education.selectedJourney;
    const flows = {
        organic: [
            { t: "Waste", d: "Food scraps & green waste collected", icon: "🍎" },
            { t: "Segregation", d: "Separated from non-biodegradables", icon: "🔍" },
            { t: "Anaerobic Digestion", d: "Processed in oxygen-free tanks", icon: "⚗️" },
            { t: "Output", d: "Biogas + Organic Fertilizer", icon: "⚡" }
        ],
        plastic: [
            { t: "Waste", d: "PET bottles & containers", icon: "🥤" },
            { t: "Shredding", d: "Cleaned and cut into small flakes", icon: "✂️" },
            { t: "Melting", d: "Formed into recycled pellets", icon: "🔥" },
            { t: "Output", d: "New products or Synthetic Fuel", icon: "📦" }
        ],
        metal: [
            { t: "Waste", d: "Steel & Aluminum scrap", icon: "🥫" },
            { t: "Magnetic Sorting", d: "Automated separation", icon: "🧲" },
            { t: "Smelting", d: "Melted at high temperatures", icon: "🌡️" },
            { t: "Output", d: "Recycled Metal Ingots", icon: "🏗️" }
        ],
        'e-waste': [
            { t: "Waste", d: "Old electronics & gadgets", icon: "📱" },
            { t: "Dismantling", d: "Manual/Auto disassembly", icon: "🛠️" },
            { t: "Refining", d: "Extracting Gold, Copper & Lithium", icon: "✨" },
            { t: "Output", d: "Precious Metals Recovery", icon: "💰" }
        ]
    };

    return `
        <div class="journey-flow">
            ${flows[type].map((s, i) => `
                <div class="journey-step active" style="transition-delay: ${i * 0.1}s">
                    <div class="step-icon-circle">${s.icon}</div>
                    <div>
                        <h4 style="margin-bottom: 4px;">${s.t}</h4>
                        <p style="font-size: 0.875rem; color: var(--text-muted);">${s.d}</p>
                    </div>
                </div>
            `).join('')}
        </div>
    `;
};

app.updateJourney = function(type) {
    State.education.selectedJourney = type;
    document.getElementById('journey-card').innerHTML = this.renderJourneyFlow();
    document.querySelectorAll('.journey-btn').forEach(btn => {
        btn.classList.toggle('active', btn.innerText.toLowerCase() === type);
    });
};

app.renderCalcResults = function() {
    const val = State.education.calcValue;
    return `
        <div class="calc-stat">
            <span>⚡ Energy Potential</span>
            <strong>${(val * 0.5).toFixed(1)} kWh</strong>
        </div>
        <div class="calc-stat">
            <span>🌍 CO2 Impact</span>
            <strong>${(val * 0.8).toFixed(1)} kg</strong>
        </div>
        <div class="calc-stat">
            <span>🛡️ Landfill Saved</span>
            <strong>${(val * 0.9).toFixed(1)} kg</strong>
        </div>
        <div style="height: 6px; background: var(--border); border-radius: 3px; margin-top: 10px; overflow: hidden;">
            <div style="width: ${val}%; height: 100%; background: var(--primary); transition: width 0.3s ease;"></div>
        </div>
    `;
};

app.togglePollution = function(mode) {
    State.education.pollutionMode = mode;
    this.navigate('edu-pollution');
};

app.renderQuiz = function() {
    const qIdx = State.education.quiz.current;
    if (State.education.quiz.completed) {
        const score = State.education.quiz.score;
        let rank = "Beginner 🌿";
        if (score === 3) rank = "Eco-Warrior 🛡️";
        else if (score >= 1) rank = "Environmentally Aware 🌱";
        
        return `
            <div style="text-align: center;">
                <h2 style="font-size: 3rem; margin-bottom: 16px;">${score}/3</h2>
                <p style="font-size: 1.25rem; font-weight: 600; margin-bottom: 24px;">${rank}</p>
                <button class="btn btn-primary" onclick="app.resetQuiz()">Restart Quiz</button>
            </div>
        `;
    }

    const question = QuizData[qIdx];
    return `
        <div style="text-align: center; margin-bottom: 24px;">
            <p style="color: var(--text-muted); font-size: 0.875rem;">Question ${qIdx + 1} of 3</p>
            <h3 style="margin-top: 8px;">${question.q}</h3>
        </div>
        <div class="quiz-options">
            ${question.options.map((opt, i) => `
                <button class="quiz-option" onclick="app.handleQuizAnswer(${i})">${opt}</button>
            `).join('')}
        </div>
    `;
};

app.handleQuizAnswer = function(idx) {
    const qIdx = State.education.quiz.current;
    const correct = QuizData[qIdx].a === idx;
    const options = document.querySelectorAll('.quiz-option');
    
    options.forEach((opt, i) => {
        opt.disabled = true;
        if (i === QuizData[qIdx].a) opt.classList.add('correct');
        else if (i === idx) opt.classList.add('wrong');
    });

    if (correct) State.education.quiz.score++;

    setTimeout(() => {
        if (State.education.quiz.current < QuizData.length - 1) {
            State.education.quiz.current++;
        } else {
            State.education.quiz.completed = true;
        }
        document.getElementById('quiz-container').innerHTML = this.renderQuiz();
    }, 1500);
};

app.resetQuiz = function() {
    State.education.quiz = { current: 0, score: 0, completed: false };
    document.getElementById('quiz-container').innerHTML = this.renderQuiz();
};

app.initFactRotator = function() {
    let factIdx = 0;
    if (this.factInterval) clearInterval(this.factInterval);
    
    this.factInterval = setInterval(() => {
        factIdx = (factIdx + 1) % FactData.length;
        const el = document.getElementById('rotating-fact');
        if (el) {
            el.style.opacity = 0;
            setTimeout(() => {
                el.innerText = FactData[factIdx];
                el.style.opacity = 1;
            }, 300);
        }
    }, 5000);
};

window.app = app;
document.addEventListener('DOMContentLoaded', () => app.init());
