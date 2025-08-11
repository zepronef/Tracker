/**
 * WorldShards Farm Tracker - Professional Edition
 * Modular JavaScript Application with Gaming UI
 */

// Translation Manager
class TranslationManager {
    constructor() {
        this.translations = {
            fr: {
                title: "WorldShards Farm Tracker",
                subtitle: "Tracker professionnel pour vos sessions de farm",
                home: "Accueil",
                comparison: "Comparaison",
                prediction: "Prédiction",
                playerName: "Nom du joueur",
                mapSize: "Taille de la map",
                luck: "Luck",
                charges: "Charges utilisées",
                tokens: "Tokens obtenus",
                addSession: "Ajouter Session",
                statistics: "Statistiques",
                exportCSV: "Exporter CSV",
                creatorCode: "🌟 Soutenez le développement ! Utilisez le code créateur NAVRIIX 🌟",
                useCode: "Utiliser le code",
                newSession: "Nouvelle Session",
                sessionHistory: "Historique des Sessions",
                filterByPlayer: "Filtrer par joueur...",
                totalSessions: "Sessions Totales",
                totalTokens: "Tokens Totaux",
                avgPerSession: "Moyenne/Session",
                tokensPerCharge: "Ratio Tokens/Charge",
                comparativeAnalysis: "Analyse Comparative",
                predictionsAndTrends: "Prédictions et Tendances",
                allPlayers: "Tous les joueurs...",
                comparisonType: "Type de comparaison",
                byMapSize: "Par taille de map",
                byCharges: "Par tranches de charges",
                byLuck: "Par tranches de luck",
                estimatedLuck: "Luck estimée",
                plannedCharges: "Charges prévues",
                calculatePrediction: "Calculer Prédiction",
                predictedTokens: "Tokens Prédits",
                dataStored: "📊 Données stockées temporairement (7 jours) | 🔒 Aucune donnée personnelle collectée",
                sessionAdded: "Session ajoutée avec succès !",
                sessionDeleted: "Session supprimée",
                invalidData: "Données invalides. Veuillez vérifier vos entrées.",
                exportSuccess: "Données exportées en CSV",
                exportError: "Erreur lors de l'export",
                predictionCalculated: "Prédiction calculée",
                dataCleared: "Anciennes données supprimées",
                enterPlayerName: "Saisissez votre nom...",
                selectMapSize: "Sélectionner...",
                noDataAvailable: "Aucune donnée disponible",
                deleteSession: "Supprimer",
                date: "Date",
                player: "Joueur"
            },
            en: {
                title: "WorldShards Farm Tracker",
                subtitle: "Professional tracker for your farming sessions",
                home: "Home",
                comparison: "Comparison",
                prediction: "Prediction",
                playerName: "Player Name",
                mapSize: "Map Size",
                luck: "Luck",
                charges: "Charges Used",
                tokens: "Tokens Obtained",
                addSession: "Add Session",
                statistics: "Statistics",
                exportCSV: "Export CSV",
                creatorCode: "🌟 Support development! Use creator code NAVRIIX 🌟",
                useCode: "Use code",
                newSession: "New Session",
                sessionHistory: "Session History",
                filterByPlayer: "Filter by player...",
                totalSessions: "Total Sessions",
                totalTokens: "Total Tokens",
                avgPerSession: "Average/Session",
                tokensPerCharge: "Tokens/Charge Ratio",
                comparativeAnalysis: "Comparative Analysis",
                predictionsAndTrends: "Predictions and Trends",
                allPlayers: "All players...",
                comparisonType: "Comparison type",
                byMapSize: "By map size",
                byCharges: "By charge ranges",
                byLuck: "By luck ranges",
                estimatedLuck: "Estimated luck",
                plannedCharges: "Planned charges",
                calculatePrediction: "Calculate Prediction",
                predictedTokens: "Predicted Tokens",
                dataStored: "📊 Data stored temporarily (7 days) | 🔒 No personal data collected",
                sessionAdded: "Session added successfully!",
                sessionDeleted: "Session deleted",
                invalidData: "Invalid data. Please check your inputs.",
                exportSuccess: "Data exported to CSV",
                exportError: "Error during export",
                predictionCalculated: "Prediction calculated",
                dataCleared: "Old data cleared",
                enterPlayerName: "Enter your name...",
                selectMapSize: "Select...",
                noDataAvailable: "No data available",
                deleteSession: "Delete",
                date: "Date",
                player: "Player"
            }
        };
        this.currentLanguage = this.detectLanguage();
    }

    detectLanguage() {
        const saved = localStorage.getItem('ws-tracker-language');
        if (saved && this.translations[saved]) return saved;
        
        const browserLang = navigator.language.slice(0, 2);
        return this.translations[browserLang] ? browserLang : 'fr';
    }

    init() {
        this.updateLanguageToggle();
        this.translatePage();
    }

    translatePage() {
        document.querySelectorAll('[data-i18n]').forEach(element => {
            const key = element.getAttribute('data-i18n');
            const translation = this.translations[this.currentLanguage][key];
            if (translation) {
                if (element.tagName === 'INPUT' && element.type !== 'submit') {
                    element.placeholder = translation;
                } else {
                    element.textContent = translation;
                }
            }
        });
        
        document.documentElement.lang = this.currentLanguage;
    }

    updateLanguageToggle() {
        const toggle = document.querySelector('.language-toggle');
        if (!toggle) return;
        
        const flagIcon = toggle.querySelector('.flag-icon');
        const langText = toggle.querySelector('.lang-text');
        
        if (this.currentLanguage === 'fr') {
            flagIcon.textContent = '🇫🇷';
            langText.textContent = 'FR';
        } else {
            flagIcon.textContent = '🇬🇧';
            langText.textContent = 'EN';
        }
    }

    toggleLanguage() {
        this.currentLanguage = this.currentLanguage === 'fr' ? 'en' : 'fr';
        localStorage.setItem('ws-tracker-language', this.currentLanguage);
        this.updateLanguageToggle();
        this.translatePage();
        
        // Refresh UI components that depend on language
        if (window.app) {
            window.app.uiManager.updateStats();
            window.app.uiManager.renderSessionHistory();
        }
    }

    t(key) {
        return this.translations[this.currentLanguage][key] || key;
    }
}

// Validation Utilities
class ValidationUtils {
    static sanitizeString(str) {
        if (typeof str !== 'string') return '';
        
        return str
            .trim()
            .replace(/[<>'"&]/g, char => {
                const chars = {
                    '<': '&lt;',
                    '>': '&gt;',
                    '"': '&quot;',
                    "'": '&#39;',
                    '&': '&amp;'
                };
                return chars[char] || char;
            })
            .slice(0, 50);
    }

    static validateNumber(value, min = 0, max = 999999) {
        const num = parseInt(value);
        return !isNaN(num) && num >= min && num <= max ? num : null;
    }

    static validateMapSize(size) {
        const validSizes = ['Petite', 'Moyenne', 'Grande', 'Très Grande'];
        return validSizes.includes(size) ? size : null;
    }

    static validateSessionData(data) {
        const errors = [];
        
        if (!data.player || data.player.length < 1) {
            errors.push('Player name is required');
        }
        
        if (!ValidationUtils.validateMapSize(data.mapSize)) {
            errors.push('Valid map size is required');
        }
        
        if (ValidationUtils.validateNumber(data.luck) === null) {
            errors.push('Valid luck value is required');
        }
        
        if (ValidationUtils.validateNumber(data.charges, 1) === null) {
            errors.push('Valid charges value is required (min 1)');
        }
        
        if (ValidationUtils.validateNumber(data.tokens) === null) {
            errors.push('Valid tokens value is required');
        }
        
        return errors;
    }
}

// Data Manager
class DataManager {
    constructor() {
        this.storageKey = 'ws-tracker-sessions';
        this.maxAge = 7 * 24 * 60 * 60 * 1000; // 7 days
        this.sessions = this.loadSessions();
        this.cleanOldData();
    }

    loadSessions() {
        try {
            const data = localStorage.getItem(this.storageKey);
            return data ? JSON.parse(data) : this.getDefaultSessions();
        } catch (error) {
            console.error('Error loading sessions:', error);
            return this.getDefaultSessions();
        }
    }

    getDefaultSessions() {
        const now = new Date().toISOString();
        return [
            {
                id: 1,
                date: now,
                player: "PlayerOne",
                mapSize: "Grande",
                luck: 75,
                charges: 15,
                tokens: 45
            },
            {
                id: 2,
                date: now,
                player: "PlayerTwo",
                mapSize: "Petite",
                luck: 50,
                charges: 10,
                tokens: 25
            },
            {
                id: 3,
                date: now,
                player: "PlayerThree",
                mapSize: "Moyenne",
                luck: 100,
                charges: 20,
                tokens: 60
            }
        ];
    }

    saveSessions() {
        try {
            localStorage.setItem(this.storageKey, JSON.stringify(this.sessions));
        } catch (error) {
            console.error('Error saving sessions:', error);
            throw new Error('Unable to save session data');
        }
    }

    addSession(sessionData) {
        const errors = ValidationUtils.validateSessionData(sessionData);
        if (errors.length > 0) {
            throw new Error('Validation failed: ' + errors.join(', '));
        }

        const session = {
            id: Date.now(),
            date: new Date().toISOString(),
            player: ValidationUtils.sanitizeString(sessionData.player),
            mapSize: sessionData.mapSize,
            luck: ValidationUtils.validateNumber(sessionData.luck),
            charges: ValidationUtils.validateNumber(sessionData.charges, 1),
            tokens: ValidationUtils.validateNumber(sessionData.tokens)
        };

        this.sessions.unshift(session);
        this.saveSessions();
        return session;
    }

    deleteSession(sessionId) {
        const index = this.sessions.findIndex(s => s.id === sessionId);
        if (index !== -1) {
            this.sessions.splice(index, 1);
            this.saveSessions();
            return true;
        }
        return false;
    }

    cleanOldData() {
        const now = Date.now();
        const initialCount = this.sessions.length;
        
        this.sessions = this.sessions.filter(session => {
            const sessionDate = new Date(session.date).getTime();
            return (now - sessionDate) <= this.maxAge;
        });
        
        if (this.sessions.length !== initialCount) {
            this.saveSessions();
            console.log(`Cleaned ${initialCount - this.sessions.length} old sessions`);
        }
    }

    getSessions(playerFilter = null) {
        if (playerFilter) {
            const filter = playerFilter.toLowerCase();
            return this.sessions.filter(s => 
                s.player.toLowerCase().includes(filter)
            );
        }
        return [...this.sessions];
    }

    getPlayerNames() {
        const names = [...new Set(this.sessions.map(s => s.player))];
        return names.sort();
    }

    getStatistics(playerFilter = null) {
        const sessions = this.getSessions(playerFilter);
        
        if (sessions.length === 0) {
            return {
                totalSessions: 0,
                totalTokens: 0,
                avgTokens: 0,
                tokensPerCharge: 0
            };
        }

        const totalTokens = sessions.reduce((sum, s) => sum + s.tokens, 0);
        const totalCharges = sessions.reduce((sum, s) => sum + s.charges, 0);
        
        return {
            totalSessions: sessions.length,
            totalTokens,
            avgTokens: Math.round(totalTokens / sessions.length),
            tokensPerCharge: totalCharges > 0 ? (totalTokens / totalCharges).toFixed(1) : 0
        };
    }

    exportToCSV() {
        const sessions = this.getSessions();
        if (sessions.length === 0) {
            throw new Error('No data to export');
        }

        const headers = ['Date', 'Player', 'Map Size', 'Luck', 'Charges', 'Tokens'];
        const csvContent = [
            headers.join(','),
            ...sessions.map(session => [
                new Date(session.date).toLocaleString(),
                `"${session.player}"`,
                `"${session.mapSize}"`,
                session.luck,
                session.charges,
                session.tokens
            ].join(','))
        ].join('\n');

        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        const link = document.createElement('a');
        const url = URL.createObjectURL(blob);
        
        link.setAttribute('href', url);
        link.setAttribute('download', `worldshards-sessions-${new Date().toISOString().split('T')[0]}.csv`);
        link.style.visibility = 'hidden';
        
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        
        return true;
    }
}

// Chart Manager
class ChartManager {
    constructor(dataManager) {
        this.dataManager = dataManager;
        this.charts = {};
        this.colors = ['#1FB8CD', '#FFC185', '#B4413C', '#ECEBD5', '#5D878F', '#DB4545', '#D2BA4C', '#964325', '#944454', '#13343B'];
    }

    createComparisonChart(type, playerFilter = null) {
        const canvas = document.getElementById('comparison-chart');
        if (!canvas) return;

        // Destroy existing chart
        if (this.charts.comparison) {
            this.charts.comparison.destroy();
        }

        const sessions = this.dataManager.getSessions(playerFilter);
        if (sessions.length === 0) {
            this.showNoDataMessage(canvas);
            return;
        }

        let chartData;
        let chartOptions = {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    labels: { color: '#f5f5f5' }
                },
                tooltip: {
                    backgroundColor: 'rgba(22, 33, 62, 0.9)',
                    titleColor: '#00d4aa',
                    bodyColor: '#f5f5f5'
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: { color: '#f5f5f5' },
                    grid: { color: 'rgba(255, 255, 255, 0.1)' }
                },
                x: {
                    ticks: { color: '#f5f5f5' },
                    grid: { color: 'rgba(255, 255, 255, 0.1)' }
                }
            }
        };

        switch (type) {
            case 'mapSize':
                chartData = this.getMapSizeData(sessions);
                break;
            case 'charges':
                chartData = this.getChargesData(sessions);
                break;
            case 'luck':
                chartData = this.getLuckData(sessions);
                break;
            default:
                chartData = this.getMapSizeData(sessions);
        }

        this.charts.comparison = new Chart(canvas, {
            type: 'bar',
            data: chartData,
            options: chartOptions
        });
    }

    getMapSizeData(sessions) {
        const mapSizes = ['Petite', 'Moyenne', 'Grande', 'Très Grande'];
        const data = mapSizes.map(size => {
            const filtered = sessions.filter(s => s.mapSize === size);
            const avgTokens = filtered.length > 0 
                ? filtered.reduce((sum, s) => sum + s.tokens, 0) / filtered.length 
                : 0;
            return Math.round(avgTokens);
        });

        return {
            labels: mapSizes,
            datasets: [{
                label: 'Tokens moyens par taille de map',
                data: data,
                backgroundColor: this.colors.slice(0, 4),
                borderColor: '#00d4aa',
                borderWidth: 1
            }]
        };
    }

    getChargesData(sessions) {
        const ranges = [
            { label: '1-5', min: 1, max: 5 },
            { label: '6-10', min: 6, max: 10 },
            { label: '11-15', min: 11, max: 15 },
            { label: '16-20', min: 16, max: 20 },
            { label: '20+', min: 21, max: 999 }
        ];

        const data = ranges.map(range => {
            const filtered = sessions.filter(s => s.charges >= range.min && s.charges <= range.max);
            return filtered.length > 0 
                ? filtered.reduce((sum, s) => sum + s.tokens, 0) / filtered.length 
                : 0;
        });

        return {
            labels: ranges.map(r => `${r.label} charges`),
            datasets: [{
                label: 'Tokens moyens par tranche de charges',
                data: data.map(d => Math.round(d)),
                backgroundColor: this.colors.slice(0, 5),
                borderColor: '#00d4aa',
                borderWidth: 1
            }]
        };
    }

    getLuckData(sessions) {
        const ranges = [
            { label: '0-25', min: 0, max: 25 },
            { label: '26-50', min: 26, max: 50 },
            { label: '51-75', min: 51, max: 75 },
            { label: '76-100', min: 76, max: 100 },
            { label: '100+', min: 101, max: 999 }
        ];

        const data = ranges.map(range => {
            const filtered = sessions.filter(s => s.luck >= range.min && s.luck <= range.max);
            return filtered.length > 0 
                ? filtered.reduce((sum, s) => sum + s.tokens, 0) / filtered.length 
                : 0;
        });

        return {
            labels: ranges.map(r => `${r.label} luck`),
            datasets: [{
                label: 'Tokens moyens par tranche de luck',
                data: data.map(d => Math.round(d)),
                backgroundColor: this.colors.slice(0, 5),
                borderColor: '#00d4aa',
                borderWidth: 1
            }]
        };
    }

    createPredictionChart(historicalData, prediction) {
        const canvas = document.getElementById('prediction-chart');
        if (!canvas) return;

        if (this.charts.prediction) {
            this.charts.prediction.destroy();
        }

        const last10Sessions = historicalData.slice(0, 10).reverse();
        const labels = last10Sessions.map((_, index) => `Session ${index + 1}`);
        const actualTokens = last10Sessions.map(s => s.tokens);

        this.charts.prediction = new Chart(canvas, {
            type: 'line',
            data: {
                labels: [...labels, 'Prédiction'],
                datasets: [{
                    label: 'Tokens actuels',
                    data: [...actualTokens, null],
                    borderColor: '#00d4aa',
                    backgroundColor: 'rgba(0, 212, 170, 0.1)',
                    tension: 0.4,
                    fill: true
                }, {
                    label: 'Prédiction',
                    data: [...Array(actualTokens.length).fill(null), prediction.predicted],
                    borderColor: '#fdcb6e',
                    backgroundColor: 'rgba(253, 203, 110, 0.2)',
                    pointBackgroundColor: '#fdcb6e',
                    pointBorderColor: '#fdcb6e',
                    pointRadius: 8
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        labels: { color: '#f5f5f5' }
                    },
                    tooltip: {
                        backgroundColor: 'rgba(22, 33, 62, 0.9)',
                        titleColor: '#00d4aa',
                        bodyColor: '#f5f5f5'
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        ticks: { color: '#f5f5f5' },
                        grid: { color: 'rgba(255, 255, 255, 0.1)' }
                    },
                    x: {
                        ticks: { color: '#f5f5f5' },
                        grid: { color: 'rgba(255, 255, 255, 0.1)' }
                    }
                }
            }
        });
    }

    showNoDataMessage(canvas) {
        const ctx = canvas.getContext('2d');
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.fillStyle = '#f5f5f5';
        ctx.font = '18px Arial';
        ctx.textAlign = 'center';
        ctx.fillText('Aucune donnée disponible', canvas.width / 2, canvas.height / 2);
    }
}

// Prediction Engine
class PredictionEngine {
    constructor(dataManager) {
        this.dataManager = dataManager;
    }

    predict(mapSize, luck, charges, playerFilter = null) {
        const sessions = this.dataManager.getSessions(playerFilter);
        
        if (sessions.length === 0) {
            return { predicted: 0, range: '0 - 0', confidence: 0 };
        }

        // Simple linear regression based on similar conditions
        const similarSessions = sessions.filter(s => {
            const mapMatch = s.mapSize === mapSize;
            const luckRange = Math.abs(s.luck - luck) <= 25;
            const chargeRange = Math.abs(s.charges - charges) <= 5;
            
            return mapMatch || luckRange || chargeRange;
        });

        if (similarSessions.length === 0) {
            // Fallback to all sessions average
            const avgTokens = sessions.reduce((sum, s) => sum + s.tokens, 0) / sessions.length;
            const predicted = Math.round(avgTokens * (luck / 50) * (charges / 10));
            const range = Math.max(1, Math.round(predicted * 0.2));
            
            return {
                predicted,
                range: `${Math.max(0, predicted - range)} - ${predicted + range}`,
                confidence: 30
            };
        }

        // Calculate weighted average
        let totalWeight = 0;
        let weightedSum = 0;

        similarSessions.forEach(session => {
            let weight = 1;
            
            // Map size weight
            if (session.mapSize === mapSize) weight *= 3;
            
            // Luck proximity weight
            const luckDiff = Math.abs(session.luck - luck);
            weight *= Math.max(0.1, 1 - (luckDiff / 100));
            
            // Charge proximity weight
            const chargeDiff = Math.abs(session.charges - charges);
            weight *= Math.max(0.1, 1 - (chargeDiff / 20));
            
            totalWeight += weight;
            weightedSum += session.tokens * weight;
        });

        const predicted = Math.round(weightedSum / totalWeight);
        const variance = this.calculateVariance(similarSessions.map(s => s.tokens));
        const range = Math.round(Math.sqrt(variance));
        
        const confidence = Math.min(95, Math.round(
            (similarSessions.length / sessions.length) * 100 * 
            (1 - variance / (predicted * predicted))
        ));

        return {
            predicted,
            range: `${Math.max(0, predicted - range)} - ${predicted + range}`,
            confidence
        };
    }

    calculateVariance(values) {
        if (values.length === 0) return 0;
        
        const mean = values.reduce((sum, val) => sum + val, 0) / values.length;
        const squaredDiffs = values.map(val => Math.pow(val - mean, 2));
        return squaredDiffs.reduce((sum, diff) => sum + diff, 0) / values.length;
    }
}

// UI Manager
class UIManager {
    constructor(dataManager, chartManager, predictionEngine, translationManager) {
        this.dataManager = dataManager;
        this.chartManager = chartManager;
        this.predictionEngine = predictionEngine;
        this.translationManager = translationManager;
        this.currentPlayerFilter = null;
        
        this.debounceTimers = {};
    }

    init() {
        // Wait for DOM to be fully loaded
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => {
                this.setupUI();
            });
        } else {
            this.setupUI();
        }
    }

    setupUI() {
        this.bindEvents();
        this.updateStats();
        this.renderSessionHistory();
        this.setupPlayerAutocomplete();
        this.translationManager.init();
    }

    bindEvents() {
        // Navigation tabs
        const navTabs = document.querySelectorAll('.nav-tab');
        navTabs.forEach(tab => {
            tab.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                this.switchTab(e.target.dataset.tab);
            });
        });

        // Language toggle
        const languageToggle = document.querySelector('.language-toggle');
        if (languageToggle) {
            languageToggle.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                this.translationManager.toggleLanguage();
            });
        }

        // Creator code button
        const creatorBtn = document.querySelector('.creator-btn');
        if (creatorBtn) {
            creatorBtn.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                window.open('https://openloot.com/ambassador/link?code=NAVRIIX', '_blank');
                this.showNotification(this.translationManager.t('creatorCode'), 'success');
            });
        }

        // Session form
        const sessionForm = document.getElementById('session-form');
        if (sessionForm) {
            sessionForm.addEventListener('submit', (e) => {
                e.preventDefault();
                e.stopPropagation();
                this.handleSessionSubmit();
            });
        }

        // Export CSV
        const exportBtn = document.getElementById('export-csv');
        if (exportBtn) {
            exportBtn.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                this.handleExportCSV();
            });
        }

        // Player filter
        const playerFilter = document.getElementById('player-filter');
        if (playerFilter) {
            playerFilter.addEventListener('input', (e) => {
                this.debounce('playerFilter', () => {
                    this.currentPlayerFilter = e.target.value.trim() || null;
                    this.updateStats();
                    this.renderSessionHistory();
                }, 300);
            });
        }

        // Comparison controls
        const comparisonPlayerFilter = document.getElementById('comparison-player-filter');
        if (comparisonPlayerFilter) {
            comparisonPlayerFilter.addEventListener('input', (e) => {
                this.debounce('comparisonFilter', () => {
                    this.updateComparisonChart();
                }, 300);
            });
        }

        const comparisonType = document.getElementById('comparison-type');
        if (comparisonType) {
            comparisonType.addEventListener('change', () => {
                this.updateComparisonChart();
            });
        }

        // Prediction form
        const calculatePrediction = document.getElementById('calculate-prediction');
        if (calculatePrediction) {
            calculatePrediction.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                this.calculatePrediction();
            });
        }
    }

    debounce(key, func, delay) {
        clearTimeout(this.debounceTimers[key]);
        this.debounceTimers[key] = setTimeout(func, delay);
    }

    switchTab(tabName) {
        if (!tabName) return;

        // Update navigation
        document.querySelectorAll('.nav-tab').forEach(tab => {
            tab.classList.toggle('active', tab.dataset.tab === tabName);
        });

        // Update content
        document.querySelectorAll('.tab-content').forEach(content => {
            content.classList.toggle('active', content.id === `${tabName}-tab`);
        });

        // Initialize tab-specific content
        setTimeout(() => {
            switch (tabName) {
                case 'comparison':
                    this.updateComparisonChart();
                    break;
                case 'prediction':
                    this.initializePredictionTab();
                    break;
            }
        }, 100);
    }

    handleSessionSubmit() {
        try {
            const formData = {
                player: document.getElementById('player-name').value,
                mapSize: document.getElementById('map-size').value,
                luck: document.getElementById('luck').value,
                charges: document.getElementById('charges').value,
                tokens: document.getElementById('tokens').value
            };

            const session = this.dataManager.addSession(formData);
            
            // Reset form
            document.getElementById('session-form').reset();
            
            // Update UI
            this.updateStats();
            this.renderSessionHistory();
            this.showNotification(this.translationManager.t('sessionAdded'), 'success');
            
        } catch (error) {
            console.error('Session submission error:', error);
            this.showNotification(this.translationManager.t('invalidData'), 'error');
        }
    }

    handleExportCSV() {
        try {
            this.dataManager.exportToCSV();
            this.showNotification(this.translationManager.t('exportSuccess'), 'success');
        } catch (error) {
            console.error('Export error:', error);
            this.showNotification(this.translationManager.t('exportError'), 'error');
        }
    }

    updateStats() {
        const stats = this.dataManager.getStatistics(this.currentPlayerFilter);
        
        const totalSessions = document.getElementById('total-sessions');
        const totalTokens = document.getElementById('total-tokens');
        const avgTokens = document.getElementById('avg-tokens');
        const tokensPerCharge = document.getElementById('tokens-per-charge');
        
        if (totalSessions) totalSessions.textContent = stats.totalSessions;
        if (totalTokens) totalTokens.textContent = stats.totalTokens;
        if (avgTokens) avgTokens.textContent = stats.avgTokens;
        if (tokensPerCharge) tokensPerCharge.textContent = stats.tokensPerCharge;
    }

    renderSessionHistory() {
        const sessions = this.dataManager.getSessions(this.currentPlayerFilter);
        const container = document.getElementById('sessions-list');
        
        if (!container) return;
        
        if (sessions.length === 0) {
            container.innerHTML = `
                <div class="no-data">
                    <p>${this.translationManager.t('noDataAvailable')}</p>
                </div>
            `;
            return;
        }

        container.innerHTML = sessions.map(session => `
            <div class="session-item" data-session-id="${session.id}">
                <div class="session-info">
                    <div class="session-detail">
                        <div class="label">${this.translationManager.t('date')}</div>
                        <div class="value">${new Date(session.date).toLocaleString()}</div>
                    </div>
                    <div class="session-detail">
                        <div class="label">${this.translationManager.t('player')}</div>
                        <div class="value">${session.player}</div>
                    </div>
                    <div class="session-detail">
                        <div class="label">${this.translationManager.t('mapSize')}</div>
                        <div class="value">${session.mapSize}</div>
                    </div>
                    <div class="session-detail">
                        <div class="label">${this.translationManager.t('luck')}</div>
                        <div class="value">${session.luck}</div>
                    </div>
                    <div class="session-detail">
                        <div class="label">${this.translationManager.t('charges')}</div>
                        <div class="value">${session.charges}</div>
                    </div>
                    <div class="session-detail">
                        <div class="label">${this.translationManager.t('tokens')}</div>
                        <div class="value highlight">${session.tokens}</div>
                    </div>
                </div>
                <button class="delete-session" data-session-id="${session.id}" title="${this.translationManager.t('deleteSession')}">
                    ✕
                </button>
            </div>
        `).join('');

        // Bind delete events with proper event delegation
        container.addEventListener('click', (e) => {
            if (e.target.classList.contains('delete-session')) {
                e.preventDefault();
                e.stopPropagation();
                const sessionId = parseInt(e.target.dataset.sessionId);
                this.deleteSession(sessionId);
            }
        });
    }

    deleteSession(sessionId) {
        if (this.dataManager.deleteSession(sessionId)) {
            this.updateStats();
            this.renderSessionHistory();
            this.showNotification(this.translationManager.t('sessionDeleted'), 'success');
        }
    }

    setupPlayerAutocomplete() {
        const input = document.getElementById('player-name');
        const suggestions = document.querySelector('.player-suggestions');
        
        if (!input || !suggestions) return;
        
        input.addEventListener('input', (e) => {
            this.debounce('autocomplete', () => {
                const query = e.target.value.toLowerCase();
                if (query.length < 2) {
                    suggestions.style.display = 'none';
                    return;
                }
                
                const players = this.dataManager.getPlayerNames()
                    .filter(name => name.toLowerCase().includes(query))
                    .slice(0, 5);
                
                if (players.length > 0) {
                    suggestions.innerHTML = players.map(name => 
                        `<div class="suggestion-item">${name}</div>`
                    ).join('');
                    suggestions.style.display = 'block';
                    
                    // Bind click events
                    suggestions.querySelectorAll('.suggestion-item').forEach(item => {
                        item.addEventListener('click', () => {
                            input.value = item.textContent;
                            suggestions.style.display = 'none';
                        });
                    });
                } else {
                    suggestions.style.display = 'none';
                }
            }, 200);
        });
        
        // Hide suggestions when clicking outside
        document.addEventListener('click', (e) => {
            if (!input.contains(e.target) && !suggestions.contains(e.target)) {
                suggestions.style.display = 'none';
            }
        });
    }

    updateComparisonChart() {
        const playerFilter = document.getElementById('comparison-player-filter')?.value.trim() || null;
        const type = document.getElementById('comparison-type')?.value || 'mapSize';
        this.chartManager.createComparisonChart(type, playerFilter);
    }

    initializePredictionTab() {
        // Set default values
        const mapSizeSelect = document.getElementById('predict-map-size');
        const luckInput = document.getElementById('predict-luck');
        const chargesInput = document.getElementById('predict-charges');
        
        if (mapSizeSelect) mapSizeSelect.value = 'Moyenne';
        if (luckInput) luckInput.value = '75';
        if (chargesInput) chargesInput.value = '15';
    }

    calculatePrediction() {
        try {
            const mapSize = document.getElementById('predict-map-size')?.value;
            const luck = parseInt(document.getElementById('predict-luck')?.value);
            const charges = parseInt(document.getElementById('predict-charges')?.value);
            
            if (!mapSize || isNaN(luck) || isNaN(charges)) {
                throw new Error('Invalid prediction parameters');
            }
            
            const prediction = this.predictionEngine.predict(mapSize, luck, charges);
            
            const predictedTokensEl = document.getElementById('predicted-tokens');
            const predictionRangeEl = document.getElementById('prediction-range');
            
            if (predictedTokensEl) predictedTokensEl.textContent = prediction.predicted;
            if (predictionRangeEl) {
                predictionRangeEl.textContent = 
                    `Fourchette: ${prediction.range} (${prediction.confidence}% confiance)`;
            }
            
            // Update chart
            const sessions = this.dataManager.getSessions();
            this.chartManager.createPredictionChart(sessions, prediction);
            
            this.showNotification(this.translationManager.t('predictionCalculated'), 'success');
            
        } catch (error) {
            console.error('Prediction error:', error);
            this.showNotification('Erreur de prédiction', 'error');
        }
    }

    showNotification(message, type = 'info') {
        const container = document.getElementById('notification-container');
        if (!container) return;
        
        const notification = document.createElement('div');
        
        notification.className = `notification ${type}`;
        notification.textContent = message;
        
        container.appendChild(notification);
        
        setTimeout(() => {
            notification.style.opacity = '0';
            notification.style.transform = 'translateX(100%)';
            setTimeout(() => {
                if (container.contains(notification)) {
                    container.removeChild(notification);
                }
            }, 300);
        }, 3000);
    }
}

// Main Application
class WorldShardsTracker {
    constructor() {
        this.translationManager = new TranslationManager();
        this.dataManager = new DataManager();
        this.chartManager = new ChartManager(this.dataManager);
        this.predictionEngine = new PredictionEngine(this.dataManager);
        this.uiManager = new UIManager(
            this.dataManager, 
            this.chartManager, 
            this.predictionEngine, 
            this.translationManager
        );
        
        // Make available globally for debugging
        window.app = this;
        
        this.initializeErrorHandling();
        this.uiManager.init();
        console.log('WorldShards Tracker initialized successfully');
    }

    initializeErrorHandling() {
        window.addEventListener('error', (event) => {
            console.error('Application error:', event.error);
            if (this.uiManager) {
                this.uiManager.showNotification('Une erreur inattendue s\'est produite', 'error');
            }
        });
        
        window.addEventListener('unhandledrejection', (event) => {
            console.error('Unhandled promise rejection:', event.reason);
            if (this.uiManager) {
                this.uiManager.showNotification('Erreur de traitement des données', 'error');
            }
        });
    }
}

// Initialize application when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    try {
        new WorldShardsTracker();
    } catch (error) {
        console.error('Failed to initialize application:', error);
        document.body.innerHTML = `
            <div style="text-align: center; padding: 50px; color: #ff4757;">
                <h2>Erreur de chargement</h2>
                <p>Impossible de charger l'application. Veuillez recharger la page.</p>
            </div>
        `;
    }
});