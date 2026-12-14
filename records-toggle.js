(() => {
  const weeklyButton = document.getElementById('toggleWeeklyHistory');
  const weeklyContent = document.getElementById('weeklyHistoryContent');
  if (weeklyButton && weeklyContent) weeklyButton.addEventListener('click', () => {
    weeklyContent.hidden = !weeklyContent.hidden;
    weeklyButton.setAttribute('aria-expanded', String(!weeklyContent.hidden));
    weeklyButton.textContent = weeklyContent.hidden ? '펼치기' : '접기';
  });
  const button = document.getElementById('toggleRecords');
  const content = document.getElementById('recordsContent');
  if (!button || !content) return;
  button.addEventListener('click', () => {
    content.hidden = !content.hidden;
    button.setAttribute('aria-expanded', String(!content.hidden));
    button.textContent = content.hidden ? '펼치기' : '접기';
  });
})();
