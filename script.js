// --- Анимация появления при скролле ---
document.addEventListener('DOMContentLoaded', () => {
    const reveals = document.querySelectorAll('.reveal');

    const revealOnScroll = () => {
        const windowHeight = window.innerHeight;
        const elementVisible = 100;

        reveals.forEach((reveal) => {
            const elementTop = reveal.getBoundingClientRect().top;
            if (elementTop < windowHeight - elementVisible) {
                reveal.classList.add('active');
            }
        });
    };

    window.addEventListener('scroll', revealOnScroll);
    revealOnScroll(); // Проверка при загрузке
});

// --- Загрузка релизов с GitHub ---
// ВАЖНО: Замените 'ВАШ_НИКНЕЙМ' и 'FISTASHKA' на ваши реальные данные GitHub
const githubUser = 'ВАШ_НИКНЕЙМ'; 
const githubRepo = 'FISTASHKA'; 

async function fetchReleases() {
    const container = document.getElementById('github-releases');
    
    try {
        // Запрос к API GitHub
        const response = await fetch(`https://api.github.com/repos/${githubUser}/${githubRepo}/releases`);
        
        if (!response.ok) {
            throw new Error('Релизы не найдены');
        }

        const releases = await response.json();

        if (releases.length === 0) {
            container.innerHTML = '<p style="text-align:center; width:100%;">Релизов пока нет.</p>';
            return;
        }

        container.innerHTML = ''; // Очищаем загрузку

        // Берем только 4 последних релиза
        releases.slice(0, 4).forEach(release => {
            const date = new Date(release.published_at).toLocaleDateString('ru-RU');
            
            let assetsHtml = '';
            if (release.assets.length > 0) {
                release.assets.forEach(asset => {
                    // Определяем иконку
                    let icon = '📄';
                    if (asset.name.endsWith('.exe')) icon = '⚙️';
                    if (asset.name.endsWith('.zip') || asset.name.endsWith('.tar.gz')) icon = '📦';

                    assetsHtml += `
                        <a href="${asset.browser_download_url}" class="dl-btn">
                            <span>${icon} ${asset.name}</span>
                            <span>${(asset.size / 1024 / 1024).toFixed(1)} MB</span>
                        </a>
                    `;
                });
            } else {
                assetsHtml = '<p style="color:var(--text-muted); font-size:0.9rem;">Нет прикрепленных файлов</p>';
            }

            const releaseCard = document.createElement('div');
            releaseCard.className = 'release-card reveal active'; // Добавляем active, чтобы сразу было видно
            releaseCard.innerHTML = `
                <h3>Версия ${release.tag_name}</h3>
                <p class="release-date">Дата выхода: ${date}</p>
                <div class="download-links">
                    ${assetsHtml}
                </div>
            `;
            container.appendChild(releaseCard);
        });

    } catch (error) {
        console.error(error);
        // Если репозиторий не найден или ошибка, показываем заглушку для скачивания
        container.innerHTML = `
            <div class="release-card reveal active">
                <h3>Версия 1.0.0 (BETA)</h3>
                <p class="release-date">Последний релиз</p>
                <div class="download-links">
                    <a href="#" class="dl-btn" style="background:var(--menthol); color:var(--ink); font-weight:bold;">
                        <span>⬇️ Скачать .exe</span>
                    </a>
                    <a href="#" class="dl-btn">
                        <span>📦 Скачать исходники (ZIP)</span>
                    </a>
                </div>
            </div>
        `;
    }
}

// Запускаем загрузку релизов
fetchReleases();