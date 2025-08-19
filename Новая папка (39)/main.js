  // При загрузке страницы
    window.onload = function () {
      const savedText = localStorage.getItem('text');
      const savedColor = localStorage.getItem('color');

      if (savedText) {
        document.getElementById('textInput').value = savedText;
      }

      if (savedColor) {
        document.getElementById('colorInput').value = savedColor;
        document.body.style.backgroundColor = savedColor;
      }
    };

    function saveData() {
      const text = document.getElementById('textInput').value;
      const color = document.getElementById('colorInput').value;

      localStorage.setItem('text', text);
      localStorage.setItem('color', color);

      document.body.style.backgroundColor = color;
    }