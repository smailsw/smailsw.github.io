{
  const sliders = Array.from(document.querySelectorAll('.decision input'));
  const bars = document.querySelectorAll('.ranking .bar');
  const ratings = Array.from(document.querySelectorAll('.decision tbody tr'),
    row => Array.from(row.querySelectorAll('td'), cell => Number(cell.textContent)));
  const experiments = [
    ['Price alerts come first.', 'Before building a scheduler, I’d send a few alerts by hand. Does anyone act on them?'],
    ['Report export comes first.', 'I’d send a sample report to someone who does this work. Can they use it without reformatting it?'],
    ['Saved quotes come first.', 'I’d reuse the existing extractor on five tricky pages. Can someone verify every quote from the saved link?']
  ];

  function weighFeatures() {
    const weights = sliders.map(input => {
      input.previousElementSibling.textContent = input.value + ' / 5';
      return Number(input.value);
    });
    const maximum = 5 * weights.reduce((sum, value) => sum + value, 0);
    const totals = ratings.map(row =>
      row.reduce((sum, rating, i) => sum + rating * weights[i], 0));
    const best = Math.max(...totals);
    const leaders = [];
    bars.forEach((bar, i) => {
      const percentage = Math.round(1000 * totals[i] / maximum) / 10;
      bar.querySelector('b').textContent = percentage + '%';
      bar.querySelector('i').style.width = percentage + '%';
      bar.classList.toggle('leader', totals[i] === best);
      if (totals[i] === best) leaders.push(bar.querySelector('span').textContent);
    });
    const [title, next] = leaders.length === 1 ? experiments[totals.indexOf(best)] : [
      leaders.length === 3 ? 'All three features tie.' : leaders.join(' and ') + ' tie.',
      'I’d test the cheapest assumption that could break the tie before writing any code.'
    ];
    document.querySelector('.verdict h3').textContent = title;
    document.querySelector('.verdict p').textContent = next;
  }

  sliders.forEach(input => input.addEventListener('input', weighFeatures));
  weighFeatures();
}
