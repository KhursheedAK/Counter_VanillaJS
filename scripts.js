document.addEventListener('DOMContentLoaded', () => {
  console.log('Document fully loaded and parsed');

  const result = document.getElementById('counter-result');
  const increment = document.getElementById('increment');
  const decrement = document.getElementById('decrement');
  const reset = document.getElementById('reset');
  let count = 0;
  result.value = count;
  increment.addEventListener('click', () => {
    count += 1;
    result.value = count;
  });
  decrement.addEventListener('click', () => {
    if (result.value <= 0) {
      result.value = 0;
    } else {
      count -= 1;
      result.value = count;
    }
  });

  reset.addEventListener('click', () => {
    result.value = 0;
  });
});
