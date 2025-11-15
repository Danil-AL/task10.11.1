// Элементы DOM
const fruitsList = document.querySelector(".fruits__list");
const shuffleButton = document.querySelector(".shuffle__btn");
const filterButton = document.querySelector(".filter__btn");
const sortKindLabel = document.querySelector(".sort__kind");
const sortTimeLabel = document.querySelector(".sort__time");
const sortChangeButton = document.querySelector(".sort__change__btn");
const sortActionButton = document.querySelector(".sort__action__btn");
const kindInput = document.querySelector(".kind__input");
const colorInput = document.querySelector(".color__input");
const weightInput = document.querySelector(".weight__input");
const addActionButton = document.querySelector(".add__action__btn");

// Исходные данные
let fruits = [
  { kind: "Мангустин", color: "фиолетовый", weight: 13 },
  { kind: "Дуриан", color: "зеленый", weight: 35 },
  { kind: "Личи", color: "розово-красный", weight: 17 },
  { kind: "Карамбола", color: "желтый", weight: 28 },
  { kind: "Тамаринд", color: "светло-коричневый", weight: 22 },
];

/*** ОТОБРАЖЕНИЕ ***/
const display = () => {
  // Очищаем список
  fruitsList.innerHTML = "";

  fruits.forEach((fruit, index) => {
    // Создаём элемент <li>
    const li = document.createElement("li");
    li.className = `fruit__item fruit_${getColorClass(fruit.color)}`;

    // Содержимое
    const infoDiv = document.createElement("div");
    infoDiv.className = "fruit__info";

    const indexDiv = document.createTextNode(`index: ${index}`);
    const kindDiv = document.createTextNode(`kind: ${fruit.kind}`);
    const colorDiv = document.createTextNode(`color: ${fruit.color}`);
    const weightDiv = document.createTextNode(`weight (кг): ${fruit.weight}`);

    infoDiv.appendChild(document.createElement("div")).appendChild(indexDiv);
    infoDiv.appendChild(document.createElement("div")).appendChild(kindDiv);
    infoDiv.appendChild(document.createElement("div")).appendChild(colorDiv);
    infoDiv.appendChild(document.createElement("div")).appendChild(weightDiv);

    li.appendChild(infoDiv);
    fruitsList.appendChild(li);
  });
};

// Вспомогательная функция: определяет класс по цвету
const getColorClass = (color) => {
  const colors = {
    фиолетовый: "violet",
    зеленый: "green",
    "розово-красный": "carmazin",
    желтый: "yellow",
    "светло-коричневый": "lightbrown",
  };
  return colors[color] || "default";
};

/*** ПЕРЕМЕШИВАНИЕ ***/
const getRandomInt = (min, max) => {
  return Math.floor(Math.random() * (max - min + 1)) + min;
};

const shuffleFruits = () => {
  let result = [];
  const original = [...fruits]; // копия для сравнения

  let tempFruits = [...fruits];

  while (tempFruits.length > 0) {
    const randomIndex = getRandomInt(0, tempFruits.length - 1);
    result.push(tempFruits[randomIndex]);
    tempFruits.splice(randomIndex, 1);
  }

  // Проверяем, изменился ли порядок
  if (arraysEqual(result, original)) {
    alert("Порядок не изменился!");
  } else {
    fruits = result;
  }
};

// Вспомогательная: сравнение массивов
const arraysEqual = (a, b) => {
  if (a.length !== b.length) return false;
  for (let i = 0; i < a.length; i++) {
    if (
      a[i].kind !== b[i].kind ||
      a[i].color !== b[i].color ||
      a[i].weight !== b[i].weight
    ) {
      return false;
    }
  }
  return true;
};

shuffleButton.addEventListener("click", () => {
  shuffleFruits();
  display();
});

/*** ФИЛЬТРАЦИЯ ***/
const filterFruits = () => {
  const min = parseInt(document.querySelector(".minweight__input").value) || 0;
  const max =
    parseInt(document.querySelector(".maxweight__input").value) || Infinity;

  fruits = fruits.filter((fruit) => fruit.weight >= min && fruit.weight <= max);
};

filterButton.addEventListener("click", () => {
  filterFruits();
  display();
});

/*** СОРТИРОВКА ***/
let sortKind = "bubbleSort";
let sortTime = "-";

const comparationColor = (a, b) => {
  const priority = {
    красный: 0,
    оранжевый: 1,
    желтый: 2,
    зеленый: 3,
    голубой: 4,
    синий: 5,
    фиолетовый: 6,
    "розово-красный": 2.5, // между оранжевым и желтым
    "светло-коричневый": 7,
  };
  return (priority[a.color] || 8) - (priority[b.color] || 8);
};

const sortAPI = {
  bubbleSort(arr, comparation) {
    for (let i = 0; i < arr.length - 1; i++) {
      for (let j = 0; j < arr.length - i - 1; j++) {
        if (comparation(arr[j], arr[j + 1]) > 0) {
          [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
        }
      }
    }
  },

  quickSort(arr, comparation) {
    if (arr.length <= 1) return arr;
    const pivot = arr[Math.floor(arr.length / 2)];
    const left = [];
    const right = [];

    for (let i = 0; i < arr.length; i++) {
      if (i === Math.floor(arr.length / 2)) continue;
      if (comparation(arr[i], pivot) <= 0) {
        left.push(arr[i]);
      } else {
        right.push(arr[i]);
      }
    }

    return [
      ...sortAPI.quickSort(left, comparation),
      pivot,
      ...sortAPI.quickSort(right, comparation),
    ];
  },

  startSort(sort, arr, comparation) {
    const start = new Date().getTime();
    sort(arr, comparation);
    const end = new Date().getTime();
    sortTime = `${end - start} ms`;
  },
};

sortChangeButton.addEventListener("click", () => {
  sortKind = sortKind === "bubbleSort" ? "quickSort" : "bubbleSort";
  sortKindLabel.textContent = sortKind;
});

sortActionButton.addEventListener("click", () => {
  sortTimeLabel.textContent = "sorting...";
  const sort = sortAPI[sortKind];
  sortAPI.startSort(sort, fruits, comparationColor);
  sortTimeLabel.textContent = sortTime;
  display();
});

/*** ДОБАВИТЬ ФРУКТ ***/
addActionButton.addEventListener("click", () => {
  const kind = kindInput.value.trim();
  const color = colorInput.value.trim();
  const weight = parseInt(weightInput.value);

  if (!kind || !color || isNaN(weight) || weight <= 0) {
    alert("Все поля должны быть заполнены корректно!");
    return;
  }

  fruits.push({ kind, color, weight });
  display();

  // Очищаем поля ввода
  kindInput.value = "";
  colorInput.value = "";
  weightInput.value = "";
});

// Первая отрисовка
display();
