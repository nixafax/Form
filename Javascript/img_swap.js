// Находим все изображения с атрибутом data-hover
document.querySelectorAll('img[data-hover]').forEach((img) => {
    // Получаем путь к новому изображению
    const hoverSrc = img.getAttribute('data-hover');

    // Создаем новое изображение поверх основного
    const hoverImg = document.createElement('img');
    hoverImg.src = hoverSrc;
    hoverImg.style.position = 'absolute';
    hoverImg.style.top = '0';
    hoverImg.style.left = '0';
    hoverImg.style.width = '100%';
    hoverImg.style.height = '100%';
    hoverImg.style.objectFit = img.style.objectFit || 'contain';
    hoverImg.style.opacity = '0';
    hoverImg.style.transition = 'opacity 0.3s ease-in-out';
    hoverImg.style.pointerEvents = 'none';
    hoverImg.style.zIndex = '1';

    // Добавляем новое изображение в тот же родительский контейнер
    const parent = img.parentElement;
    parent.style.position = 'relative'; // Устанавливаем позиционирование родителя
    parent.appendChild(hoverImg);

    // Навешиваем события на основное изображение
    img.addEventListener('mouseover', () => {
        hoverImg.style.opacity = '1'; // Показываем новое изображение
    });

    img.addEventListener('mouseout', () => {
        hoverImg.style.opacity = '0'; // Скрываем новое изображение
    });
});
