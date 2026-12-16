document.querySelectorAll('[data-route]').forEach(route => {
  const key = route.dataset.route;
  route.querySelectorAll('[data-route-file]').forEach(button => button.onclick = () => {
    openSourceAt(key, button.dataset.routeFile, Number(button.dataset.routeLine));
  });
  const diagram = document.querySelector('[data-diagram="' + key + '"]');
  route.querySelectorAll('[data-route-step]').forEach(button => button.onclick = () => {
    diagram.dispatchEvent(new CustomEvent('pod-lesson-step', {detail:Number(button.dataset.routeStep)}));
    diagram.scrollIntoView({block:'start'});
  });
});

document.querySelectorAll('[data-test-code]').forEach(button => button.onclick = () => {
  openSourceAt(button.closest('.chapter').id, button.dataset.testCode, Number(button.dataset.testLine));
});
