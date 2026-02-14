(function() {
    'use strict';

    const PLUGIN_NAME = 'ТОП КИНО';
    const STORAGE_KEY = 'top_kino_ratings';
    const SETTINGS_KEY = 'top_kino_settings';
    const TMDB_API_KEY = '4ef0d7355d9ffb5151e987764708ce96';
    
    const SUPABASE_URL = 'https://mnmyydoebmsddnyrlqvx.supabase.co';
    const SUPABASE_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im1ubXl5ZG9lYm1zZGRueXJscXZ4Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzEwMjk5NTksImV4cCI6MjA4NjYwNTk1OX0.FWEM6m0QRNQTotOu8kANEsl99jDGsLx-_tIC7vCj7D8';
    const USE_SUPABASE = SUPABASE_URL && SUPABASE_KEY;
    
    const ICONS = {
        star: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>',
        fire: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M13.5.67s.74 2.65.74 4.8c0 2.06-1.35 3.73-3.41 3.73-2.07 0-3.63-1.67-3.63-3.73l.03-.36C5.21 7.51 4 10.62 4 14c0 4.42 3.58 8 8 8s8-3.58 8-8C20 8.61 17.41 3.8 13.5.67zM11.71 19c-1.78 0-3.22-1.4-3.22-3.14 0-1.62 1.05-2.76 2.81-3.12 1.77-.36 3.6-1.21 4.62-2.58.39 1.29.59 2.65.59 4.04 0 2.65-2.15 4.8-4.8 4.8z"/></svg>',
        crown: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M5 16L3 5l5.5 5L12 4l3.5 6L21 5l-2 11H5m14 3c0 .6-.4 1-1 1H6c-.6 0-1-.4-1-1v-1h14v1z"/></svg>',
        settings: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 15.5A3.5 3.5 0 0 1 8.5 12 3.5 3.5 0 0 1 12 8.5a3.5 3.5 0 0 1 3.5 3.5 3.5 3.5 0 0 1-3.5 3.5m7.43-2.53c.04-.32.07-.64.07-.97 0-.33-.03-.66-.07-1l2.11-1.63c.19-.15.24-.42.12-.64l-2-3.46c-.12-.22-.39-.31-.61-.22l-2.49 1c-.52-.39-1.06-.73-1.69-.98l-.37-2.65A.506.506 0 0 0 14 2h-4c-.25 0-.46.18-.5.42l-.37 2.65c-.63.25-1.17.59-1.69.98l-2.49-1c-.22-.09-.49 0-.61.22l-2 3.46c-.13.22-.07.49.12.64L4.57 11c-.04.34-.07.67-.07 1 0 .33.03.65.07.97l-2.11 1.66c-.19.15-.25.42-.12.64l2 3.46c.12.22.39.3.61.22l2.49-1.01c.52.4 1.06.74 1.69.99l.37 2.65c.04.24.25.42.5.42h4c.25 0 .46-.18.5-.42l.37-2.65c.63-.26 1.17-.59 1.69-.99l2.49 1.01c.22.08.49 0 .61-.22l2-3.46c.12-.22.07-.49-.12-.64l-2.11-1.66z"/></svg>',
        play: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>',
        info: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M11 17h2v-6h-2v6zm1-15C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zM11 9h2V7h-2v2z"/></svg>',
        download: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M19 9h-4V3H9v6H5l7 7 7-7zM5 18v2h14v-2H5z"/></svg>',
        film: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M18 4l2 4h-3l-2-4h-2l2 4h-3l-2-4H8l2 4H7L5 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V4h-4z"/></svg>',
        check: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>',
        close: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/></svg>',
        database: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 3C7.58 3 4 4.79 4 7s3.58 4 8 4 8-1.79 8-4-3.58-4-8-4zM4 9v3c0 2.21 3.58 4 8 4s8-1.79 8-4V9c0 2.21-3.58 4-8 4s-8-1.79-8-4zm0 5v3c0 2.21 3.58 4 8 4s8-1.79 8-4v-3c0 2.21-3.58 4-8 4s-8-1.79-8-4z"/></svg>',
        palette: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 3c-4.97 0-9 4.03-9 9s4.03 9 9 9c.83 0 1.5-.67 1.5-1.5 0-.39-.15-.74-.39-1.01-.23-.26-.38-.61-.38-.99 0-.83.67-1.5 1.5-1.5H16c2.76 0 5-2.24 5-5 0-4.42-4.03-8-9-8zm-5.5 9c-.83 0-1.5-.67-1.5-1.5S5.67 9 6.5 9 8 9.67 8 10.5 7.33 12 6.5 12zm3-4C8.67 8 8 7.33 8 6.5S8.67 5 9.5 5s1.5.67 1.5 1.5S10.33 8 9.5 8zm5 0c-.83 0-1.5-.67-1.5-1.5S13.67 5 14.5 5s1.5.67 1.5 1.5S15.33 8 14.5 8zm3 4c-.83 0-1.5-.67-1.5-1.5S16.67 9 17.5 9s1.5.67 1.5 1.5-.67 1.5-1.5 1.5z"/></svg>',
        people: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z"/></svg>',
        theater: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M18 3v2h-2V3H8v2H6V3H4v18h2v-2h2v2h8v-2h2v2h2V3h-2zM8 17H6v-2h2v2zm0-4H6v-2h2v2zm0-4H6V7h2v2zm10 8h-2v-2h2v2zm0-4h-2v-2h2v2zm0-4h-2V7h2v2z"/></svg>'
    };
    
    let ratingsStorage = {};
    let settings = {
        cardStyle: 'modern',
        showYear: true,
        showTMDB: true,
        showVotes: true,
        animationSpeed: 'fast',
        cardSize: 'medium',
        theme: 'gold',
        gridStyle: 'grid',
        showBackdrop: true,
        compactMode: false,
        glowEffect: true,
        showBadges: true
    };

    const THEMES = {
        gold: { primary: '#ffd700', secondary: '#ffed4e', accent: '#ffa500' },
        blue: { primary: '#2196F3', secondary: '#64B5F6', accent: '#1976D2' },
        purple: { primary: '#9C27B0', secondary: '#BA68C8', accent: '#7B1FA2' },
        red: { primary: '#f44336', secondary: '#e57373', accent: '#d32f2f' },
        green: { primary: '#4CAF50', secondary: '#81C784', accent: '#388E3C' },
        orange: { primary: '#FF9800', secondary: '#FFB74D', accent: '#F57C00' },
        pink: { primary: '#E91E63', secondary: '#F06292', accent: '#C2185B' }
    };

    function loadSettings() {
        try {
            const stored = localStorage.getItem(SETTINGS_KEY);
            if (stored) settings = { ...settings, ...JSON.parse(stored) };
        } catch (e) {}
    }

    function saveSettings() {
        localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
        updateTheme();
    }

    function updateTheme() {
        const theme = THEMES[settings.theme] || THEMES.gold;
        document.documentElement.style.setProperty('--theme-primary', theme.primary);
        document.documentElement.style.setProperty('--theme-secondary', theme.secondary);
        document.documentElement.style.setProperty('--theme-accent', theme.accent);
    }

    function loadRatings() {
        try {
            const stored = localStorage.getItem(STORAGE_KEY);
            ratingsStorage = stored ? JSON.parse(stored) : {};
        } catch (e) {
            ratingsStorage = {};
        }
    }

    function saveRatings() {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(ratingsStorage));
    }

    async function supabaseRequest(method, endpoint, data = null) {
        if (!USE_SUPABASE) return null;
        
        try {
            const options = {
                method: method,
                headers: {
                    'Content-Type': 'application/json',
                    'apikey': SUPABASE_KEY,
                    'Authorization': `Bearer ${SUPABASE_KEY}`
                }
            };
            
            if (data) options.body = JSON.stringify(data);
            
            const response = await fetch(`${SUPABASE_URL}/rest/v1/${endpoint}`, options);
            return await response.json();
        } catch (e) {
            console.error('[TopKino] Supabase error:', e);
            return null;
        }
    }

    async function syncRatingToSupabase(movieId, stars) {
        if (!USE_SUPABASE) return;
        await supabaseRequest('POST', 'ratings', {
            movie_id: movieId,
            rating: stars,
            created_at: new Date().toISOString()
        });
    }

    async function getRatingsFromSupabase(movieId) {
        if (!USE_SUPABASE) return null;
        
        const result = await supabaseRequest('GET', `ratings?movie_id=eq.${movieId}&select=rating`);
        if (!result || !Array.isArray(result)) return null;
        
        const ratings = result.map(r => r.rating);
        return {
            average: ratings.length > 0 ? ratings.reduce((a, b) => a + b) / ratings.length : 0,
            votes: ratings.length
        };
    }

    function getMovieRating(movieId) {
        if (!ratingsStorage[movieId]) {
            ratingsStorage[movieId] = { totalStars: 0, votes: 0, average: 0 };
        }
        return ratingsStorage[movieId];
    }

    async function setUserRating(movieId, stars) {
        const rating = getMovieRating(movieId);
        rating.totalStars += stars;
        rating.votes += 1;
        rating.average = rating.totalStars / rating.votes;
        saveRatings();
        
        if (USE_SUPABASE) {
            await syncRatingToSupabase(movieId, stars);
            const supabaseRating = await getRatingsFromSupabase(movieId);
            if (supabaseRating) {
                rating.average = supabaseRating.average;
                rating.votes = supabaseRating.votes;
            }
        }
        
        return rating;
    }

    function getTopMovies() {
        return Object.keys(ratingsStorage)
            .map(id => ({ id, ...ratingsStorage[id] }))
            .sort((a, b) => b.average !== a.average ? b.average - a.average : b.votes - a.votes);
    }

    async function fetchPopularMovies(page = 1) {
        try {
            const url = `https://api.themoviedb.org/3/movie/popular?api_key=${TMDB_API_KEY}&language=ru-RU&page=${page}`;
            const response = await fetch(url);
            const data = await response.json();
            return data.results || [];
        } catch (e) {
            return [];
        }
    }

    async function fetchMovieDetails(movieId) {
        try {
            const url = `https://api.themoviedb.org/3/movie/${movieId}?api_key=${TMDB_API_KEY}&language=ru-RU&append_to_response=images`;
            const response = await fetch(url);
            return await response.json();
        } catch (e) {
            return null;
        }
    }

    class TopKino {
        constructor(object) {
            this.object = object;
            this.currentPage = 1;
            this.movies = [];
            this.loading = false;
            this.viewMode = 'popular';
        }

        create() {
            loadRatings();
            loadSettings();
            updateTheme();
            this.html = $('<div class="top-kino-container"></div>');
            this.loadAndRender();
            return this.html;
        }

        async loadAndRender() {
            await this.loadMovies();
            this.renderContent();
        }

        renderContent() {
            this.html.empty();
            this.html.attr('data-compact', settings.compactMode);

            const header = $(`
                <div class="top-kino-header">
                    <div class="top-kino-title">
                        <div class="title-icon">${ICONS.star}</div>
                        <h1>${PLUGIN_NAME}</h1>
                        <div class="title-icon">${ICONS.star}</div>
                    </div>
                    <div class="top-kino-subtitle">Ваш личный кинозал с рейтингами</div>
                    <div class="top-kino-tabs">
                        <div class="button selector top-kino-tab ${this.viewMode === 'popular' ? 'active' : ''}" data-mode="popular">
                            <div class="tab-icon">${ICONS.fire}</div>
                            <span>Популярное</span>
                        </div>
                        <div class="button selector top-kino-tab ${this.viewMode === 'top' ? 'active' : ''}" data-mode="top">
                            <div class="tab-icon">${ICONS.crown}</div>
                            <span>Топ рейтинг</span>
                        </div>
                        <div class="button selector top-kino-tab settings-tab" data-mode="settings">
                            <div class="tab-icon">${ICONS.settings}</div>
                            <span>Настройки</span>
                        </div>
                    </div>
                    ${USE_SUPABASE ? `<div class="db-status"><div class="db-icon">${ICONS.database}</div>Подключено к облачной базе данных</div>` : ''}
                </div>
            `);

            const self = this;
            header.find('.top-kino-tab').on('hover:enter', function() {
                const mode = $(this).data('mode');
                
                if (mode === 'settings') {
                    self.showSettings();
                } else if (mode !== self.viewMode) {
                    self.viewMode = mode;
                    self.movies = [];
                    self.currentPage = 1;
                    self.loadAndRender();
                }
            });

            header.find('.top-kino-tab').on('hover:focus', function() {
                self.scrollToElement($(this), 100);
            });

            this.html.append(header);

            if (this.movies.length > 0) {
                const gridClass = settings.gridStyle === 'list' ? 'top-kino-list' : 'top-kino-grid';
                const grid = $(`<div class="${gridClass}" data-style="${settings.cardStyle}" data-size="${settings.cardSize}"></div>`);

                this.movies.forEach((movie, index) => {
                    const card = this.createCard(movie, index + 1);
                    grid.append(card);
                });

                this.html.append(grid);

                if (this.viewMode === 'popular') {
                    const loadMore = $(`
                        <div class="top-kino-loadmore">
                            <div class="button selector loadmore-btn">
                                <div class="btn-icon">${ICONS.download}</div>
                                <span>Загрузить еще</span>
                            </div>
                        </div>
                    `);

                    loadMore.find('.button').on('hover:enter', async function() {
                        Lampa.Noty.show('Загрузка...');
                        self.currentPage++;
                        await self.loadMovies();
                        self.renderContent();
                    });

                    loadMore.find('.button').on('hover:focus', function() {
                        self.scrollToElement($(this), 100);
                    });

                    this.html.append(loadMore);
                }
            } else {
                const empty = $(`
                    <div class="top-kino-empty">
                        <div class="empty-icon">${ICONS.film}</div>
                        <h2>${this.viewMode === 'top' ? 'Пока нет оценок' : 'Загрузка...'}</h2>
                        <p>${this.viewMode === 'top' ? 'Начните оценивать фильмы, чтобы создать свой топ!' : 'Подождите немного...'}</p>
                    </div>
                `);
                this.html.append(empty);
            }

            Lampa.Controller.enable('content');
        }

        createCard(movie, position) {
            const rating = getMovieRating(movie.id);
            const poster = movie.poster_path ? `https://image.tmdb.org/t/p/w500${movie.poster_path}` : '';
            const backdrop = settings.showBackdrop && movie.backdrop_path ? `https://image.tmdb.org/t/p/w780${movie.backdrop_path}` : '';

            const card = $(`
                <div class="top-kino-card selector" data-movie-id="${movie.id}">
                    ${this.viewMode === 'top' && settings.showBadges ? `
                        <div class="card-badge position-badge">
                            <div class="badge-icon">${ICONS.crown}</div>
                            <span>#${position}</span>
                        </div>
                    ` : ''}
                    ${settings.glowEffect ? '<div class="card-glow"></div>' : ''}
                    <div class="card-shine"></div>
                    ${backdrop && !settings.compactMode ? `<div class="card-backdrop" style="background-image:url(${backdrop})"></div>` : ''}
                    <div class="top-kino-card__poster">
                        ${poster ? `<img src="${poster}" alt="${movie.title}" class="top-kino-card__img">` : `<div class="top-kino-card__noimg"><div class="noimg-icon">${ICONS.film}</div></div>`}
                        <div class="poster-overlay">
                            <div class="rating-badge">
                                ${rating.votes > 0 ? `
                                    <div class="badge-icon-small">${ICONS.star}</div>
                                    <span class="badge-value">${rating.average.toFixed(1)}</span>
                                ` : `<span class="badge-new">Новинка</span>`}
                            </div>
                        </div>
                    </div>
                    <div class="top-kino-card__info">
                        <div class="top-kino-card__title">${movie.title || movie.name}</div>
                        ${settings.showYear ? `<div class="top-kino-card__year">${movie.release_date ? movie.release_date.split('-')[0] : 'N/A'}</div>` : ''}
                        <div class="top-kino-card__ratings">
                            ${settings.showTMDB ? `
                                <div class="rating-item rating-tmdb">
                                    <div class="ri-icon">${ICONS.theater}</div>
                                    <span class="ri-value">${(movie.vote_average || 0).toFixed(1)}</span>
                                </div>
                            ` : ''}
                            <div class="rating-item rating-user">
                                <div class="ri-icon">${ICONS.people}</div>
                                <span class="ri-value">${rating.votes > 0 ? rating.average.toFixed(1) : '-'}</span>
                                ${settings.showVotes && rating.votes > 0 ? `<span class="ri-count">(${rating.votes})</span>` : ''}
                            </div>
                        </div>
                    </div>
                </div>
            `);

            const self = this;
            const speed = settings.animationSpeed === 'fast' ? 100 : settings.animationSpeed === 'slow' ? 400 : 250;
            
            card.on('hover:focus', function() {
                self.scrollToElement($(this), speed);
            });

            card.on('hover:enter', function() {
                Lampa.Select.show({
                    title: movie.title || movie.name,
                    items: [
                        { title: 'Смотреть фильм', value: 'watch', icon: ICONS.play },
                        { title: 'Оценить', value: 'rate', icon: ICONS.star },
                        { title: 'Информация', value: 'info', icon: ICONS.info }
                    ],
                    onSelect: function(item) {
                        if (item.value === 'watch') {
                            Lampa.Activity.push({
                                url: '',
                                title: movie.title || movie.name,
                                component: 'full',
                                id: movie.id,
                                method: movie.name ? 'tv' : 'movie',
                                card: movie
                            });
                        } else if (item.value === 'rate') {
                            self.showRatingDialog(movie);
                        } else if (item.value === 'info') {
                            self.showMovieInfo(movie, rating);
                        }
                    },
                    onBack: () => Lampa.Controller.toggle('content')
                });
            });

            return card;
        }

        showMovieInfo(movie, rating) {
            const infoHtml = $(`
                <div class="movie-info-modal">
                    <div class="info-poster">
                        ${movie.poster_path ? `<img src="https://image.tmdb.org/t/p/w300${movie.poster_path}" alt="${movie.title}">` : ''}
                    </div>
                    <div class="info-content">
                        <h2>${movie.title || movie.name}</h2>
                        <div class="info-stats">
                            <div class="stat-item">
                                <div class="stat-icon">${ICONS.theater}</div>
                                <div class="stat-text">
                                    <span class="stat-label">Рейтинг TMDB</span>
                                    <span class="stat-value">${(movie.vote_average || 0).toFixed(1)} / 10</span>
                                </div>
                            </div>
                            <div class="stat-item">
                                <div class="stat-icon">${ICONS.people}</div>
                                <div class="stat-text">
                                    <span class="stat-label">Наш рейтинг</span>
                                    <span class="stat-value">${rating.votes > 0 ? `${rating.average.toFixed(1)} / 5 (${rating.votes} голосов)` : 'Нет оценок'}</span>
                                </div>
                            </div>
                            <div class="stat-item">
                                <div class="stat-icon">${ICONS.film}</div>
                                <div class="stat-text">
                                    <span class="stat-label">Год выпуска</span>
                                    <span class="stat-value">${movie.release_date ? movie.release_date.split('-')[0] : 'Неизвестно'}</span>
                                </div>
                            </div>
                        </div>
                        <div class="info-overview">
                            <h3>Описание</h3>
                            <p>${movie.overview || 'Описание отсутствует'}</p>
                        </div>
                    </div>
                </div>
            `);

            Lampa.Modal.open({
                title: '',
                html: infoHtml,
                onBack: () => Lampa.Modal.close()
            });
        }

        showSettings() {
            const self = this;
            const themes = Object.keys(THEMES);
            
            Lampa.Select.show({
                title: 'Настройки дизайна',
                items: [
                    { title: `Тема: ${settings.theme}`, value: 'theme' },
                    { title: `Стиль: ${settings.cardStyle}`, value: 'style' },
                    { title: `Размер: ${settings.cardSize}`, value: 'size' },
                    { title: `Сетка: ${settings.gridStyle}`, value: 'grid' },
                    { title: `Скорость: ${settings.animationSpeed}`, value: 'speed' },
                    { title: `${settings.showYear ? ICONS.check : ICONS.close} Показывать год`, value: 'year' },
                    { title: `${settings.showTMDB ? ICONS.check : ICONS.close} TMDB рейтинг`, value: 'tmdb' },
                    { title: `${settings.showVotes ? ICONS.check : ICONS.close} Количество голосов`, value: 'votes' },
                    { title: `${settings.showBackdrop ? ICONS.check : ICONS.close} Фоновые изображения`, value: 'backdrop' },
                    { title: `${settings.glowEffect ? ICONS.check : ICONS.close} Эффект свечения`, value: 'glow' },
                    { title: `${settings.showBadges ? ICONS.check : ICONS.close} Значки позиций`, value: 'badges' },
                    { title: `${settings.compactMode ? ICONS.check : ICONS.close} Компактный режим`, value: 'compact' },
                    { title: 'Сбросить все', value: 'reset' }
                ],
                onSelect: function(item) {
                    switch(item.value) {
                        case 'theme':
                            const currentIndex = themes.indexOf(settings.theme);
                            settings.theme = themes[(currentIndex + 1) % themes.length];
                            break;
                        case 'style':
                            settings.cardStyle = settings.cardStyle === 'modern' ? 'classic' : settings.cardStyle === 'classic' ? 'minimal' : 'modern';
                            break;
                        case 'size':
                            settings.cardSize = settings.cardSize === 'small' ? 'medium' : settings.cardSize === 'medium' ? 'large' : 'small';
                            break;
                        case 'grid':
                            settings.gridStyle = settings.gridStyle === 'grid' ? 'list' : 'grid';
                            break;
                        case 'speed':
                            settings.animationSpeed = settings.animationSpeed === 'fast' ? 'normal' : settings.animationSpeed === 'normal' ? 'slow' : 'fast';
                            break;
                        case 'year':
                            settings.showYear = !settings.showYear;
                            break;
                        case 'tmdb':
                            settings.showTMDB = !settings.showTMDB;
                            break;
                        case 'votes':
                            settings.showVotes = !settings.showVotes;
                            break;
                        case 'backdrop':
                            settings.showBackdrop = !settings.showBackdrop;
                            break;
                        case 'glow':
                            settings.glowEffect = !settings.glowEffect;
                            break;
                        case 'badges':
                            settings.showBadges = !settings.showBadges;
                            break;
                        case 'compact':
                            settings.compactMode = !settings.compactMode;
                            break;
                        case 'reset':
                            settings = {
                                cardStyle: 'modern',
                                showYear: true,
                                showTMDB: true,
                                showVotes: true,
                                animationSpeed: 'fast',
                                cardSize: 'medium',
                                theme: 'gold',
                                gridStyle: 'grid',
                                showBackdrop: true,
                                compactMode: false,
                                glowEffect: true,
                                showBadges: true
                            };
                            break;
                    }
                    saveSettings();
                    self.renderContent();
                    Lampa.Noty.show('Настройки сохранены');
                },
                onBack: () => Lampa.Controller.toggle('content')
            });
        }

        scrollToElement(element, speed = 100) {
            const container = this.html;
            const elementTop = element.offset().top - container.offset().top + container.scrollTop();
            const elementHeight = element.outerHeight();
            const containerHeight = container.height();
            const scrollTop = container.scrollTop();

            if (elementTop < scrollTop + 50 || elementTop + elementHeight > scrollTop + containerHeight - 50) {
                const targetScroll = elementTop - (containerHeight / 2) + (elementHeight / 2);
                container.animate({ scrollTop: targetScroll }, speed);
            }
        }

        showRatingDialog(movie) {
            const rating = getMovieRating(movie.id);
            const self = this;

            Lampa.Select.show({
                title: 'Оцените фильм',
                subtitle: `${movie.title || movie.name}`,
                description: `Текущий рейтинг: ${rating.average.toFixed(1)} (${rating.votes} голосов)${USE_SUPABASE ? ' • Синхронизация с облаком' : ''}`,
                items: [
                    { title: '1 звезда - Ужасно', value: 1 },
                    { title: '2 звезды - Плохо', value: 2 },
                    { title: '3 звезды - Нормально', value: 3 },
                    { title: '4 звезды - Хорошо', value: 4 },
                    { title: '5 звезд - Шедевр!', value: 5 }
                ],
                onSelect: async function(item) {
                    Lampa.Noty.show('Сохранение...');
                    await setUserRating(movie.id, item.value);
                    Lampa.Noty.show(`Оценка ${item.value}/5 сохранена!`);
                    self.renderContent();
                },
                onBack: () => Lampa.Controller.toggle('content')
            });
        }

        async loadMovies() {
            if (this.loading) return;
            this.loading = true;

            try {
                if (this.viewMode === 'popular') {
                    const newMovies = await fetchPopularMovies(this.currentPage);
                    if (this.currentPage === 1) {
                        this.movies = newMovies;
                    } else {
                        this.movies = [...this.movies, ...newMovies];
                    }
                } else {
                    const topMovies = getTopMovies().slice(0, 20);
                    if (topMovies.length > 0) {
                        const promises = topMovies.map(m => fetchMovieDetails(m.id));
                        const details = await Promise.all(promises);
                        this.movies = details.filter(m => m);
                    } else {
                        this.movies = [];
                    }
                }
            } catch (e) {
                console.error('[TopKino]', e);
            }

            this.loading = false;
        }

        start() {
            Lampa.Controller.add('content', {
                toggle: () => {
                    Lampa.Controller.collectionSet(this.html);
                    Lampa.Controller.collectionFocus(false, this.html);
                },
                left: () => {
                    if (Navigator.canmove('left')) Navigator.move('left');
                    else Lampa.Controller.toggle('menu');
                },
                up: () => {
                    if (Navigator.canmove('up')) Navigator.move('up');
                },
                down: () => {
                    if (Navigator.canmove('down')) Navigator.move('down');
                },
                right: () => {
                    if (Navigator.canmove('right')) Navigator.move('right');
                },
                back: () => {
                    Lampa.Activity.backward();
                }
            });

            Lampa.Controller.toggle('content');
        }

        render() {
            return this.html;
        }

        pause() {}
        stop() {}
        destroy() {
            if (this.html) this.html.remove();
        }
    }

    function addStyles() {
        if ($('#top-kino-styles').length) return;
        $('head').append(`<style id="top-kino-styles">:root{--theme-primary:#ffd700;--theme-secondary:#ffed4e;--theme-accent:#ffa500}.top-kino-container{width:100%;height:100%;overflow-y:auto;overflow-x:hidden;background:linear-gradient(180deg,#0a0a0a 0%,#1a1a1a 100%);scroll-behavior:smooth}.top-kino-header{padding:3em 2em 2em;text-align:center;background:linear-gradient(180deg,rgba(0,0,0,0.3) 0%,transparent 100%);border-bottom:1px solid rgba(255,255,255,0.05);position:relative}.top-kino-header::before{content:'';position:absolute;top:0;left:0;right:0;height:200px;background:radial-gradient(ellipse at top,var(--theme-primary) 0%,transparent 70%);opacity:0.1;pointer-events:none}.top-kino-title{display:flex;align-items:center;justify-content:center;gap:1em;margin-bottom:0.5em}.title-icon{width:40px;height:40px;color:var(--theme-primary);animation:pulse 3s infinite}.title-icon svg{width:100%;height:100%;filter:drop-shadow(0 0 10px var(--theme-primary))}@keyframes pulse{0%,100%{transform:scale(1);opacity:1}50%{transform:scale(1.15);opacity:0.8}}.top-kino-header h1{color:#fff;font-size:3em;font-weight:900;margin:0;background:linear-gradient(135deg,#fff 0%,var(--theme-primary) 100%);-webkit-background-clip:text;-webkit-text-fill-color:transparent;text-shadow:0 0 30px rgba(255,215,0,0.3)}.top-kino-subtitle{color:rgba(255,255,255,0.6);font-size:1.1em;margin-bottom:2em;font-weight:300}.db-status{display:flex;align-items:center;justify-content:center;gap:0.5em;color:var(--theme-primary);font-size:0.9em;margin-top:1.5em;padding:0.8em 1.5em;background:rgba(255,255,255,0.03);border-radius:20px;display:inline-flex;border:1px solid rgba(255,255,255,0.1)}.db-icon{width:20px;height:20px}.db-icon svg{width:100%;height:100%}.top-kino-tabs{display:flex;justify-content:center;gap:1.5em;flex-wrap:wrap;margin-top:2em}.top-kino-tab{min-width:200px;padding:1.2em 2em;background:rgba(255,255,255,0.03);border:2px solid rgba(255,255,255,0.08);border-radius:15px;transition:all 0.4s cubic-bezier(0.4,0,0.2,1);display:flex;align-items:center;justify-content:center;gap:0.8em;position:relative;overflow:hidden}.top-kino-tab::before{content:'';position:absolute;top:0;left:0;right:0;bottom:0;background:linear-gradient(135deg,var(--theme-primary),var(--theme-secondary));opacity:0;transition:opacity 0.3s}.top-kino-tab.active::before{opacity:1}.top-kino-tab.active{color:#000;border-color:var(--theme-primary);box-shadow:0 8px 30px rgba(var(--theme-primary),0.4)}.tab-icon{width:24px;height:24px;position:relative;z-index:1}.tab-icon svg{width:100%;height:100%}.top-kino-tab span{position:relative;z-index:1;font-weight:600}.top-kino-tab.focus,.top-kino-tab:hover{transform:translateY(-4px) scale(1.05);box-shadow:0 12px 40px var(--theme-primary)}.settings-tab{background:rgba(100,100,100,0.15)}.top-kino-grid{display:grid;gap:2.5em;padding:2.5em}.top-kino-grid[data-size="small"]{grid-template-columns:repeat(auto-fill,minmax(160px,1fr));gap:1.5em}.top-kino-grid[data-size="medium"]{grid-template-columns:repeat(auto-fill,minmax(220px,1fr))}.top-kino-grid[data-size="large"]{grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:3em}.top-kino-list{display:flex;flex-direction:column;gap:1.5em;padding:2em}.top-kino-card{position:relative;border-radius:20px;overflow:hidden;cursor:pointer;border:2px solid rgba(255,255,255,0.05);transition:all 0.4s cubic-bezier(0.4,0,0.2,1)}.top-kino-grid[data-style="modern"] .top-kino-card{background:linear-gradient(135deg,rgba(40,40,40,0.8),rgba(20,20,20,0.9));backdrop-filter:blur(10px)}.top-kino-grid[data-style="classic"] .top-kino-card{background:rgba(30,30,30,0.95);box-shadow:0 8px 25px rgba(0,0,0,0.6)}.top-kino-grid[data-style="minimal"] .top-kino-card{background:rgba(20,20,20,0.6);border:1px solid rgba(255,255,255,0.08)}.top-kino-card:hover,.top-kino-card.focus{transform:translateY(-12px) scale(1.05);box-shadow:0 20px 60px var(--theme-primary);border-color:var(--theme-primary);z-index:100}.card-glow{position:absolute;top:-50%;left:-50%;width:200%;height:200%;background:radial-gradient(circle,var(--theme-primary) 0%,transparent 70%);opacity:0;transition:opacity 0.4s;pointer-events:none}.top-kino-card:hover .card-glow,.top-kino-card.focus .card-glow{opacity:0.15}.card-shine{position:absolute;top:0;left:-100%;width:50%;height:100%;background:linear-gradient(90deg,transparent,rgba(255,255,255,0.15),transparent);transition:left 0.6s;pointer-events:none;z-index:10}.top-kino-card:hover .card-shine{left:150%}.card-backdrop{position:absolute;top:0;left:0;right:0;bottom:0;background-size:cover;background-position:center;opacity:0.15;filter:blur(8px);pointer-events:none}.card-badge{position:absolute;top:15px;left:15px;background:linear-gradient(135deg,var(--theme-primary),var(--theme-accent));padding:0.6em 1em;border-radius:12px;z-index:20;box-shadow:0 4px 15px rgba(0,0,0,0.7);display:flex;align-items:center;gap:0.5em}.position-badge{color:#000;font-weight:bold;font-size:1.2em}.badge-icon{width:20px;height:20px}.badge-icon svg{width:100%;height:100%}.top-kino-card__poster{width:100%;height:350px;background:#0a0a0a;position:relative;overflow:hidden}.top-kino-card__img{width:100%;height:100%;object-fit:cover;transition:transform 0.5s cubic-bezier(0.4,0,0.2,1)}.top-kino-card:hover .top-kino-card__img,.top-kino-card.focus .top-kino-card__img{transform:scale(1.15)}.top-kino-card__noimg{width:100%;height:100%;display:flex;align-items:center;justify-content:center;background:linear-gradient(135deg,#1a1a1a,#2a2a2a)}.noimg-icon{width:80px;height:80px;color:#444}.noimg-icon svg{width:100%;height:100%}.poster-overlay{position:absolute;bottom:0;left:0;right:0;padding:1.5em;background:linear-gradient(0deg,rgba(0,0,0,0.95) 0%,rgba(0,0,0,0.5) 50%,transparent 100%)}.rating-badge{display:flex;align-items:center;gap:0.5em;font-size:1.3em;font-weight:bold;color:var(--theme-primary)}.badge-icon-small{width:22px;height:22px}.badge-icon-small svg{width:100%;height:100%}.badge-new{background:linear-gradient(135deg,#4CAF50,#66BB6A);color:#fff;padding:0.4em 0.8em;border-radius:8px;font-size:0.8em}.top-kino-card__info{padding:1.5em}.top-kino-card__title{color:#fff;font-size:1.2em;font-weight:700;margin-bottom:0.5em;overflow:hidden;text-overflow:ellipsis;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;line-height:1.4em;min-height:2.8em}.top-kino-card__year{color:#aaa;font-size:1em;margin-bottom:1em;font-weight:300}.top-kino-card__ratings{display:flex;gap:1em;flex-wrap:wrap}.rating-item{flex:1;display:flex;align-items:center;gap:0.5em;padding:0.7em;border-radius:10px;background:rgba(0,0,0,0.4);font-size:1em;min-width:120px;border:1px solid rgba(255,255,255,0.05)}.ri-icon{width:20px;height:20px;flex-shrink:0}.ri-icon svg{width:100%;height:100%}.ri-value{font-weight:bold;color:var(--theme-primary)}.ri-count{color:#777;font-size:0.85em;margin-left:0.3em}.rating-tmdb .ri-value{color:#4CAF50}.top-kino-loadmore{text-align:center;padding:3em 2em}.loadmore-btn{min-width:300px;padding:1.5em 3em;background:linear-gradient(135deg,rgba(var(--theme-primary),0.15),rgba(var(--theme-accent),0.15));border:2px solid var(--theme-primary);border-radius:15px;font-size:1.2em;font-weight:bold;display:inline-flex;align-items:center;justify-content:center;gap:0.8em;transition:all 0.4s}.btn-icon{width:24px;height:24px}.btn-icon svg{width:100%;height:100%}.loadmore-btn:hover,.loadmore-btn.focus{background:linear-gradient(135deg,var(--theme-primary),var(--theme-accent));color:#000;transform:scale(1.08);box-shadow:0 12px 40px var(--theme-primary)}.top-kino-empty{padding:6em 2em;text-align:center}.empty-icon{width:100px;height:100px;margin:0 auto 1em;color:#333}.empty-icon svg{width:100%;height:100%}.top-kino-empty h2{font-size:2em;color:#fff;margin-bottom:0.5em}.top-kino-empty p{font-size:1.1em;color:#777}.movie-info-modal{display:flex;gap:2em;padding:2em;max-width:900px}.info-poster{flex-shrink:0;width:200px}.info-poster img{width:100%;border-radius:10px;box-shadow:0 8px 30px rgba(0,0,0,0.5)}.info-content{flex:1}.info-content h2{color:#fff;font-size:2em;margin-bottom:1em}.info-stats{display:flex;flex-direction:column;gap:1em;margin-bottom:2em}.stat-item{display:flex;align-items:center;gap:1em;padding:1em;background:rgba(255,255,255,0.05);border-radius:10px;border:1px solid rgba(255,255,255,0.1)}.stat-icon{width:32px;height:32px;color:var(--theme-primary)}.stat-icon svg{width:100%;height:100%}.stat-text{display:flex;flex-direction:column}.stat-label{color:#aaa;font-size:0.9em}.stat-value{color:#fff;font-size:1.1em;font-weight:bold;margin-top:0.2em}.info-overview h3{color:#fff;font-size:1.3em;margin-bottom:0.5em}.info-overview p{color:#ccc;line-height:1.6;font-size:1em}.top-kino-container[data-compact="true"] .top-kino-card__poster{height:280px}.top-kino-container[data-compact="true"] .top-kino-card__info{padding:1em}.top-kino-container[data-compact="true"] .top-kino-header{padding:2em}</style>`);
    }

    function init() {
        addStyles();
        Lampa.Component.add('top_kino', TopKino);
        if (USE_SUPABASE) console.log('[TopKino] Supabase connected');
        
        const menuItem = $(`<li class="menu__item selector" data-action="top_kino"><div class="menu__ico">${ICONS.star}</div><div class="menu__text">ТОП КИНО</div></li>`);
        
        menuItem.on('hover:enter', () => {
            Lampa.Activity.push({ url: '', title: PLUGIN_NAME, component: 'top_kino', page: 1 });
        });
        
        $('.menu .menu__list').eq(0).append(menuItem);
        console.log('[TopKino] Plugin loaded');
    }

    if (window.appready) init();
    else Lampa.Listener.follow('app', e => { if (e.type === 'ready') init(); });

})();