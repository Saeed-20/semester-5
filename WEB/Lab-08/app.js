$(function () {
  // Activity 1: events + DOM manipulation
  $('#toggleBtn').on('click', () => $('#demoBox').slideToggle());
  $('#demoBox').on('mouseenter', function () { $(this).css('background', '#dbeafe'); })
               .on('mouseleave', function () { $(this).css('background', '#eff6ff'); });

  // Activity 2: validation with jQuery
  $('#simpleForm').on('submit', function (e) {
    e.preventDefault();
    const name = $('#simpleName').val().trim();
    $('#simpleError').text(name ? '' : 'Name is required.');
    if (name) $('#simpleError').text('Hello, ' + name).removeClass('error').addClass('ok');
  });

  // Activity 3: render a JSON object
  const student = { name: 'Alex Student', program: 'BS AI', semester: 5, cgpa: 3.17 };
  $('#jsonOut').html(Object.entries(student).map(([k, v]) => `<p><strong>${k}:</strong> ${v}</p>`).join(''));

  // Activities 4-5 + Lab Task 2: AJAX fetch, no reload, filter by title
  let posts = [];
  function renderPosts(list) {
    $('#postsList').html(list.slice(0, 15).map((p) => `<li><strong>${$('<div>').text(p.title).html()}</strong></li>`).join('') || '<li>No matching posts.</li>');
  }
  $.ajax({ url: 'https://jsonplaceholder.typicode.com/posts', method: 'GET', dataType: 'json' })
    .done((data) => { posts = data; $('#postsStatus').text(`Loaded ${posts.length} posts.`); renderPosts(posts); })
    .fail(() => $('#postsStatus').text('Could not load posts. Check your connection.'));
  $('#postSearch').on('input', function () {
    const term = $(this).val().trim().toLowerCase();
    renderPosts(posts.filter((p) => p.title.toLowerCase().includes(term)));
  });

  // Activity 6 + Lab Task 1: validated product upload via AJAX
  $('#productForm').on('submit', function (e) {
    e.preventDefault();
    const name = $('#pName').val().trim();
    const price = Number($('#pPrice').val());
    const description = $('#pDesc').val().trim();
    $('#productOk').text('');
    if (!name) return $('#productError').text('Product name is required.');
    if (!Number.isFinite(price) || price <= 0) return $('#productError').text('Price must be a positive number.');
    if (!description) return $('#productError').text('Description is required.');
    $('#productError').text('');
    $.ajax({
      url: 'https://jsonplaceholder.typicode.com/posts', method: 'POST',
      contentType: 'application/json', data: JSON.stringify({ name, price, description })
    }).done((res) => $('#productOk').text(`Product uploaded successfully (server id ${res.id}).`))
      .fail(() => $('#productError').text('Upload failed. Try again.'));
  });

  // Lab Task 3: weather via Open-Meteo (free, no API key): geocode then forecast
  $('#weatherBtn').on('click', function () {
    const city = $('#city').val().trim();
    if (!city) return $('#weatherOut').text('Please enter a city name.');
    $('#weatherOut').text('Loading weather...');
    $.getJSON('https://geocoding-api.open-meteo.com/v1/search', { name: city, count: 1 })
      .done((geo) => {
        if (!geo.results || !geo.results.length) return $('#weatherOut').text('City not found.');
        const place = geo.results[0];
        $.getJSON('https://api.open-meteo.com/v1/forecast', {
          latitude: place.latitude, longitude: place.longitude, current_weather: true
        }).done((data) => {
          const w = data.current_weather;
          $('#weatherOut').html(`<strong>${place.name}, ${place.country}</strong><br>Temperature: ${w.temperature} C<br>Wind speed: ${w.windspeed} km/h<br>Weather code: ${w.weathercode}`);
        }).fail(() => $('#weatherOut').text('Weather request failed.'));
      })
      .fail(() => $('#weatherOut').text('City lookup failed. Check your connection.'));
  });
});
